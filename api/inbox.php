<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';

/* ההודעות של הלומד (inbox.js: המעטפה בכותרת, והחלון שקופץ כשהמנהל עונה).
   GET  → {threads:[{id, kind, page, title, at, upd, msgs:[{id, a:0|1, t, at, seen}]}], unread}
          a=1 הודעה של המנהל; seen = מתי הלומד ראה אותה (null = עוד לא).
   POST {action:"seen", ids:[threadId...]}  → מסמן שהלומד ראה את התשובות בשיחות האלה (בלי ids: בכולן).
   POST {action:"reply", id, text}          → תגובה של הלומד בשיחה קיימת. נשלח מייל למנהל.
   GET מחזיר גם welcome: {name} למשתמש מאושר שעוד לא ראה את הודעת "ברוכים הבאים"; POST {action:"welcome"} מסמן שראה.
   הודעה אישית חדשה (לא משוב) נשלחת ל-feedback.php עם kind:"msg". */
$u = require_user();
if (!has_science($u) && !has_branch($u)) json_error('forbidden', 403);
$pdo = get_pdo();
ensure_feedback_tables($pdo);
$uid = (int)$u['id'];

function inbox_out(PDO $pdo, int $uid): void {
    global $u;
    ensure_welcome_column($pdo);
    $w = $pdo->prepare('SELECT welcomed_at FROM users WHERE id = ?'); $w->execute([$uid]);
    $wat = $w->fetchColumn();
    $name = ($u['display_name'] ?? '') ?: null;
    if ($wat && !is_admin($u)) ensure_welcome_thread($pdo, $uid, $name, (string)$wat);
    $threads = feedback_threads($pdo, $uid);
    $welcome = (!$wat && !is_admin($u)) ? ['name' => $name] : null;
    $unread = 0;
    foreach ($threads as &$t) {
        unset($t['email'], $t['name'], $t['unread'], $t['acc'], $t['done']);
        foreach ($t['msgs'] as $m) if ($m['a'] === 1 && $m['seen'] === null) $unread++;
    }
    json_out(['ok' => true, 'threads' => $threads, 'unread' => $unread, 'welcome' => $welcome]);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') inbox_out($pdo, $uid);
require_post();
$in = json_input();
$action = (string)($in['action'] ?? '');

if ($action === 'welcome') {
    ensure_welcome_column($pdo);
    $pdo->prepare('UPDATE users SET welcomed_at = ? WHERE id = ? AND welcomed_at IS NULL')->execute([now_sql(), $uid]);
    inbox_out($pdo, $uid);
}

if ($action === 'seen') {
    $ids = array_values(array_filter(array_map('intval', (array)($in['ids'] ?? [])), fn($x) => $x > 0));
    $sql = 'UPDATE feedback_msgs SET seen_at = ? WHERE from_admin = 1 AND seen_at IS NULL AND feedback_id IN (SELECT id FROM feedback WHERE user_id = ?'
         . ($ids ? ' AND id IN (' . implode(',', array_fill(0, count($ids), '?')) . ')' : '') . ')';
    $pdo->prepare($sql)->execute(array_merge([now_sql(), $uid], $ids));
    inbox_out($pdo, $uid);
}

if ($action === 'reply') {
    $id = (int)($in['id'] ?? 0);
    $q = $pdo->prepare('SELECT id, kind, page, page_title FROM feedback WHERE id = ? AND user_id = ?');
    $q->execute([$id, $uid]);
    $t = $q->fetch();
    if (!$t) json_error('not_found', 404);
    $raw = trim((string)($in['text'] ?? ''));
    if (mb_strlen($raw) > 2000) json_error('too_long');
    $text = clean_message($raw);
    if ($text === null) json_error('empty');
    if (!feedback_rate_ok($pdo, $u)) json_error('rate_limited', 429);
    $now = now_sql();
    $pdo->prepare('INSERT INTO feedback_msgs (feedback_id, from_admin, body, created_at) VALUES (?, 0, ?, ?)')->execute([$id, $text, $now]);
    /* תגובה של הלומד = גם אישור שראה את התשובות שלפניה */
    $pdo->prepare('UPDATE feedback_msgs SET seen_at = ? WHERE feedback_id = ? AND from_admin = 1 AND seen_at IS NULL')->execute([$now, $id]);
    $pdo->prepare('UPDATE feedback SET updated_at = ?, admin_unread = 1, done_at = NULL WHERE id = ?')->execute([$now, $id]);
    notify_feedback($u, (string)$t['kind'], (string)($t['page_title'] ?? ''), (string)($t['page'] ?? ''), $text, true);
    inbox_out($pdo, $uid);
}

json_error('bad_action');
