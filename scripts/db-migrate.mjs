import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import { loadEnvLocal } from "./load-env-local.mjs";

loadEnvLocal();

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const schemaPath = path.join(root, "db", "schema.sql");

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.MYSQL_HOST ?? "127.0.0.1",
    port: Number(process.env.MYSQL_PORT ?? "3306"),
    user: process.env.MYSQL_USER ?? "root",
    password: process.env.MYSQL_PASSWORD ?? "",
    multipleStatements: true,
  });

  const database = process.env.MYSQL_DATABASE ?? "birrung";
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await connection.changeUser({ database });

  const sql = fs.readFileSync(schemaPath, "utf8");
  await connection.query(sql);
  await connection.end();
  console.log(`Migrated database "${database}".`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});