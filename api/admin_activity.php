<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';

/* היסטוריית הפעילות של משתמש אחד לעמוד הניהול: 50 הכניסות האחרונות שלו לעמודים (עמוד ושעה),
   ובנוסף עד 50 ההתחברויות האחרונות שלו (קוד מהמייל), ממוינות יחד מהחדש לישן. */
require_admin();
$email = normalize_email((string)($_GET['email'] ?? ''));
if ($email === '') json_error('bad_input');
$pdo = get_pdo();
ensure_views_table($pdo);
$q = $pdo->prepare('SELECT pv.path, pv.created_at FROM page_views pv JOIN users u ON u.id = pv.user_id
    WHERE u.email = ? ORDER BY pv.id DESC LIMIT 50');
$q->execute([$email]);
$items = array_map(fn($r) => ['type' => 'view', 'path' => $r['path'], 'created_at' => $r['created_at']], $q->fetchAll());
ensure_logins_table($pdo);
$l = $pdo->prepare('SELECT l.created_at FROM logins l JOIN users u ON u.id = l.user_id WHERE u.email = ? ORDER BY l.id DESC LIMIT 50');
$l->execute([$email]);
foreach ($l->fetchAll() as $r) $items[] = ['type' => 'login', 'path' => null, 'created_at' => $r['created_at']];
usort($items, fn($a, $b) => strcmp($b['created_at'], $a['created_at']) ?: ($a['type'] === 'login' ? 1 : -1));
json_out(['ok' => true, 'email' => $email, 'views' => $items]);
