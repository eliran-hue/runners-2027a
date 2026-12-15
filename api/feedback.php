<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';
require_post();

/* משוב מהלומדים (כרגע מעמודי הקורס המדעי, feedback.js).
   POST {kind:"general"|"page", text, page, title, chapter}
   השם והמייל נלקחים מהמשתמש המחובר. המשוב נשמר בטבלה feedback (גיבוי) ונשלח במייל למנהל, עם Reply-To של השולח. */
$u = require_user();
if (!has_science($u) && !has_branch($u)) json_error('forbidden', 403);

$in = json_input();
$kind = ($in['kind'] ?? '') === 'page' ? 'page' : 'general';
$text = trim(str_replace("\r\n", "\n", (string)($in['text'] ?? '')));
$text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text) ?? '';
if (mb_strlen($text) < 2) json_error('empty');
if (mb_strlen($text) > 2000) json_error('too_long');

/* העמוד: רק נתיב באתר (בלי כתובת חיצונית), עם #c=<פרק> אם פרק פתוח. */
$page = (string)($in['page'] ?? '');
if (!preg_match('~^/[A-Za-z0-9/_\-.]*(#c=[\w-]+)?$~', $page) || strlen($page) > 120) $page = '';
$oneLine = function ($s, int $max): string {
    $s = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$s) ?? '';
    return mb_substr(trim(preg_replace('/\s+/u', ' ', $s) ?? ''), 0, $max);
};
$title = $oneLine($in['title'] ?? '', 120);
$chapter = $oneLine($in['chapter'] ?? '', 120);

$pdo = get_pdo();
if ($pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite') {
    $pdo->exec('CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INT NOT NULL, kind VARCHAR(10) NOT NULL, page VARCHAR(120) NULL, page_title VARCHAR(250) NULL, body TEXT NOT NULL, ip VARCHAR(45) NULL, created_at DATETIME NOT NULL)');
} else {
    $pdo->exec('CREATE TABLE IF NOT EXISTS feedback (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        kind VARCHAR(10) NOT NULL,
        page VARCHAR(120) NULL,
        page_title VARCHAR(250) NULL,
        body TEXT NOT NULL,
        ip VARCHAR(45) NULL,
        created_at DATETIME NOT NULL,
        INDEX fb_user (user_id, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
}

/* מגבלה: עד 5 משובים ב-10 דקות ועד 30 ביום לכל משתמש (המנהל בלי מגבלה). */
if (!is_admin($u)) {
    $q = $pdo->prepare('SELECT COUNT(*) FROM feedback WHERE user_id = ? AND created_at > ?');
    $q->execute([(int)$u['id'], now_sql('-10 minutes')]);
    if ((int)$q->fetchColumn() >= 5) json_error('rate_limited', 429);
    $q->execute([(int)$u['id'], now_sql('-1 day')]);
    if ((int)$q->fetchColumn() >= 30) json_error('rate_limited', 429);
}

$pageTitle = trim($title . ($chapter !== '' ? ' · ' . $chapter : ''));
$pdo->prepare('INSERT INTO feedback (user_id, kind, page, page_title, body, ip, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    ->execute([(int)$u['id'], $kind, $page ?: null, $pageTitle ?: null, $text, client_ip(), now_sql()]);

$c = config();
$site = rtrim($c['site_url'] ?? 'https://runners2027.fyi', '/');
$email = (string)$u['email'];
$name = ($u['display_name'] ?? '') ?: '(לא הוזן שם)';
$kindTxt = $kind === 'page' ? 'העמוד הנוכחי' : 'משוב כללי';
$subject = 'משוב חדש מהאתר: ' . (($u['display_name'] ?? '') ?: $email) . ' · ' . $kindTxt;
$body = "שלום,\n\n"
      . "התקבל משוב חדש באתר של קורס מדריכי ריצות ארוכות 2027א:\n\n"
      . "    שם: $name\n"
      . "    מייל: $email\n"
      . "    סוג: $kindTxt\n"
      . ($pageTitle !== '' ? "    עמוד: $pageTitle\n" : '')
      . ($page !== '' ? "    כתובת: $site$page\n" : '')
      . "    זמן: " . (new DateTime())->format('d.m.Y H:i') . "\n\n"
      . "המשוב:\n"
      . "----------------------------------------\n"
      . $text . "\n"
      . "----------------------------------------\n\n"
      . "אפשר להשיב למייל הזה, והתשובה תגיע ישירות אל $email.\n";
$sent = false;
foreach (admin_emails() as $a) {
    try { $sent = send_site_mail($a, $subject, $body, $email) || $sent; }
    catch (Throwable $e) { error_log('[runners api] feedback: ' . $e->getMessage()); }
}
if (!$sent) error_log('[runners api] feedback mail failed (saved in table feedback)');

json_out(['ok' => true]);
