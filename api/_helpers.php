<?php
declare(strict_types=1);

/* All dates are stored and shown in Israel time (page-view counter buckets by local day). */
date_default_timezone_set('Asia/Jerusalem');

set_exception_handler(function (Throwable $e) {
    error_log('[runners api] ' . get_class($e) . ': ' . $e->getMessage());
    json_error('server_error', 500);
});

const SESSION_DAYS = 60;
const CODE_MINUTES = 10;
const MAX_ATTEMPTS = 5;
const MAX_PROGRESS_BYTES = 65536;

function config(): array {
    static $config = null;
    if ($config !== null) return $config;
    $path = __DIR__ . '/config.php';
    if (!file_exists($path)) json_error('not_configured', 500);
    $config = require $path;
    return $config;
}

function get_pdo(): PDO {
    static $pdo = null;
    if ($pdo !== null) return $pdo;
    $c = config();
    $dsn = $c['dsn'] ?? "mysql:host={$c['db_host']};dbname={$c['db_name']};charset=utf8mb4";
    $pdo = new PDO($dsn, $c['db_user'] ?? null, $c['db_pass'] ?? null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    return $pdo;
}

function json_input(): array {
    $data = json_decode((string)file_get_contents('php://input'), true);
    return is_array($data) ? $data : [];
}

function json_out(array $data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: private, no-store, no-cache, max-age=0');
    header('Vary: Cookie');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function json_error(string $code, int $status = 400): void {
    json_out(['ok' => false, 'error' => $code], $status);
}

function require_post(): void {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_error('post_only', 405);
}

function now_sql(string $modify = 'now'): string {
    return (new DateTime($modify))->format('Y-m-d H:i:s');
}

function normalize_email(string $email): string {
    return strtolower(trim($email));
}

function client_ip(): string {
    return substr((string)($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? ''), 0, 45);
}

/** Returns the logged-in user row (id, email) or null. */
/** Adds columns introduced after the first release, so no manual SQL is needed on the server. */
function ensure_schema(): void {
    static $done = false;
    if ($done) return;
    $done = true;
    $pdo = get_pdo();
    try {
        $pdo->query('SELECT science_access FROM users LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec('ALTER TABLE users ADD COLUMN science_access INT NOT NULL DEFAULT 0');
    }
    try {
        $pdo->query('SELECT display_name FROM users LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec('ALTER TABLE users ADD COLUMN display_name VARCHAR(60) NULL');
    }
    /* Access to the branch course. Added when the whole site became login-only:
       everyone who was already registered keeps the access they had (the branch course was public). */
    try {
        $pdo->query('SELECT branch_access FROM users LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec('ALTER TABLE users ADD COLUMN branch_access INT NOT NULL DEFAULT 0');
        $pdo->exec('UPDATE users SET branch_access = 1');
    }
    /* The course chosen at registration: branch / science / both. */
    try {
        $pdo->query('SELECT requested_course FROM users LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec('ALTER TABLE users ADD COLUMN requested_course VARCHAR(10) NULL');
    }
    /* Registration details travel with the code until the email is verified. */
    try {
        $pdo->query('SELECT reg_name, reg_course FROM login_codes LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec('ALTER TABLE login_codes ADD COLUMN reg_name VARCHAR(60) NULL');
        $pdo->exec('ALTER TABLE login_codes ADD COLUMN reg_course VARCHAR(10) NULL');
    }
    ensure_views_table($pdo);
}

/** Page-view counter table (added after the first release). */
function ensure_views_table(PDO $pdo): void {
    static $done = false;
    if ($done) return;
    $done = true;
    if ($pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite') {
        $pdo->exec('CREATE TABLE IF NOT EXISTS page_views (id INTEGER PRIMARY KEY AUTOINCREMENT, path VARCHAR(100) NOT NULL, visitor CHAR(32) NOT NULL, user_id INT NULL, created_at DATETIME NOT NULL)');
        $pdo->exec('CREATE INDEX IF NOT EXISTS pv_time ON page_views (created_at)');
        $pdo->exec('CREATE INDEX IF NOT EXISTS pv_dedupe ON page_views (visitor, path, created_at)');
    } else {
        $pdo->exec('CREATE TABLE IF NOT EXISTS page_views (
            id INT AUTO_INCREMENT PRIMARY KEY,
            path VARCHAR(100) NOT NULL,
            visitor CHAR(32) NOT NULL,
            user_id INT NULL,
            created_at DATETIME NOT NULL,
            INDEX pv_time (created_at),
            INDEX pv_dedupe (visitor, path, created_at),
            INDEX pv_user (user_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
    }
}

/** Login history: one row per code login, the newest 50 kept per user (record_login()).
    Created on first use; users who logged in before it existed get their last login copied in once. */
function ensure_logins_table(PDO $pdo): void {
    static $done = false;
    if ($done) return;
    $done = true;
    try { $pdo->query('SELECT 1 FROM logins LIMIT 1'); return; } catch (PDOException $e) {}
    if ($pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite') {
        $pdo->exec('CREATE TABLE IF NOT EXISTS logins (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INT NOT NULL, created_at DATETIME NOT NULL)');
        $pdo->exec('CREATE INDEX IF NOT EXISTS lg_user ON logins (user_id)');
    } else {
        $pdo->exec('CREATE TABLE IF NOT EXISTS logins (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            created_at DATETIME NOT NULL,
            INDEX lg_user (user_id, id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
    }
    $pdo->exec('INSERT INTO logins (user_id, created_at) SELECT id, last_login_at FROM users WHERE last_login_at IS NOT NULL');
}

function record_login(PDO $pdo, int $userId, string $at): void {
    ensure_logins_table($pdo);
    $pdo->prepare('INSERT INTO logins (user_id, created_at) VALUES (?, ?)')->execute([$userId, $at]);
    $pdo->prepare('DELETE FROM logins WHERE user_id = ? AND id NOT IN (SELECT id FROM (SELECT id FROM logins WHERE user_id = ? ORDER BY id DESC LIMIT 50) t)')
        ->execute([$userId, $userId]);
}

/** Admins come from config.php ('admin_emails'); this is the fallback. */
function admin_emails(): array {
    $list = config()['admin_emails'] ?? ['eliranh84@gmail.com'];
    return array_map('normalize_email', $list);
}

function is_admin(?array $u): bool {
    return $u !== null && in_array(normalize_email((string)$u['email']), admin_emails(), true);
}

function has_science(?array $u): bool {
    return $u !== null && (is_admin($u) || (int)($u['science_access'] ?? 0) === 1);
}

function has_branch(?array $u): bool {
    return $u !== null && (is_admin($u) || (int)($u['branch_access'] ?? 0) === 1);
}

/** Courses a visitor can choose at registration. */
const COURSES = ['branch' => 'קורס ענפי', 'science' => 'קורס מדעי', 'both' => 'גם וגם (ענפי ומדעי)'];
function clean_course($c): ?string {
    $c = (string)$c;
    return isset(COURSES[$c]) ? $c : null;
}

/** Returns the logged-in user row or null. */
function current_user(): ?array {
    $token = $_COOKIE['runners_session'] ?? '';
    if (!preg_match('/^[a-f0-9]{64}$/', $token)) return null;
    ensure_schema();
    $stmt = get_pdo()->prepare('SELECT u.id, u.email, u.science_access, u.branch_access, u.requested_course, u.display_name FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires_at > ?');
    $stmt->execute([$token, now_sql()]);
    return $stmt->fetch() ?: null;
}

function require_admin(): array {
    $u = require_user();
    if (!is_admin($u)) json_error('forbidden', 403);
    return $u;
}

/** Fields every auth response carries, so the pages know what to show. */
function auth_fields(?array $u): array {
    $branch = has_branch($u); $science = has_science($u);
    return ['email' => $u['email'] ?? null, 'name' => ($u['display_name'] ?? null) ?: null,
            'branch' => $branch, 'science' => $science, 'admin' => is_admin($u),
            /* Logged in but not approved for anything yet: waiting for the admin. */
            'pending' => $u !== null && !$branch && !$science,
            'course' => $u['requested_course'] ?? null];
}

function require_user(): array {
    $u = current_user();
    if (!$u) json_error('not_authenticated', 401);
    return $u;
}

function set_session_cookie(string $token, int $days): void {
    setcookie('runners_session', $token, [
        'expires' => $days > 0 ? time() + 86400 * $days : time() - 3600,
        'path' => '/',
        'httponly' => true,
        'samesite' => 'Lax',
        'secure' => !empty($_SERVER['HTTPS']) || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https'),
    ]);
}

/** Returns the stored progress as a raw JSON string ("{}" if none). */
/* The science anatomy page was split into unit pages (sci.anat1 / sci.anat3).
   Moves completed chapters saved under the old key to the unit they belong to. Returns null if nothing changed. */
const SCI_ANAT_UNITS = ['sci.anat1' => ['cell', 'tissues', 'bone'], 'sci.anat3' => ['skeleton', 'spine', 'jointtypes', 'limbjoints', 'planes']];
function migrate_progress(string $raw): ?string {
    if (strpos($raw, '"sci.anat.') === false) return null;
    $data = json_decode($raw, true);
    if (!is_array($data) || !is_array($data['keys'] ?? null)) return null;
    $keys = $data['keys'];
    $old = json_decode((string)($keys['sci.anat.done'] ?? '{}'), true);
    if (!is_array($old)) $old = [];
    foreach (SCI_ANAT_UNITS as $k => $ids) {
        $cur = json_decode((string)($keys[$k . '.done'] ?? '{}'), true);
        if (!is_array($cur)) $cur = [];
        foreach ($ids as $id) if (!empty($old[$id])) $cur[$id] = true;
        if ($cur) $keys[$k . '.done'] = json_encode($cur, JSON_UNESCAPED_UNICODE);
    }
    unset($keys['sci.anat.done'], $keys['sci.anat.cur']);
    $data['keys'] = $keys;
    return json_encode($data, JSON_UNESCAPED_UNICODE);
}

function load_progress(int $userId): string {
    $stmt = get_pdo()->prepare('SELECT data FROM progress WHERE user_id = ?');
    $stmt->execute([$userId]);
    $row = $stmt->fetch();
    if (!$row) return '{}';
    $raw = (string)$row['data'];
    $new = migrate_progress($raw);
    if ($new !== null) {
        get_pdo()->prepare('UPDATE progress SET data = ? WHERE user_id = ?')->execute([$new, $userId]);
        return $new;
    }
    return $raw;
}

/** Echoes {"ok":true, ...$extra, "progress": <raw json>} without a decode/encode round trip. */
function json_out_with_progress(string $raw, array $extra = []): void {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: private, no-store, no-cache, max-age=0');
    header('Vary: Cookie');
    $extra = ['ok' => true] + $extra;
    $env = json_encode($extra, JSON_UNESCAPED_UNICODE);
    echo substr($env, 0, -1) . ',"progress":' . $raw . '}';
    exit;
}

/** Cleans a display name: single spaces, no control characters, at most 40 characters. Empty means none. */
function clean_name(string $s): ?string {
    $s = preg_replace('/[\x00-\x1F\x7F<>]+/u', '', $s) ?? '';
    $s = trim(preg_replace('/\s+/u', ' ', $s) ?? '');
    if ($s === '') return null;
    return mb_substr($s, 0, 40);
}

/** Plain-text mail from the site address. */
function send_site_mail(string $to, string $subject, string $body, ?string $replyTo = null): bool {
    $c = config();
    $from = $c['mail_from'] ?? 'noreply@runners2027.fyi';
    $fromName = $c['mail_from_name'] ?? 'מדריכי ריצות ארוכות 2027א';
    /* Reply-To אחר (למשל מייל של לומד ששלח משוב) רק אם זו כתובת תקינה, כדי שלא יוזרקו כותרות. */
    if ($replyTo === null || !filter_var($replyTo, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $replyTo)) $replyTo = $from;
    $headers = [
        'From' => '=?UTF-8?B?' . base64_encode($fromName) . '?= <' . $from . '>',
        'Reply-To' => $replyTo,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => '8bit',
    ];
    return mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $from);
}

/** Tells the admins that a user they approved in advance logged in for the first time. Never blocks the login. */
function notify_new_user(string $email, bool $branch, bool $science): void {
    $admins = admin_emails();
    if (in_array($email, $admins, true)) return;
    $c = config();
    $site = $c['site_url'] ?? 'https://runners2027.fyi';
    $subject = 'משתמש שאישרת מראש התחבר: ' . $email;
    $body = "שלום,\n\n"
          . "משתמש שאישרת מראש התחבר לאתר של קורס מדריכי ריצות ארוכות 2027א בפעם הראשונה:\n\n"
          . "    $email\n\n"
          . "זמן: " . (new DateTime())->format('d.m.Y H:i') . "\n"
          . "קורס ענפי: " . ($branch ? 'מאושר' : 'אין גישה') . "\n"
          . "קורס מדעי: " . ($science ? 'מאושר' : 'אין גישה') . "\n\n"
          . "לכל המשתמשים וההרשאות:\n"
          . rtrim($site, '/') . "/admin/\n";
    foreach ($admins as $a) {
        try { send_site_mail($a, $subject, $body); } catch (Throwable $e) { error_log('[runners api] notify: ' . $e->getMessage()); }
    }
}

/** Tells the admins that someone registered and is waiting for approval. Never blocks the registration. */
function notify_registration(string $email, string $name, string $course): void {
    $c = config();
    $site = $c['site_url'] ?? 'https://runners2027.fyi';
    $subject = 'בקשת הרשמה חדשה: ' . $name;
    $body = "שלום,\n\n"
          . "נרשם/ה משתמש/ת חדש/ה לאתר של קורס מדריכי ריצות ארוכות 2027א, והבקשה ממתינה לאישור שלך:\n\n"
          . "    שם מלא: $name\n"
          . "    מייל: $email (אומת בקוד)\n"
          . "    קורס: " . (COURSES[$course] ?? $course) . "\n\n"
          . "זמן: " . (new DateTime())->format('d.m.Y H:i') . "\n\n"
          . "עד שתאשר/י, המשתמש/ת רואה רק הודעה שהבקשה ממתינה לאישור.\n"
          . "כדי לאשר גישה לקורס הענפי ו/או לקורס המדעי, נכנסים לעמוד הניהול:\n"
          . rtrim($site, '/') . "/admin/\n";
    foreach (admin_emails() as $a) {
        try { send_site_mail($a, $subject, $body); } catch (Throwable $e) { error_log('[runners api] notify: ' . $e->getMessage()); }
    }
}

/** Tells a user that the admin opened the site for them. */
function notify_approved(string $email, ?string $name, bool $branch, bool $science): void {
    $c = config();
    $site = $c['site_url'] ?? 'https://runners2027.fyi';
    $what = $branch && $science ? 'לקורס הענפי ולקורס המדעי' : ($science ? 'לקורס המדעי' : 'לקורס הענפי');
    $body = "שלום" . ($name ? " $name" : '') . ",\n\n"
          . "הגישה שלך לאתר של קורס מדריכי ריצות ארוכות 2027א אושרה $what.\n\n"
          . "נכנסים כאן, עם כתובת המייל הזו וקוד שנשלח למייל:\n"
          . rtrim($site, '/') . "/\n\n"
          . "בהצלחה בלימודים!\n";
    try { send_site_mail($email, 'הגישה שלך לאתר אושרה', $body); } catch (Throwable $e) { error_log('[runners api] approved: ' . $e->getMessage()); }
}

function send_code_email(string $to, string $code): bool {
    $c = config();
    $from = $c['mail_from'] ?? 'noreply@runners2027.fyi';
    $fromName = $c['mail_from_name'] ?? 'מדריכי ריצות ארוכות 2027א';
    /* השורה באנגלית ("verification code") עוזרת לאייפון לזהות את הקוד במייל ולהציע אותו מעל המקלדת
       (בשדה הקוד יש autocomplete="one-time-code"). */
    $subject = 'קוד הכניסה שלך: ' . $code . ' (verification code)';
    $body = "Your runners2027.fyi verification code is: $code\n\n"
          . "שלום,\n\n"
          . "קוד הכניסה שלך לאתר של קורס מדריכי ריצות ארוכות 2027א הוא:\n\n"
          . "    $code\n\n"
          . "הקוד בתוקף ל-" . CODE_MINUTES . " דקות.\n"
          . "אם לא ביקשת את הקוד, אפשר להתעלם מהמייל הזה.\n";
    $headers = [
        'From' => '=?UTF-8?B?' . base64_encode($fromName) . '?= <' . $from . '>',
        'Reply-To' => $from,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => '8bit',
    ];
    return mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $from);
}

/* הגדרות כלליות של האתר (מפתח → JSON). כרגע: notyet = הפרקים שעוד לא נלמדו בכיתה, לפי כתובת העמוד. */
function setting_get(string $key, $default = null) {
    $pdo = get_pdo();
    $pdo->exec('CREATE TABLE IF NOT EXISTS site_settings (k VARCHAR(50) PRIMARY KEY, v TEXT NOT NULL)');
    $q = $pdo->prepare('SELECT v FROM site_settings WHERE k = ?');
    $q->execute([$key]);
    $v = $q->fetchColumn();
    if ($v === false) return $default;
    $d = json_decode((string)$v, true);
    return $d === null ? $default : $d;
}
function setting_set(string $key, $value): void {
    $pdo = get_pdo();
    $pdo->exec('CREATE TABLE IF NOT EXISTS site_settings (k VARCHAR(50) PRIMARY KEY, v TEXT NOT NULL)');
    $pdo->prepare('DELETE FROM site_settings WHERE k = ?')->execute([$key]);
    $pdo->prepare('INSERT INTO site_settings (k, v) VALUES (?, ?)')->execute([$key, json_encode($value, JSON_UNESCAPED_UNICODE)]);
}

/* ---------- משוב והודעות (feedback.php, inbox.php, admin_feedback.php) ----------
   feedback = שיחה: ההודעה הראשונה של הלומד (body), עמוד, סוג, admin_unread (יש הודעה של הלומד שהמנהל עוד לא פתח).
   feedback_msgs = כל ההודעות שאחריה: from_admin=1 תשובה של המנהל (seen_at = מתי הלומד ראה אותה), from_admin=0 תגובה של הלומד. */
function ensure_feedback_tables(PDO $pdo): void {
    static $done = false;
    if ($done) return;
    $done = true;
    if ($pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite') {
        $pdo->exec('CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INT NOT NULL, kind VARCHAR(10) NOT NULL, page VARCHAR(120) NULL, page_title VARCHAR(250) NULL, body TEXT NOT NULL, ip VARCHAR(45) NULL, created_at DATETIME NOT NULL)');
        $pdo->exec('CREATE TABLE IF NOT EXISTS feedback_msgs (id INTEGER PRIMARY KEY AUTOINCREMENT, feedback_id INT NOT NULL, from_admin INT NOT NULL DEFAULT 0, body TEXT NOT NULL, created_at DATETIME NOT NULL, seen_at DATETIME NULL)');
        $pdo->exec('CREATE INDEX IF NOT EXISTS fm_thread ON feedback_msgs (feedback_id)');
    } else {
        $pdo->exec('CREATE TABLE IF NOT EXISTS feedback (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            kind VARCHAR(10) NOT NULL,
            page VARCHAR(120) NULL,
            page_title VARCHAR(250) NULL,
            body TEXT NOT NULL,
            ip VARCHAR(45) NULL,
            created_at DATETIME NOT NULL,
            INDEX fb_user (user_id, created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
        $pdo->exec('CREATE TABLE IF NOT EXISTS feedback_msgs (
            id INT AUTO_INCREMENT PRIMARY KEY,
            feedback_id INT NOT NULL,
            from_admin INT NOT NULL DEFAULT 0,
            body TEXT NOT NULL,
            created_at DATETIME NOT NULL,
            seen_at DATETIME NULL,
            INDEX fm_thread (feedback_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
    }
    try { $pdo->query('SELECT updated_at, admin_unread FROM feedback LIMIT 1'); }
    catch (PDOException $e) {
        $pdo->exec('ALTER TABLE feedback ADD COLUMN updated_at DATETIME NULL');
        $pdo->exec('ALTER TABLE feedback ADD COLUMN admin_unread INT NOT NULL DEFAULT 1');
        $pdo->exec('UPDATE feedback SET updated_at = created_at');
    }
    /* done_at: המנהל סימן את השיחה כנקראה בלי לענות (לא "ממתין לתשובה"). תגובה חדשה של הלומד מבטלת את הסימון. */
    try { $pdo->query('SELECT done_at FROM feedback LIMIT 1'); }
    catch (PDOException $e) { $pdo->exec('ALTER TABLE feedback ADD COLUMN done_at DATETIME NULL'); }
}

/** Cleans a message: no control characters except new lines, at most $max characters. Returns null if too short / too long. */
function clean_message($s, int $max = 2000): ?string {
    $s = trim(str_replace("\r\n", "\n", (string)$s));
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    if (mb_strlen($s) < 2 || mb_strlen($s) > $max) return null;
    return $s;
}

/* הודעות שהמנהל שולח לכמה משתמשים (api/admin_broadcast.php): כל נמען מקבל שיחה משלו (feedback, kind admin, bcast_id),
   וההודעה עצמה היא הודעה של המנהל ב-feedback_msgs. הטבלה broadcasts שומרת את ההודעה כפי שנשלחה, לרשימת "הודעות שנשלחו". */
function ensure_broadcast_tables(PDO $pdo): void {
    static $done = false;
    if ($done) return;
    $done = true;
    ensure_feedback_tables($pdo);
    if ($pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite') {
        $pdo->exec('CREATE TABLE IF NOT EXISTS broadcasts (id INTEGER PRIMARY KEY AUTOINCREMENT, subject VARCHAR(150) NOT NULL, body TEXT NOT NULL, aud VARCHAR(250) NULL, emailed INT NOT NULL DEFAULT 0, n INT NOT NULL DEFAULT 0, created_at DATETIME NOT NULL)');
    } else {
        $pdo->exec('CREATE TABLE IF NOT EXISTS broadcasts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            subject VARCHAR(150) NOT NULL,
            body TEXT NOT NULL,
            aud VARCHAR(250) NULL,
            emailed INT NOT NULL DEFAULT 0,
            n INT NOT NULL DEFAULT 0,
            created_at DATETIME NOT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
    }
    try { $pdo->query('SELECT bcast_id FROM feedback LIMIT 1'); }
    catch (PDOException $e) { $pdo->exec('ALTER TABLE feedback ADD COLUMN bcast_id INT NULL'); }
}

/** Threads with all their messages. $userId null = all users (admin). */
function feedback_threads(PDO $pdo, ?int $userId): array {
    ensure_feedback_tables($pdo);
    $sql = 'SELECT f.id, f.user_id, f.kind, f.page, f.page_title, f.body, f.created_at, f.updated_at, f.admin_unread, f.done_at, u.email, u.display_name, u.branch_access, u.science_access
            FROM feedback f LEFT JOIN users u ON u.id = f.user_id' . ($userId !== null ? ' WHERE f.user_id = ?' : '') . ' ORDER BY COALESCE(f.updated_at, f.created_at) DESC, f.id DESC LIMIT 500';
    $q = $pdo->prepare($sql);
    $q->execute($userId !== null ? [$userId] : []);
    $threads = [];
    foreach ($q->fetchAll() as $r) {
        $threads[(int)$r['id']] = [
            'id' => (int)$r['id'], 'kind' => $r['kind'], 'page' => $r['page'], 'title' => $r['page_title'],
            'at' => $r['created_at'], 'upd' => $r['updated_at'] ?: $r['created_at'], 'unread' => (int)$r['admin_unread'], 'done' => $r['done_at'] ?? null,
            'email' => $r['email'], 'name' => $r['display_name'],
            'acc' => ['branch' => (int)($r['branch_access'] ?? 0) === 1, 'science' => (int)($r['science_access'] ?? 0) === 1],
            /* שיחת "ברוכים הבאים": ההודעה הראשונה היא של אלירן, וכבר נראתה (המשתמש סגר את החלון).
               שיחה ששלח המנהל (kind admin, "שליחת הודעה" בניהול): ההודעה שלו שמורה ב-feedback_msgs (כדי שיהיה לה seen_at), וה-body ריק. */
            'msgs' => $r['kind'] === 'admin' ? [] : [$r['kind'] === 'welcome'
                ? ['id' => 0, 'a' => 1, 't' => $r['body'], 'at' => $r['created_at'], 'seen' => $r['created_at']]
                : ['id' => 0, 'a' => 0, 't' => $r['body'], 'at' => $r['created_at'], 'seen' => null]],
        ];
    }
    if ($threads) {
        $ids = array_keys($threads);
        $m = $pdo->prepare('SELECT id, feedback_id, from_admin, body, created_at, seen_at FROM feedback_msgs WHERE feedback_id IN (' . implode(',', array_fill(0, count($ids), '?')) . ') ORDER BY id');
        $m->execute($ids);
        foreach ($m->fetchAll() as $r) {
            $threads[(int)$r['feedback_id']]['msgs'][] = ['id' => (int)$r['id'], 'a' => (int)$r['from_admin'], 't' => $r['body'], 'at' => $r['created_at'], 'seen' => $r['seen_at']];
        }
    }
    return array_values($threads);
}

/** Mail to the admins about a new feedback or a learner's follow-up. Reply-To = the learner. Never throws. */
function notify_feedback(array $u, string $kind, string $pageTitle, string $page, string $text, bool $followUp): bool {
    $c = config();
    $site = rtrim($c['site_url'] ?? 'https://runners2027.fyi', '/');
    $email = (string)$u['email'];
    $who = ($u['display_name'] ?? '') ?: $email;
    $kindTxt = $kind === 'page' ? 'העמוד הנוכחי' : ($kind === 'access' ? 'בקשת גישה' : ($kind === 'msg' ? 'הודעה אישית' : ($kind === 'welcome' ? 'תגובה להודעת ברוכים הבאים' : ($kind === 'admin' ? 'תגובה להודעה ששלחת' . ($pageTitle !== '' ? ' ("' . $pageTitle . '")' : '') : 'משוב כללי'))));
    $subject = ($followUp ? 'תגובה חדשה: ' : ($kind === 'msg' ? 'הודעה חדשה מהאתר: ' : 'משוב חדש מהאתר: ')) . $who . ' · ' . $kindTxt;
    $body = "שלום,\n\n"
          . ($followUp ? "$who הגיב/ה לתשובה שלך באתר של קורס מדריכי ריצות ארוכות 2027א:\n\n"
                       : ($kind === 'msg' ? "התקבלה הודעה אישית חדשה באתר של קורס מדריכי ריצות ארוכות 2027א:\n\n" : "התקבל משוב חדש באתר של קורס מדריכי ריצות ארוכות 2027א:\n\n"))
          . "    שם: " . (($u['display_name'] ?? '') ?: '(לא הוזן שם)') . "\n"
          . "    מייל: $email\n"
          . "    סוג: $kindTxt\n"
          . ($pageTitle !== '' ? "    עמוד: $pageTitle\n" : '')
          . ($page !== '' ? "    כתובת: $site$page\n" : '')
          . "    זמן: " . (new DateTime())->format('d.m.Y H:i') . "\n\n"
          . ($followUp ? "התגובה:\n" : ($kind === 'msg' ? "ההודעה:\n" : "המשוב:\n"))
          . "----------------------------------------\n"
          . $text . "\n"
          . "----------------------------------------\n\n"
          . "לענות באתר (התשובה תקפוץ ללומד/ה בכניסה הבאה):\n$site/admin/#feedback\n\n"
          . "או להשיב למייל הזה, והתשובה תגיע ישירות אל $email.\n";
    $sent = false;
    foreach (admin_emails() as $a) {
        try { $sent = send_site_mail($a, $subject, $body, $email) || $sent; }
        catch (Throwable $e) { error_log('[runners api] feedback: ' . $e->getMessage()); }
    }
    if (!$sent) error_log('[runners api] feedback mail failed (saved in the database)');
    return $sent;
}

/** At most 5 learner messages (new feedback + follow-ups) in 10 minutes and 30 a day. Admins have no limit. */
function feedback_rate_ok(PDO $pdo, array $u): bool {
    if (is_admin($u)) return true;
    ensure_feedback_tables($pdo);
    foreach ([['-10 minutes', 5], ['-1 day', 30]] as [$since, $max]) {
        $q = $pdo->prepare('SELECT (SELECT COUNT(*) FROM feedback WHERE user_id = ? AND created_at > ?)
                                 + (SELECT COUNT(*) FROM feedback_msgs m JOIN feedback f ON f.id = m.feedback_id WHERE f.user_id = ? AND m.from_admin = 0 AND m.created_at > ?)');
        $t = now_sql($since);
        $q->execute([(int)$u['id'], $t, (int)$u['id'], $t]);
        if ((int)$q->fetchColumn() >= $max) return false;
    }
    return true;
}

/* הודעת "ברוכים הבאים" (inbox.js): users.welcomed_at = מתי המשתמש ראה אותה.
   כל משתמש מאושר (גישה לקורס אחד לפחות) שעוד לא ראה אותה מקבל אותה, גם אם השתמש באתר קודם (לבקשת אלירן, 15/12/2026).
   הגרסה הראשונה (15/12/2026) סימנה משתמשים קיימים כמי שכבר ראו, כולם באותו מועד (המוקדם ביותר בעמודה).
   התיקון החד-פעמי (welcome_reset ב-site_settings) מוחק את הסימון הזה, ומשאיר את מי שבאמת ראה את ההודעה. */
function ensure_welcome_column(PDO $pdo): void {
    static $done = false;
    if ($done) return;
    $done = true;
    $fresh = false;
    try { $pdo->query('SELECT welcomed_at FROM users LIMIT 1'); }
    catch (PDOException $e) { $pdo->exec('ALTER TABLE users ADD COLUMN welcomed_at DATETIME NULL'); $fresh = true; }
    if (setting_get('welcome_reset')) return;
    if (!$fresh) {
        $min = $pdo->query('SELECT MIN(welcomed_at) FROM users')->fetchColumn();
        if ($min) $pdo->prepare('UPDATE users SET welcomed_at = NULL WHERE welcomed_at = ?')->execute([$min]);
    }
    setting_set('welcome_reset', 1);
}

/* הודעת "ברוכים הבאים" נשמרת גם בהיסטוריית ההודעות של המשתמש: שיחה מסוג welcome, שההודעה בה היא של אלירן.
   נוצרת כשהמשתמש סוגר את החלון, או (למי שראה אותה לפני 15/12/2026 13:10) בטעינה הבאה של המעטפה, במועד שבו ראה אותה.
   בעמוד הניהול היא מופיעה רק אם המשתמש הגיב עליה. */
function welcome_text(?string $name): string {
    return 'שלום' . ($name ? ' ' . $name : '') . " 👋\n\n"
         . "איזה כיף שהצטרפת לאתר, שיהיה לך ים בהצלחה.\n"
         . "ואם יש לך פידבקים, חידודים, שאלות - אפשר לשלוח מכל עמוד באתר (ממש למטה 👇👇)";
}
function ensure_welcome_thread(PDO $pdo, int $uid, ?string $name, string $at): void {
    ensure_feedback_tables($pdo);
    $q = $pdo->prepare("SELECT 1 FROM feedback WHERE user_id = ? AND kind = 'welcome' LIMIT 1");
    $q->execute([$uid]);
    if ($q->fetchColumn()) return;
    $pdo->prepare("INSERT INTO feedback (user_id, kind, page, page_title, body, ip, created_at, updated_at, admin_unread) VALUES (?, 'welcome', NULL, 'ברוכים הבאים', ?, NULL, ?, ?, 0)")
        ->execute([$uid, welcome_text($name), $at, $at]);
}
