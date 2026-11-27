/**
 * One-time: create birrung DB + app user using an admin MySQL account.
 *
 *   MYSQL_ROOT_PASSWORD='your-root-password' yarn db:setup-mysql
 *
 * Or: mysql -u root -p < db/setup-local-user.sql
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import { loadEnvLocal } from "./load-env-local.mjs";

loadEnvLocal();

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sqlPath = path.join(root, "db", "setup-local-user.sql");

async function main() {
  const adminUser = process.env.MYSQL_ADMIN_USER ?? "root";
  const adminPassword =
    process.env.MYSQL_ROOT_PASSWORD ?? process.env.MYSQL_ADMIN_PASSWORD ?? "";

  if (!adminPassword && adminUser === "root") {
    console.error(
      "Set MYSQL_ROOT_PASSWORD (your real MySQL root password), then run:\n" +
        "  MYSQL_ROOT_PASSWORD='…' yarn db:setup-mysql\n\n" +
        "Or run db/setup-local-user.sql in MySQL Workbench while signed in as root.",
    );
    process.exit(1);
  }

  const connection = await mysql.createConnection({
    host: process.env.MYSQL_HOST ?? "127.0.0.1",
    port: Number(process.env.MYSQL_PORT ?? "3306"),
    user: adminUser,
    password: adminPassword,
    multipleStatements: true,
  });

  const sql = fs.readFileSync(sqlPath, "utf8");
  await connection.query(sql);
  await connection.end();

  console.log('Created database "birrung" and user birrung@localhost (password: birrung).');
  console.log("In .env.local set:");
  console.log("  MYSQL_USER=birrung");
  console.log("  MYSQL_PASSWORD=birrung");
  console.log("Then: yarn db:migrate && yarn db:seed");
}

main().catch((error) => {
  if (error?.code === "ER_ACCESS_DENIED_ERROR") {
    console.error(
      "Access denied — wrong MYSQL_ROOT_PASSWORD or admin user.\n" +
        "Fix the password and retry, or run db/setup-local-user.sql in MySQL Workbench.",
    );
  } else {
    console.error(error);
  }
  process.exit(1);
});