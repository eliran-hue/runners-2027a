<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';

/* רשימת המשתמשים לעמוד הניהול: מייל, תאריכים, פרקים שהושלמו, וגישה לקורס המדעי.
   last_login_at = מתי התחבר בקוד מהמייל; last_seen_at / last_seen_path = הכניסה האחרונה שלו לעמוד באתר (מתוך page_views). */
require_admin();
ensure_schema();
ensure_views_table(get_pdo());
$seen = [];
foreach (get_pdo()->query('SELECT pv.user_id, pv.path, pv.created_at FROM page_views pv
    JOIN (SELECT user_id, MAX(id) AS mid FROM page_views WHERE user_id IS NOT NULL GROUP BY user_id) m ON m.mid = pv.id')->fetchAll() as $v) {
    $seen[(int)$v['user_id']] = $v;
}
/* "פעיל" = הייתה לו פעילות כלשהי מעבר לרישום עצמו: נכנס לעמוד בתוך קורס, נשמרה לו התקדמות,
   או חזר לאתר (התחברות או כניסה לעמוד) יותר מ-30 דקות אחרי הפעם הראשונה שראינו אותו. */
$act = [];
foreach (get_pdo()->query("SELECT user_id, MIN(created_at) AS first_at, MAX(created_at) AS last_at,
    SUM(CASE WHEN path LIKE '/branch/%' OR path LIKE '/science/%' THEN 1 ELSE 0 END) AS course_views
    FROM page_views WHERE user_id IS NOT NULL GROUP BY user_id")->fetchAll() as $v) {
    $act[(int)$v['user_id']] = ['first' => $v['first_at'], 'last' => $v['last_at'], 'course' => (int)$v['course_views']];
}
ensure_logins_table(get_pdo());
foreach (get_pdo()->query('SELECT user_id, MIN(created_at) AS first_at, MAX(created_at) AS last_at FROM logins GROUP BY user_id')->fetchAll() as $l) {
    $id = (int)$l['user_id'];
    $a = $act[$id] ?? ['first' => $l['first_at'], 'last' => $l['last_at'], 'course' => 0];
    if (strcmp((string)$l['first_at'], (string)$a['first']) < 0) $a['first'] = $l['first_at'];
    if (strcmp((string)$l['last_at'], (string)$a['last']) > 0) $a['last'] = $l['last_at'];
    $act[$id] = $a;
}
$rows = get_pdo()->query('SELECT u.id, u.email, u.display_name, u.created_at, u.last_login_at, u.science_access, u.branch_access, u.requested_course, p.data, p.updated_at
    FROM users u LEFT JOIN progress p ON p.user_id = u.id ORDER BY u.created_at DESC')->fetchAll();

$out = [];
foreach ($rows as $r) {
    $done = [];
    $raw = (string)($r['data'] ?? '{}');
    $new = migrate_progress($raw);
    if ($new !== null) {
        get_pdo()->prepare('UPDATE progress SET data = ? WHERE user_id = ?')->execute([$new, $r['id']]);
        $raw = $new;
    }
    $keys = json_decode($raw, true)['keys'] ?? [];
    foreach ($keys as $k => $v) {
        if (substr($k, -5) !== '.done') continue;
        $d = json_decode((string)$v, true);
        $done[substr($k, 0, -5)] = is_array($d) ? count(array_filter($d)) : 0;
    }
    $a = $act[(int)$r['id']] ?? null;
    $back = $a && strtotime((string)$a['last']) - strtotime((string)$a['first']) > 30 * 60;
    $active = count($keys) > 0 || ($a && $a['course'] > 0) || $back;
    $u = ['email' => $r['email'], 'science_access' => $r['science_access'], 'branch_access' => $r['branch_access']];
    $out[] = [
        'email' => $r['email'],
        'name' => $r['display_name'] ?? null,
        'created_at' => $r['created_at'],
        'last_login_at' => $r['last_login_at'],
        'last_seen_at' => $seen[(int)$r['id']]['created_at'] ?? null,
        'last_seen_path' => $seen[(int)$r['id']]['path'] ?? null,
        'progress_at' => $r['updated_at'],
        'done' => (object)$done,
        'branch' => has_branch($u),
        'science' => has_science($u),
        'course' => $r['requested_course'] ?? null,
        'admin' => is_admin($u),
        'active' => $active || is_admin($u),
    ];
}
json_out(['ok' => true, 'users' => $out]);
