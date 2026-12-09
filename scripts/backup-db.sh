#!/usr/bin/env bash
# Nightly encrypted database backup. Runs on the server, as root.
# Settings live outside the repo in /etc/midia-backup.env (chmod 600):
#   DATABASE_URL=postgresql://...   (Supabase "Session pooler" connection string)
#   AGE_RECIPIENT=age1...           (public key; the private key never touches the server)
#   BACKUP_DIR=/var/backups/midia   (optional)
#   KEEP_DAYS=14                    (optional)
set -euo pipefail
umask 077

CONF="${BACKUP_CONF:-/etc/midia-backup.env}"
[ -f "$CONF" ] || { echo "Missing $CONF"; exit 1; }
# shellcheck disable=SC1090
. "$CONF"
: "${DATABASE_URL:?DATABASE_URL not set in $CONF}"
: "${AGE_RECIPIENT:?AGE_RECIPIENT not set in $CONF}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/midia}"
KEEP_DAYS="${KEEP_DAYS:-14}"

command -v age >/dev/null || { echo "age is not installed (apt install age)"; exit 1; }
mkdir -p "$BACKUP_DIR"

STAMP="$(date -u +%Y-%m-%dT%H%MZ)"
OUT="$BACKUP_DIR/db-$STAMP.dump.age"
TMP="$OUT.partial"
trap 'rm -f "$TMP"' ERR

# pg_dump runs in a throwaway container; the dump streams straight into age,
# so an unencrypted copy never touches the disk.
docker run --rm -e DATABASE_URL postgres:17-alpine \
  sh -c 'pg_dump --format=custom --no-owner --no-privileges "$DATABASE_URL"' \
  | age -r "$AGE_RECIPIENT" -o "$TMP"

# Refuse a suspiciously small result (empty dump, paused project, wrong URL).
SIZE="$(stat -c %s "$TMP")"
if [ "$SIZE" -lt 10240 ]; then
  rm -f "$TMP"
  echo "$(date -Is) FAIL backup too small ($SIZE bytes)"
  exit 1
fi

mv "$TMP" "$OUT"
find "$BACKUP_DIR" -name 'db-*.dump.age' -mtime +"$KEEP_DAYS" -delete
echo "$(date -Is) ok $OUT ($SIZE bytes)"
