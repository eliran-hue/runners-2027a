<?php
declare(strict_types=1);
require __DIR__ . '/_helpers.php';

/* היסטוריית הכניסות של משתמש אחד לעמוד הניהול: 50 הכניסות האחרונות שלו לעמודים (עמוד ושעה). */
require_admin();
$email = normalize_email((string)($_GET['email'] ?? ''));
if ($email === '') json_error('bad_input');
$pdo = get_pdo();
ensure_views_table($pdo);
$q = $pdo->prepare('SELECT pv.path, pv.created_at FROM page_views pv JOIN users u ON u.id = pv.user_id
    WHERE u.email = ? ORDER BY pv.id DESC LIMIT 50');
$q->execute([$email]);
json_out(['ok' => true, 'email' => $email, 'views' => $q->fetchAll()]);
