<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';
/* פרקים שעוד לא נלמדו בכיתה.
   GET (כל משתמש מחובר): {notyet: {"/branch/training/": ["zones", ...]}, learning: {...}}
   notyet = עוד לא נלמד בכיתה, learning = בלימוד עכשיו. פרק שלא מופיע באף אחד מהם = נלמד.
   GET ?catalog=1 (מנהל): גם רשימת כל העמודים והפרקים, לעמוד הניהול.
   POST (מנהל): {url, chapter, state: "done"|"learning"|"notyet"} (או on=true/false כמו פעם).
   חומר העשרה: GET מחזיר גם extra: {url: [chapterIds]}; POST {url, chapter, extra: true|false}.
   לפרק העשרה אין מצב לימוד: סימון העשרה מוחק ממנו "בלימוד"/"עוד לא נלמד", ו-POST state עליו נדחה (extra_chapter).
   נושא בתוך פרק שמסומן "העשרה · לא למבחן" (למשל שריר ביחידה 5): GET מחזיר xtopics: {url: [topicIds]};
   POST {url, topic, xt: true|false}. הנושאים מוגדרים בקטלוג (chapters[].topics, scripts/build_catalog.py).
   העמודים (unit5, exam, skeleton.js) מסמנים את הנושא ומוציאים אותו מהבחנים; nav.js שומר עותק ב-localStorage (runners.xt).
   נושא שהמרצה הדגישה ("🎯 דגש של המרצה", צפוי במבחן): GET מחזיר etopics: {url: [topicIds]}; POST {url, topic, em: true|false}.
   נושא הוא או העשרה או דגש, לא שניהם: סימון אחד מוחק את השני. nav.js שומר עותק ב-runners.et.
   פרק שלם בדגש של המרצה (בכל עמודי האתר): GET מחזיר emch: {url: [chapterIds]}; POST {url, chapter, em: true|false}.
   פרק הוא או העשרה (extra, "לא למבחן") או דגש, לא שניהם. לפרק דגש יש מצב לימוד כרגיל.
   xtopics_all / etopics_all: הנושאים בפועל, כולל כל הנושאים של פרקים שמסומנים העשרה / דגש (לתרגיל הזיהוי, לסימולטור ולשאלות ההכנה). */
header('Cache-Control: private, no-store');
$u = current_user();
if (!$u) json_error('not_logged_in', 401);
$catalog = require __DIR__ . '/_catalog.php';
$valid = [];
foreach ($catalog as $p) foreach ($p['chapters'] as $c) $valid[$p['url']][$c['id']] = true;
$validTopic = [];
foreach ($catalog as $p) foreach ($p['chapters'] as $c) foreach ($c['topics'] ?? [] as $t) $validTopic[$p['url']][$t['id']] = true;
$xt = setting_get('xtopics', []);
if (!is_array($xt)) $xt = [];
$et = setting_get('etopics', []);
if (!is_array($et)) $et = [];
$emch = setting_get('emch', []);
if (!is_array($emch)) $emch = [];

$maps = ['notyet' => setting_get('notyet', []), 'learning' => setting_get('learning', [])];
$extra = setting_get('extra', []);
if (!is_array($extra)) $extra = [];
foreach ($maps as $k => $m) if (!is_array($m)) $maps[$k] = [];

/* עמוד חדש שעוד לא נלמד בכיתה: בפעם הראשונה (בלבד) כל הפרקים שלו מסומנים "עוד לא נלמד".
   אחרי זה המנהל משנה כרגיל בעמוד הניהול, והסימון לא חוזר. */
