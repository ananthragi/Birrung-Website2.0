import mysql from "mysql2/promise";

type GlobalPool = { pool: mysql.Pool | null };

const globalForDb = globalThis as typeof globalThis & { __birrungMysql?: GlobalPool };

function store(): GlobalPool {
  if (!globalForDb.__birrungMysql) {
    globalForDb.__birrungMysql = { pool: null };
  }
  return globalForDb.__birrungMysql;
}

export function isDatabaseConfigured() {
  return Boolean(process.env.MYSQL_HOST ?? process.env.MYSQL_DATABASE);
}

export function getPool() {
  if (!isDatabaseConfigured()) {
    throw new Error("MySQL is not configured. Set MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE.");
  }
  const g = store();
  if (!g.pool) {
    // Shared hosting often caps ~25–50 connections. Keep the pool tiny and
    // release idle sockets quickly so local HMR / serverless don't pile up.
    g.pool = mysql.createPool({
      host: process.env.MYSQL_HOST ?? "127.0.0.1",
      port: Number(process.env.MYSQL_PORT ?? "3306"),
      user: process.env.MYSQL_USER ?? "root",
      password: process.env.MYSQL_PASSWORD ?? "",
      database: process.env.MYSQL_DATABASE ?? "birrung",
      waitForConnections: true,
      connectionLimit: 1,
      maxIdle: 0,
      idleTimeout: 1_000,
      queueLimit: 25,
      enableKeepAlive: false,
    });
  }
  return g.pool;
}

type SqlValue = string | number | boolean | Date | null | Buffer;

export async function query<T>(sql: string, params: SqlValue[] = []) {
  const connection = await getPool().getConnection();
  try {
    const [rows] = await connection.execute(sql, params);
    return rows as T;
  } finally {
    connection.release();
  }
}

/** Drop the cached pool (e.g. after a connection storm). Next query recreates it. */
export async function resetPool() {
  const g = store();
  if (!g.pool) return;
  const current = g.pool;
  g.pool = null;
  await current.end();
}
