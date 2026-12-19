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
   POST {url, topic, xt: true|false}. הנושאים: שרירי יחידה 5 בקטלוג (scripts/build_catalog.py), ותתי-הנושאים (כותרות h3) בכל הפרקים
   ב-_topics.php (scripts/build_topics.js, topics.js).
   העמודים (unit5, exam, skeleton.js) מסמנים את הנושא ומוציאים אותו מהבחנים; nav.js שומר עותק ב-localStorage (runners.xt).
   נושא שהמרצה הדגישה ("🎯 דגש של המרצה", צפוי במבחן): GET מחזיר etopics: {url: [topicIds]}; POST {url, topic, em: true|false}.
   נושא הוא או העשרה או דגש, לא שניהם: סימון אחד מוחק את השני. nav.js שומר עותק ב-runners.et. */
header('Cache-Control: private, no-store');
$u = current_user();
if (!$u) json_error('not_logged_in', 401);
$catalog = require __DIR__ . '/_catalog.php';
/* תתי-הנושאים בכל פרק (scripts/build_topics.js → _topics.php), אחרי השרירים של יחידה 5 שכבר בקטלוג */
$TOPICS = is_file(__DIR__ . '/_topics.php') ? (require __DIR__ . '/_topics.php') : [];
foreach ($catalog as &$cp) foreach ($cp['chapters'] as &$cc) {
    $more = $TOPICS[$cp['url']][$cc['id']] ?? [];
    if ($more) $cc['topics'] = array_merge($cc['topics'] ?? [], $more);
}
unset($cp, $cc);
$valid = [];
foreach ($catalog as $p) foreach ($p['chapters'] as $c) $valid[$p['url']][$c['id']] = true;
$validTopic = [];
foreach ($catalog as $p) foreach ($p['chapters'] as $c) foreach ($c['topics'] ?? [] as $t) $validTopic[$p['url']][$t['id']] = true;
$xt = setting_get('xtopics', []);
if (!is_array($xt)) $xt = [];
$et = setting_get('etopics', []);
if (!is_array($et)) $et = [];

$maps = ['notyet' => setting_get('notyet', []), 'learning' => setting_get('learning', [])];
$extra = setting_get('extra', []);
if (!is_array($extra)) $extra = [];
foreach ($maps as $k => $m) if (!is_array($m)) $maps[$k] = [];

/* עמוד חדש שעוד לא נלמד בכיתה: בפעם הראשונה (בלבד) כל הפרקים שלו מסומנים "עוד לא נלמד".
   אחרי זה המנהל משנה כרגיל בעמוד הניהול, והסימון לא חוזר. */
$SEED_NOTYET = ['/science/anatomy/unit5/', '/science/physiology/unit1/', '/science/physiology/unit2/'];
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
    if (array_key_exists('extra', $in)) {
        $list = array_values(array_filter($extra[$url] ?? [], fn($x) => $x !== $ch && !empty($valid[$url][$x])));
        if (!empty($in['extra'])) {
            $list[] = $ch;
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
$out = ['ok' => true, 'notyet' => (object)$maps['notyet'], 'learning' => (object)$maps['learning'], 'extra' => (object)$extra, 'xtopics' => (object)$xt, 'etopics' => (object)$et];
if (!empty($_GET['catalog']) && is_admin($u)) $out['catalog'] = $catalog;
json_out($out);
