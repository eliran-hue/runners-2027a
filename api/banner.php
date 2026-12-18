<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';

/* באנרים בראש האתר (מתחת לסרגל העליון), שהמנהל מגדיר בעמוד הניהול. נשמרים ב-site_settings במפתח banner.
   עד שני באנרים (מ-18/12/2026):
     mode = all   → באנר אחד לשני הקורסים יחד (המשבצת all), מוצג בכל האתר.
     mode = split → באנר נפרד לכל קורס (המשבצות branch ו-science, כל אחת עם מתג משלה). באנר של קורס מוצג רק בעמודי אותו קורס.
   לכל משבצת: {on, text, link, label, tone, close, until, id}.
   GET          → {banners: [{id, text, link, label, tone, close, aud}], banner: הראשון | null}  למשתמש מאושר, לפי הקורסים שלו ועד התאריך.
                  banner.js בוחר את הבאנר שמתאים לעמוד (באנר של קורס רק בעמודי הקורס, לא בדף הבית).
   GET ?all=1   → {banner: {mode, all, branch, science}}  (רק מנהל, לעריכה)
   POST         → שמירה (רק מנהל): {mode, all, branch, science}
   id (כמו בגרסה הקודמת: לפי הטקסט, הקישור והצבע) משתנה כשמשנים אותם, וכך באנר חדש מופיע שוב גם למי שסגר את הקודם.
   הגדרה ישנה (באנר יחיד עם aud) מומרת לבד: aud=all → mode all, אחרת mode split והמשבצת של אותו קורס. */
const BANNER_TONES = ['info', 'warn', 'ok', 'alert'];
const BANNER_SLOTS = ['all', 'branch', 'science'];

function banner_slot_empty(): array {
    return ['on' => false, 'text' => '', 'link' => '', 'label' => '', 'tone' => 'info', 'close' => true, 'until' => '', 'id' => ''];
}
function banner_get(): array {
    $b = setting_get('banner');
    $out = ['mode' => 'all', 'all' => banner_slot_empty(), 'branch' => banner_slot_empty(), 'science' => banner_slot_empty()];
    if (!is_array($b)) return $out;
    if (isset($b['mode'])) {
        $out['mode'] = $b['mode'] === 'split' ? 'split' : 'all';
        foreach (BANNER_SLOTS as $s) if (is_array($b[$s] ?? null)) $out[$s] = array_merge(banner_slot_empty(), $b[$s]);
        if (isset($b['saved_at'])) $out['saved_at'] = $b['saved_at'];
        return $out;
    }
    /* הגדרה ישנה: באנר יחיד */
    $aud = in_array($b['aud'] ?? 'all', BANNER_SLOTS, true) ? ($b['aud'] ?? 'all') : 'all';
    $slot = array_merge(banner_slot_empty(), array_intersect_key($b, banner_slot_empty()));
    $out['mode'] = $aud === 'all' ? 'all' : 'split';
    $out[$aud] = $slot;
    return $out;
}
function banner_live(array $s): bool {
    return !empty($s['on']) && ($s['text'] ?? '') !== '' && (empty($s['until']) || date('Y-m-d') <= $s['until']);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!empty($_GET['all'])) { require_admin(); json_out(['ok' => true, 'banner' => banner_get()]); }
    $u = require_user();
    if (!has_science($u) && !has_branch($u)) json_error('forbidden', 403);
    $b = banner_get();
    $slots = $b['mode'] === 'split'
        ? array_values(array_filter(['branch', 'science'], fn($s) => $s === 'branch' ? has_branch($u) : has_science($u)))
        : ['all'];
    $list = [];
    foreach ($slots as $s) {
        $x = $b[$s];
        if (!banner_live($x)) continue;
        $list[] = ['id' => $x['id'], 'text' => $x['text'], 'link' => $x['link'] ?? '', 'label' => $x['label'] ?? '',
            'tone' => $x['tone'] ?? 'info', 'close' => !empty($x['close']), 'aud' => $s];
    }
    json_out(['ok' => true, 'banners' => $list, 'banner' => $list[0] ?? null]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_out(['ok' => false, 'error' => 'method'], 405);
require_admin();
$in = json_input();
$mode = ($in['mode'] ?? '') === 'split' ? 'split' : 'all';
$used = $mode === 'split' ? ['branch', 'science'] : ['all'];
$out = ['mode' => $mode];
foreach (BANNER_SLOTS as $s) {
    $x = is_array($in[$s] ?? null) ? $in[$s] : [];
    $err = fn(string $e) => json_out(['ok' => false, 'error' => $e, 'slot' => $s], 400);
    $text = trim(preg_replace('/\s+/u', ' ', (string)($x['text'] ?? '')) ?? '');
    $link = trim((string)($x['link'] ?? ''));
    $label = trim(preg_replace('/\s+/u', ' ', (string)($x['label'] ?? '')) ?? '');
    $tone = in_array($x['tone'] ?? '', BANNER_TONES, true) ? $x['tone'] : 'info';
    $until = (string)($x['until'] ?? '');
    $on = !empty($x['on']);
    $active = in_array($s, $used, true);
    /* משבצת שלא בשימוש במצב הנוכחי נשמרת כטיוטה (כדי שלא תאבד במעבר בין המצבים), אבל נבדקת פחות */
    if (mb_strlen($text) > 220) $err('bad_text');
    if ($active && $on && $text === '') $err('empty_text');
    /* קישור: נתיב באתר (/...) או כתובת https מלאה */
    if ($link !== '' && !preg_match('~^(/(?!/)[^\s"<>]*|https://[^\s"<>]+)$~', $link)) {
        if ($active) $err('bad_link'); else $link = '';
    }
    if (mb_strlen($link) > 300 || mb_strlen($label) > 40) $err('bad_link');
    if ($until !== '' && (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $until) || !checkdate((int)substr($until, 5, 2), (int)substr($until, 8, 2), (int)substr($until, 0, 4)))) {
        if ($active) $err('bad_until'); else $until = '';
    }
    $out[$s] = [
        'on' => $on, 'text' => $text, 'link' => $link, 'label' => $link !== '' ? $label : '', 'tone' => $tone,
        'close' => !empty($x['close']), 'until' => $until,
        'id' => substr(md5($text . '|' . $link . '|' . $tone), 0, 10),
    ];
}
$out['saved_at'] = now_sql();
setting_set('banner', $out);
json_out(['ok' => true, 'banner' => $out]);
