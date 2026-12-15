<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';
require_post();

/* משוב חדש מלומד (feedback.js): פותח שיחה חדשה.
   POST {kind:"general"|"page"|"access", text, page, title, chapter, course}
   access = הודעה מהכרטיס הנעול בדף הבית (בקשת גישה לקורס): course = branch|science.
   msg = הודעה אישית מהמעטפה (inbox.js), לא משוב.
   השם והמייל נלקחים מהמשתמש המחובר. נשמר בטבלה feedback, מופיע בלשונית "משובים" בעמוד הניהול, ונשלח מייל למנהל עם Reply-To של השולח.
   התשובות של המנהל מגיעות ללומד באתר (inbox.js, api/inbox.php). */
$u = require_user();
if (!has_science($u) && !has_branch($u)) json_error('forbidden', 403);

$in = json_input();
$kind = in_array($in['kind'] ?? '', ['page', 'access', 'msg'], true) ? $in['kind'] : 'general';
$raw = trim((string)($in['text'] ?? ''));
if (mb_strlen($raw) > 2000) json_error('too_long');
$text = clean_message($raw);
if ($text === null) json_error('empty');

/* העמוד: רק נתיב באתר (בלי כתובת חיצונית), עם #c=<פרק> אם פרק פתוח. */
$page = (string)($in['page'] ?? '');
if (!preg_match('~^/[A-Za-z0-9/_\-.]*(#c=[\w-]+)?$~', $page) || strlen($page) > 120) $page = '';
$oneLine = function ($s, int $max): string {
    $s = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$s) ?? '';
    return mb_substr(trim(preg_replace('/\s+/u', ' ', $s) ?? ''), 0, $max);
};
$title = $oneLine($in['title'] ?? '', 120);
$chapter = $oneLine($in['chapter'] ?? '', 120);
$pageTitle = trim($title . ($chapter !== '' ? ' · ' . $chapter : ''));
/* הודעה אישית (מהמעטפה, inbox.js): לא משוב, בלי עמוד */
if ($kind === 'msg') { $page = ''; $pageTitle = 'הודעה אישית'; }
/* בקשת גישה לקורס (מהכרטיס הנעול בדף הבית): page = עמוד הקורס, והכותרת קבועה */
if ($kind === 'access') {
    $course = ($in['course'] ?? '') === 'science' ? 'science' : (($in['course'] ?? '') === 'branch' ? 'branch' : '');
    if ($course === '') json_error('bad_course');
    $page = '/' . $course . '/';
    $pageTitle = 'בקשת גישה ל' . ($course === 'branch' ? 'קורס הענפי' : 'קורס המדעי');
}

$pdo = get_pdo();
ensure_feedback_tables($pdo);
if (!feedback_rate_ok($pdo, $u)) json_error('rate_limited', 429);

$now = now_sql();
$pdo->prepare('INSERT INTO feedback (user_id, kind, page, page_title, body, ip, created_at, updated_at, admin_unread) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)')
    ->execute([(int)$u['id'], $kind, $page ?: null, $pageTitle ?: null, $text, client_ip(), $now, $now]);
$id = (int)$pdo->lastInsertId();

notify_feedback($u, $kind, $pageTitle, $page, $text, false);
json_out(['ok' => true, 'id' => $id]);
