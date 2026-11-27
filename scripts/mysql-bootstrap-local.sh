#!/usr/bin/env bash
# Dev-only: create birrung DB user when you cannot sign in as root (Homebrew MySQL).
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SQL="$ROOT_DIR/db/setup-local-user.sql"

MYSQL_PREFIX="${MYSQL_PREFIX:-/opt/homebrew/opt/mysql}"
SAFE="$MYSQL_PREFIX/bin/mysqld_safe"
MYSQL="$MYSQL_PREFIX/bin/mysql"

if [[ ! -x "$SAFE" ]]; then
  echo "Homebrew MySQL not found at $MYSQL_PREFIX. Install mysql or set MYSQL_PREFIX."
  exit 1
fi

echo "Stopping MySQL (brew services)…"
brew services stop mysql >/dev/null 2>&1 || true
sleep 2

if pgrep -x mysqld >/dev/null; then
  echo "mysqld still running; stop it manually, then re-run."
  exit 1
fi

echo "Starting mysqld with --skip-grant-tables (local only)…"
"$SAFE" --skip-grant-tables --skip-networking &
SAFE_PID=$!
trap 'kill "$SAFE_PID" 2>/dev/null || true; brew services start mysql >/dev/null 2>&1 || true' EXIT

for _ in $(seq 1 30); do
  if "$MYSQL" -u root -e "SELECT 1" &>/dev/null; then
    break
  fi
  sleep 1
done

"$MYSQL" -u root <<'EOSQL'
FLUSH PRIVILEGES;
EOSQL

"$MYSQL" -u root < "$SQL"
echo "Created birrung DB + user."

kill "$SAFE_PID" 2>/dev/null || true
wait "$SAFE_PID" 2>/dev/null || true
trap - EXIT

echo "Starting MySQL normally…"
brew services start mysql
sleep 3

echo "Done. Run: yarn db:migrate && yarn db:seed"