$SEED_NOTYET = ['/science/anatomy/unit5/'];
$seeded = setting_get('notyet_seeded', []);
if (!is_array($seeded)) $seeded = [];
foreach ($SEED_NOTYET as $url) {
    if (in_array($url, $seeded, true) || empty($valid[$url])) continue;
    $maps['notyet'][$url] = array_keys($valid[$url]);
    unset($maps['learning'][$url]);
    setting_set('notyet', $maps['notyet']);
    setting_set('learning', $maps['learning']);
    $seeded[] = $url;
    setting_set('notyet_seeded', $seeded);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    require_admin();
    $in = json_input();
    $url = (string)($in['url'] ?? ''); $ch = (string)($in['chapter'] ?? '');
    if (array_key_exists('topic', $in)) {
        $tp = (string)$in['topic'];
        if (empty($validTopic[$url][$tp])) json_error('bad_topic');
        /* xt = העשרה, em = דגש של המרצה. סימון באחד מוחק מהשני. */
        $on = ['xt' => array_key_exists('xt', $in) ? !empty($in['xt']) : null, 'em' => array_key_exists('em', $in) ? !empty($in['em']) : null];
        if ($on['xt']) $on['em'] = false;
        if ($on['em']) $on['xt'] = false;
        foreach (['xt' => 'xtopics', 'em' => 'etopics'] as $k => $key) {
            if ($on[$k] === null) continue;
            $map = $k === 'xt' ? $xt : $et;
            $list = array_values(array_filter($map[$url] ?? [], fn($x) => $x !== $tp && !empty($validTopic[$url][$x])));
            if ($on[$k]) $list[] = $tp;
            if ($list) $map[$url] = $list; else unset($map[$url]);
            setting_set($key, $map);
            if ($k === 'xt') $xt = $map; else $et = $map;
        }
    } else {
    if (empty($valid[$url][$ch])) json_error('bad_chapter');
    if (array_key_exists('em', $in) && !array_key_exists('topic', $in)) {
        if (empty($valid[$url][$ch])) json_error('bad_chapter');
        $list = array_values(array_filter($emch[$url] ?? [], fn($x) => $x !== $ch && !empty($valid[$url][$x])));
        if (!empty($in['em'])) {
            $list[] = $ch;
            /* דגש ולא העשרה */
            $l2 = array_values(array_filter($extra[$url] ?? [], fn($x) => $x !== $ch));
            if ($l2) $extra[$url] = $l2; else unset($extra[$url]);
            setting_set('extra', $extra);
        }
        if ($list) $emch[$url] = $list; else unset($emch[$url]);
        setting_set('emch', $emch);
    } elseif (array_key_exists('extra', $in)) {
        $list = array_values(array_filter($extra[$url] ?? [], fn($x) => $x !== $ch && !empty($valid[$url][$x])));
        if (!empty($in['extra'])) {
            $list[] = $ch;
            /* העשרה ולא דגש */
            $l3 = array_values(array_filter($emch[$url] ?? [], fn($x) => $x !== $ch));
            if ($l3) $emch[$url] = $l3; else unset($emch[$url]);
            setting_set('emch', $emch);
            /* פרק העשרה לא מקבל מצב לימוד: מוחקים ממנו "בלימוד" / "עוד לא נלמד". אם יוסר הסימון, הוא חוזר ל"נלמד". */
            foreach ($maps as $k => $map) {
                $l2 = array_values(array_filter($map[$url] ?? [], fn($x) => $x !== $ch));
                if ($l2) $map[$url] = $l2; else unset($map[$url]);
                $maps[$k] = $map;
                setting_set($k, $map);
            }
        }
        if ($list) $extra[$url] = $list; else unset($extra[$url]);
        setting_set('extra', $extra);
    } else {
    $state = (string)($in['state'] ?? (!empty($in['on']) ? 'notyet' : 'done'));
    if (!in_array($state, ['done', 'learning', 'notyet'], true)) json_error('bad_state');
    if (in_array($ch, $extra[$url] ?? [], true)) json_error('extra_chapter');
    foreach ($maps as $k => $map) {
        $list = array_values(array_filter($map[$url] ?? [], fn($x) => $x !== $ch && !empty($valid[$url][$x])));
        if ($state === $k) $list[] = $ch;
        if ($list) $map[$url] = $list; else unset($map[$url]);
        $maps[$k] = $map;
        setting_set($k, $map);
    }
    }
    }
}
/* גם סימונים ישנים: פרק שמסומן העשרה לא מוחזר כ"בלימוד" או "עוד לא נלמד" */
foreach ($maps as $k => $map) foreach ($map as $url => $ids) {
    $ids = array_values(array_filter($ids, fn($x) => !in_array($x, $extra[$url] ?? [], true)));
    if ($ids) $maps[$k][$url] = $ids; else unset($maps[$k][$url]);
}
/* הנושאים בפועל: נושא מסומן, או נושא בפרק שמסומן כולו (העשרה / דגש). נושא שבפועל העשרה לא נחשב דגש. */
$xtAll = $xt; $etAll = $et;
foreach ($catalog as $p) foreach ($p['chapters'] as $c) {
    if (empty($c['topics'])) continue;
    $ids = array_column($c['topics'], 'id');
    if (in_array($c['id'], $extra[$p['url']] ?? [], true)) $xtAll[$p['url']] = array_values(array_unique(array_merge($xtAll[$p['url']] ?? [], $ids)));
    if (in_array($c['id'], $emch[$p['url']] ?? [], true)) $etAll[$p['url']] = array_values(array_unique(array_merge($etAll[$p['url']] ?? [], $ids)));
}
foreach ($etAll as $u2 => $ids) {
    $ids = array_values(array_diff($ids, $xtAll[$u2] ?? []));
    if ($ids) $etAll[$u2] = $ids; else unset($etAll[$u2]);
}
$out = ['ok' => true, 'notyet' => (object)$maps['notyet'], 'learning' => (object)$maps['learning'], 'extra' => (object)$extra, 'xtopics' => (object)$xt, 'etopics' => (object)$et, 'emch' => (object)$emch, 'xtopics_all' => (object)$xtAll, 'etopics_all' => (object)$etAll];
if (!empty($_GET['catalog']) && is_admin($u)) $out['catalog'] = $catalog;
json_out($out);
