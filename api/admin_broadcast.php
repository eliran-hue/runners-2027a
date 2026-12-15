<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';

/* "שליחת הודעה" בעמוד הניהול (רק מנהל): הודעה אישית לכמה משתמשים בבת אחת.
   כל נמען מקבל שיחה משלו במעטפה (feedback, kind admin), וההודעה קופצת לו בחלון כמו תשובה. אפשר לשלוח גם במייל.
   הבחירה מי מקבל (סימון ידני, קורס, רק פעילים) נעשית בעמוד הניהול; כאן נבדק רק שכל נמען קיים, מאושר ואינו מנהל.
   GET → {list:[{id, subject, body, aud, emailed, n, at, rcp:[{email, name, seen, replied}]}]}  (50 האחרונות)
   POST {action:"send", subject, text, emails:[...], email:bool, aud} → {sent, mailed, skipped:[...]}
   POST {action:"delete", id} → מוחק את ההודעה מהרשימה ומהמעטפה של כל הנמענים (כולל תגובות). */
$me = require_admin();
$pdo = get_pdo();
ensure_broadcast_tables($pdo);

function bc_list(PDO $pdo): array {
    $out = [];
    foreach ($pdo->query('SELECT id, subject, body, aud, emailed, n, created_at FROM broadcasts ORDER BY id DESC LIMIT 50')->fetchAll() as $b) {
        $q = $pdo->prepare('SELECT f.id, u.email, u.display_name FROM feedback f LEFT JOIN users u ON u.id = f.user_id WHERE f.bcast_id = ? ORDER BY u.display_name, u.email');
        $q->execute([(int)$b['id']]);
        $rcp = [];
        foreach ($q->fetchAll() as $r) {
            $m = $pdo->prepare('SELECT from_admin, seen_at FROM feedback_msgs WHERE feedback_id = ? ORDER BY id');
            $m->execute([(int)$r['id']]);
            $seen = null; $replied = false; $first = true;
            foreach ($m->fetchAll() as $x) {
                if ($first && (int)$x['from_admin'] === 1) { $seen = $x['seen_at']; $first = false; continue; }
                if ((int)$x['from_admin'] === 0) $replied = true;
                $first = false;
            }
            $rcp[] = ['email' => $r['email'], 'name' => $r['display_name'], 'seen' => $seen, 'replied' => $replied];
        }
        $out[] = ['id' => (int)$b['id'], 'subject' => $b['subject'], 'body' => $b['body'], 'aud' => $b['aud'], 'emailed' => (int)$b['emailed'] === 1,
                  'n' => (int)$b['n'], 'at' => $b['created_at'], 'rcp' => $rcp];
    }
    return $out;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') json_out(['ok' => true, 'list' => bc_list($pdo)]);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_out(['ok' => false, 'error' => 'method'], 405);

$in = json_input();
$action = (string)($in['action'] ?? '');

if ($action === 'send') {
    $text = clean_message($in['text'] ?? '', 4000);
    if ($text === null) json_out(['ok' => false, 'error' => 'bad_text'], 400);
    $subject = trim(preg_replace('/\s+/u', ' ', (string)($in['subject'] ?? '')) ?? '');
    if ($subject === '') $subject = 'הודעה מאלירן';
    if (mb_strlen($subject) > 120) json_out(['ok' => false, 'error' => 'bad_subject'], 400);
    $aud = mb_substr(trim((string)($in['aud'] ?? '')), 0, 240);
    $emails = array_values(array_unique(array_map(fn($e) => strtolower(trim((string)$e)), is_array($in['emails'] ?? null) ? $in['emails'] : [])));
    if (!$emails) json_out(['ok' => false, 'error' => 'no_recipients'], 400);
    if (count($emails) > 500) json_out(['ok' => false, 'error' => 'too_many'], 400);
    $admins = array_map('strtolower', admin_emails());
    $q = $pdo->prepare('SELECT id, email, display_name, branch_access, science_access FROM users WHERE LOWER(email) = ?');
    $users = []; $skipped = [];
    foreach ($emails as $e) {
        $q->execute([$e]); $r = $q->fetch();
        if (!$r || in_array($e, $admins, true) || !(has_branch($r) || has_science($r))) { $skipped[] = $e; continue; }
        $users[] = $r;
    }
    if (!$users) json_out(['ok' => false, 'error' => 'no_recipients', 'skipped' => $skipped], 400);
    $mail = !empty($in['email']);
    $now = now_sql();
    $pdo->beginTransaction();
    $pdo->prepare('INSERT INTO broadcasts (subject, body, aud, emailed, n, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        ->execute([$subject, $text, $aud, $mail ? 1 : 0, count($users), $now]);
    $bid = (int)$pdo->lastInsertId();
    $f = $pdo->prepare("INSERT INTO feedback (user_id, kind, page, page_title, body, ip, created_at, updated_at, admin_unread, bcast_id) VALUES (?, 'admin', NULL, ?, '', NULL, ?, ?, 0, ?)");
    $m = $pdo->prepare('INSERT INTO feedback_msgs (feedback_id, from_admin, body, created_at, seen_at) VALUES (?, 1, ?, ?, NULL)');
    foreach ($users as $r) {
        $f->execute([(int)$r['id'], $subject, $now, $now, $bid]);
        $m->execute([(int)$pdo->lastInsertId(), $text, $now]);
    }
    $pdo->commit();
    $mailed = 0;
    if ($mail) {
        @set_time_limit(300);
        $site = rtrim(config()['site_url'] ?? 'https://runners2027.fyi', '/');
        foreach ($users as $r) {
            $name = ($r['display_name'] ?? '') ?: '';
            $body = 'שלום' . ($name !== '' ? ' ' . $name : '') . ",\n\n" . $text . "\n\n"
                  . "אלירן\n\n—\n"
                  . "ההודעה נשמרה גם באתר, במעטפה ✉️ שבסרגל העליון, ואפשר להגיב עליה משם (או פשוט להשיב למייל הזה).\n"
                  . $site . "/\n";
            if (send_site_mail((string)$r['email'], $subject, $body, (string)$me['email'])) $mailed++;
        }
    }
    json_out(['ok' => true, 'sent' => count($users), 'mailed' => $mailed, 'skipped' => $skipped, 'list' => bc_list($pdo)]);
}

if ($action === 'delete') {
    $id = (int)($in['id'] ?? 0);
    $ids = $pdo->prepare('SELECT id FROM feedback WHERE bcast_id = ?'); $ids->execute([$id]);
    $tids = array_map('intval', $ids->fetchAll(PDO::FETCH_COLUMN));
    $pdo->beginTransaction();
    if ($tids) {
        $ph = implode(',', array_fill(0, count($tids), '?'));
        $pdo->prepare("DELETE FROM feedback_msgs WHERE feedback_id IN ($ph)")->execute($tids);
        $pdo->prepare("DELETE FROM feedback WHERE id IN ($ph)")->execute($tids);
    }
    $pdo->prepare('DELETE FROM broadcasts WHERE id = ?')->execute([$id]);
    $pdo->commit();
    json_out(['ok' => true, 'list' => bc_list($pdo)]);
}

json_out(['ok' => false, 'error' => 'bad_action'], 400);
