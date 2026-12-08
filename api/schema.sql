-- האתר למדריכי ריצות ארוכות 2027א: טבלאות לשמירת התקדמות
-- מריצים פעם אחת ב-phpMyAdmin (Launch Database Manager ב-Cloudways).

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(190) NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login_at DATETIME NULL,
    science_access INT NOT NULL DEFAULT 0,
    branch_access INT NOT NULL DEFAULT 0,
    requested_course VARCHAR(10) NULL,
    display_name VARCHAR(60) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS login_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(190) NOT NULL,
    code_hash VARCHAR(255) NOT NULL,
    ip VARCHAR(45) NOT NULL,
    attempts INT NOT NULL DEFAULT 0,
    reg_name VARCHAR(60) NULL,
    reg_course VARCHAR(10) NULL,
    expires_at DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX (email), INDEX (ip, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sessions (
    token CHAR(64) PRIMARY KEY,
    user_id INT NOT NULL,
    expires_at DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS progress (
    user_id INT PRIMARY KEY,
    data JSON NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Login history (also created automatically by ensure_logins_table()): the newest 50 code logins per user.
CREATE TABLE IF NOT EXISTS logins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    created_at DATETIME NOT NULL,
    INDEX lg_user (user_id, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Page-view counter (also created automatically by ensure_views_table()).
-- No IP or browser details are stored: visitor is a random id kept in the visitor's browser.
CREATE TABLE IF NOT EXISTS page_views (
    id INT AUTO_INCREMENT PRIMARY KEY,
    path VARCHAR(100) NOT NULL,
    visitor CHAR(32) NOT NULL,
    user_id INT NULL,
    created_at DATETIME NOT NULL,
    INDEX pv_time (created_at),
    INDEX pv_dedupe (visitor, path, created_at),
    INDEX pv_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
