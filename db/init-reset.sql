-- Applied once via mysqld --init-file (skip-grant-tables). Do not run manually as normal SQL unless you are root.
ALTER USER 'root'@'localhost' IDENTIFIED BY 'birrung';
CREATE DATABASE IF NOT EXISTS `birrung` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'birrung'@'localhost' IDENTIFIED BY 'birrung';
CREATE USER IF NOT EXISTS 'birrung'@'127.0.0.1' IDENTIFIED BY 'birrung';
GRANT ALL PRIVILEGES ON `birrung`.* TO 'birrung'@'localhost';
GRANT ALL PRIVILEGES ON `birrung`.* TO 'birrung'@'127.0.0.1';
FLUSH PRIVILEGES;