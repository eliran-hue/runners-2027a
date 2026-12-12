<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';
/* לוח הזמנים של כל קורס.
   GET ?course=branch|science (משתמש עם גישה לקורס): {ok, events: [{d:"2027-01-29", k:"exam", t:"...", n:"..."}]}
     d = תאריך, k = סוג (ראו SCHED_KINDS), t = כותרת, n = הערה (לא חובה, למשל שעה או מקום).
   POST (מנהל): {course, events: [...]}: מחליף את כל הלוח של הקורס. מחזיר את הלוח השמור.
   כל עוד המנהל לא שמר לוח, מוחזר לוח ברירת המחדל שהיה כתוב בעמודים עד 07/12/2026. */
header('Cache-Control: private, no-store');

const SCHED_KINDS = ['lesson' => 'שיעור', 'prac' => 'שיעור מעשי', 'meet' => 'מפגש', 'front' => 'מפגש פרונטלי', 'zoom' => 'מפגש בזום', 'work' => 'סדנה', 'lab' => 'מעבדה', 'exam' => 'מבחן', 'other' => 'אחר'];
const SCHED_DEFAULT = [
    'branch' => [
        ['d' => '2027-01-01', 'k' => 'work', 't' => 'סדנת מתודיקה: סבב ראשון'],
        ['d' => '2027-01-01', 'k' => 'lab',  't' => 'מעבדה בפיזיולוגיה'],
        ['d' => '2027-01-08', 'k' => 'work', 't' => 'סדנת מתודיקה: סבב שני'],
        ['d' => '2027-01-15', 'k' => 'exam', 't' => 'מבחן מעשי: סבב ראשון'],
        ['d' => '2027-01-22', 'k' => 'exam', 't' => 'מבחן מעשי: סבב שני'],
        ['d' => '2027-01-29', 'k' => 'exam', 't' => 'בחינה עיונית מסכמת'],
    ],
    'science' => [
        ['d' => '2026-12-14', 'k' => 'meet', 't' => 'מפגש חובה פרונטלי'],
        ['d' => '2026-12-28', 'k' => 'exam', 't' => 'מבחן באנטומיה'],
        ['d' => '2027-02-01', 'k' => 'exam', 't' => 'מבחן בפיזיולוגיה'],
        ['d' => '2027-02-08', 'k' => 'meet', 't' => 'מפגש חובה פרונטלי'],
        ['d' => '2027-02-15', 'k' => 'meet', 't' => 'מפגש חובה פרונטלי'],
        ['d' => '2027-02-22', 'k' => 'exam', 't' => 'מבחן בקניזיולוגיה'],
    ],
];

function sched_get(string $course): array {
    $ev = setting_get('schedule_' . $course, null);
    return is_array($ev) ? $ev : SCHED_DEFAULT[$course];
}

function sched_clean($events): array {
    if (!is_array($events)) json_error('bad_events');
    if (count($events) > 100) json_error('too_many');
    $out = [];
    foreach ($events as $e) {
        if (!is_array($e)) json_error('bad_event');
        $d = (string)($e['d'] ?? '');
        $k = (string)($e['k'] ?? '');
        $t = trim(preg_replace('/\s+/u', ' ', (string)($e['t'] ?? '')));
        $n = trim(preg_replace('/\s+/u', ' ', (string)($e['n'] ?? '')));
        $dt = DateTime::createFromFormat('!Y-m-d', $d);
        if (!$dt || $dt->format('Y-m-d') !== $d) json_error('bad_date');
        if (!isset(SCHED_KINDS[$k])) json_error('bad_kind');
        if ($t === '' || mb_strlen($t) > 120) json_error('bad_title');
        if (mb_strlen($n) > 160) json_error('bad_note');
        $row = ['d' => $d, 'k' => $k, 't' => $t];
        if ($n !== '') $row['n'] = $n;
        $out[] = $row;
    }
    /* לפי תאריך; באותו יום נשמר הסדר שהמנהל קבע */
    $idx = array_keys($out);
    usort($idx, fn($a, $b) => strcmp($out[$a]['d'], $out[$b]['d']) ?: $a <=> $b);
    return array_map(fn($i) => $out[$i], $idx);
}

$u = current_user();
if (!$u) json_error('not_logged_in', 401);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    require_admin();
    $in = json_input();
    $course = (string)($in['course'] ?? '');
    if (!isset(SCHED_DEFAULT[$course])) json_error('bad_course');
    $events = sched_clean($in['events'] ?? null);
    setting_set('schedule_' . $course, $events);
    json_out(['ok' => true, 'course' => $course, 'events' => $events, 'kinds' => SCHED_KINDS]);
}

$course = (string)($_GET['course'] ?? '');
if (!isset(SCHED_DEFAULT[$course])) json_error('bad_course');
if (($course === 'branch' && !has_branch($u)) || ($course === 'science' && !has_science($u))) json_error('forbidden', 403);
json_out(['ok' => true, 'course' => $course, 'events' => sched_get($course), 'kinds' => SCHED_KINDS]);
