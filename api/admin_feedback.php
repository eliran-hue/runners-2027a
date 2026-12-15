<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';

/* לשונית "משובים" בעמוד הניהול (רק מנהל).
   GET  → {threads:[{id, email, name, kind, page, title, at, upd, unread, msgs:[...]}], unread}
   GET ?count=1 → {unread, pending}  (למעטפה ולאייקון הבקשות בכותרת של המנהל; pending = בקשות הרשמה שממתינות לאישור)
   POST {action:"reply", id, text, email:bool} → תשובה ללומד. קופצת לו באתר; email=true שולח לו גם מייל.
   POST {action:"read", id, unread:bool}       → סימון השיחה כנקראה / כלא נקראה.
   POST {action:"done", id, done:bool}         → "נקרא, בלי לענות": השיחה לא נחשבת "ממתין לתשובה" עד שהלומד כותב שוב.
   POST {action:"delete", id}                  → מחיקת השיחה וכל ההודעות בה. */
require_admin();
$pdo = get_pdo();
ensure_feedback_tables($pdo);

function admin_fb_out(PDO $pdo, array $extra = []): void {
    /* שיחת "ברוכים הבאים" והודעה ששלח המנהל (kind admin) מופיעות כאן רק אם המשתמש הגיב עליהן */
    $threads = array_values(array_filter(feedback_threads($pdo, null), fn($t) => !in_array($t['kind'], ['welcome', 'admin'], true)
        || count(array_filter($t['msgs'], fn($m) => $m['a'] === 0)) > 0));
    $unread = 0;
    foreach ($threads as $t) if ($t['unread']) $unread++;
    json_out(['ok' => true, 'threads' => $threads, 'unread' => $unread] + $extra);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!empty($_GET['count'])) {
        /* ממתין לאישור = כמו isPending() בעמוד הניהול: אימת את המייל (התחבר), אין לו גישה לאף קורס, ואינו מנהל */
        $adm = array_map('strtolower', admin_emails());
        $pend = 0;
        foreach ($pdo->query('SELECT email FROM users WHERE COALESCE(branch_access, 0) = 0 AND COALESCE(science_access, 0) = 0 AND last_login_at IS NOT NULL')->fetchAll(PDO::FETCH_COLUMN) as $em)
            if (!in_array(strtolower((string)$em), $adm, true)) $pend++;
        json_out(['ok' => true, 'unread' => (int)$pdo->query('SELECT COUNT(*) FROM feedback WHERE admin_unread = 1')->fetchColumn(), 'pending' => $pend]);
    }
    admin_fb_out($pdo);
}
require_post();
$in = json_input();
$action = (string)($in['action'] ?? '');
$id = (int)($in['id'] ?? 0);
$q = $pdo->prepare('SELECT f.id, f.body, f.created_at, u.email, u.display_name FROM feedback f LEFT JOIN users u ON u.id = f.user_id WHERE f.id = ?');
$q->execute([$id]);
$t = $q->fetch();
if (!$t) json_error('not_found', 404);

if ($action === 'read') {
    $pdo->prepare('UPDATE feedback SET admin_unread = ? WHERE id = ?')->execute([!empty($in['unread']) ? 1 : 0, $id]);
    admin_fb_out($pdo);
}

/* "סימון כנקרא, בלי לענות": השיחה יוצאת מ"ממתינים לתשובה" (done_at). done:false מחזיר אותה. */
if ($action === 'done') {
    if (!empty($in['done'])) $pdo->prepare('UPDATE feedback SET done_at = ?, admin_unread = 0 WHERE id = ?')->execute([now_sql(), $id]);
    else $pdo->prepare('UPDATE feedback SET done_at = NULL WHERE id = ?')->execute([$id]);
    admin_fb_out($pdo);
}

if ($action === 'delete') {
    $pdo->prepare('DELETE FROM feedback_msgs WHERE feedback_id = ?')->execute([$id]);
    $pdo->prepare('DELETE FROM feedback WHERE id = ?')->execute([$id]);
    admin_fb_out($pdo);
}

if ($action === 'reply') {
    $raw = trim((string)($in['text'] ?? ''));
    if (mb_strlen($raw) > 4000) json_error('too_long');
    $text = clean_message($raw, 4000);
    if ($text === null) json_error('empty');
    $now = now_sql();
    $pdo->prepare('INSERT INTO feedback_msgs (feedback_id, from_admin, body, created_at) VALUES (?, 1, ?, ?)')->execute([$id, $text, $now]);
    $pdo->prepare('UPDATE feedback SET updated_at = ?, admin_unread = 0 WHERE id = ?')->execute([$now, $id]);
    $mailed = null;
    if (!empty($in['email']) && $t['email']) {
        $site = rtrim(config()['site_url'] ?? 'https://runners2027.fyi', '/');
        $snip = mb_strlen($t['body']) > 200 ? mb_substr($t['body'], 0, 200) . '…' : $t['body'];
        $body = "שלום" . ($t['display_name'] ? ' ' . $t['display_name'] : '') . ",\n\n"
              . "אלירן ענה על המשוב ששלחת באתר של קורס מדריכי ריצות ארוכות 2027א.\n\n"
              . "ההודעה שלך (" . (new DateTime($t['created_at']))->format('d.m.Y') . "):\n"
              . "> " . str_replace("\n", "\n> ", $snip) . "\n\n"
              . "התשובה:\n"
              . "----------------------------------------\n"
              . $text . "\n"
              . "----------------------------------------\n\n"
              . "אפשר לראות את כל ההודעות ולהגיב באתר, דרך המעטפה שבסרגל העליון:\n$site/\n";
        $mailed = false;
        try { $mailed = send_site_mail((string)$t['email'], 'אלירן ענה על המשוב שלך', $body); }
        catch (Throwable $e) { error_log('[runners api] feedback reply mail: ' . $e->getMessage()); }
    }
    admin_fb_out($pdo, ['mailed' => $mailed]);
}

json_error('bad_action');
