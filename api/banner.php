<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';

/* באנר הודעה בראש האתר (מתחת לסרגל העליון), שהמנהל מגדיר בעמוד הניהול. נשמר ב-site_settings במפתח banner.
   GET          → {banner: {id, text, link, label, tone, close, aud} | null}  למשתמש מאושר, לפי הקורס שלו ועד התאריך שנקבע.
                  banner.js מציג באנר של קורס אחד רק בעמודים של אותו קורס (ובעמודים שמחוץ לקורסים, כמו דף הבית).
   GET ?all=1   → {banner: ההגדרה המלאה, כולל on, aud, until}  (רק מנהל, לעריכה)
   POST         → שמירת ההגדרה (רק מנהל): {on, text, link, label, tone, aud, close, until}
   id משתנה כשמשנים את הטקסט או הקישור, וכך באנר חדש מופיע שוב גם למי שסגר את הקודם. */
const BANNER_TONES = ['info', 'warn', 'ok', 'alert'];
const BANNER_AUD = ['all', 'branch', 'science'];

function banner_get(): ?array {
    $b = setting_get('banner');
    return is_array($b) ? $b : null;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!empty($_GET['all'])) { require_admin(); json_out(['ok' => true, 'banner' => banner_get()]); }
    $u = require_user();
    if (!has_science($u) && !has_branch($u)) json_error('forbidden', 403);
    $b = banner_get();
    $show = $b && !empty($b['on']) && ($b['text'] ?? '') !== ''
        && (($b['aud'] ?? 'all') === 'all' || (($b['aud'] === 'branch') ? has_branch($u) : has_science($u)))
        && (empty($b['until']) || date('Y-m-d') <= $b['until']);
    json_out(['ok' => true, 'banner' => $show ? [
        'id' => $b['id'], 'text' => $b['text'], 'link' => $b['link'] ?? '', 'label' => $b['label'] ?? '',
        'tone' => $b['tone'] ?? 'info', 'close' => !empty($b['close']), 'aud' => $b['aud'] ?? 'all',
    ] : null]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_out(['ok' => false, 'error' => 'method'], 405);
require_admin();
$in = json_input();
$text = trim(preg_replace('/\s+/u', ' ', (string)($in['text'] ?? '')) ?? '');
$link = trim((string)($in['link'] ?? ''));
$label = trim(preg_replace('/\s+/u', ' ', (string)($in['label'] ?? '')) ?? '');
$tone = in_array($in['tone'] ?? '', BANNER_TONES, true) ? $in['tone'] : 'info';
$aud = in_array($in['aud'] ?? '', BANNER_AUD, true) ? $in['aud'] : 'all';
$until = (string)($in['until'] ?? '');
$on = !empty($in['on']);
if (mb_strlen($text) > 220) json_out(['ok' => false, 'error' => 'bad_text'], 400);
if ($on && $text === '') json_out(['ok' => false, 'error' => 'empty_text'], 400);
/* קישור: נתיב באתר (/...) או כתובת https מלאה */
if ($link !== '' && !preg_match('~^(/(?!/)[^\s"<>]*|https://[^\s"<>]+)$~', $link)) json_out(['ok' => false, 'error' => 'bad_link'], 400);
if (mb_strlen($link) > 300 || mb_strlen($label) > 40) json_out(['ok' => false, 'error' => 'bad_link'], 400);
if ($until !== '' && (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $until) || !checkdate((int)substr($until, 5, 2), (int)substr($until, 8, 2), (int)substr($until, 0, 4))))
    json_out(['ok' => false, 'error' => 'bad_until'], 400);
$b = [
    'on' => $on, 'text' => $text, 'link' => $link, 'label' => $link !== '' ? $label : '', 'tone' => $tone, 'aud' => $aud,
    'close' => !empty($in['close']), 'until' => $until,
    'id' => substr(md5($text . '|' . $link . '|' . $tone), 0, 10), 'saved_at' => now_sql(),
];
setting_set('banner', $b);
json_out(['ok' => true, 'banner' => $b]);
