-- Run once as a MySQL admin (e.g. root in MySQL Workbench):
--   mysql -u root -p < db/setup-local-user.sql
-- Then set in .env.local: MYSQL_USER=birrung, MYSQL_PASSWORD=birrung

CREATE DATABASE IF NOT EXISTS `birrung`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'birrung'@'localhost' IDENTIFIED BY 'birrung';
CREATE USER IF NOT EXISTS 'birrung'@'127.0.0.1' IDENTIFIED BY 'birrung';

GRANT ALL PRIVILEGES ON `birrung`.* TO 'birrung'@'localhost';
GRANT ALL PRIVILEGES ON `birrung`.* TO 'birrung'@'127.0.0.1';

FLUSH PRIVILEGES;