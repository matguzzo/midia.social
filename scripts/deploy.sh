#!/usr/bin/env bash
# Deploy on the server: ./scripts/deploy.sh [git-ref]
# Default ref is origin/main. Rolls back automatically if the new build
# fails or the app does not answer the health check.
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
REF="${1:-origin/main}"
PORT="${HEALTH_PORT:-3010}"
LOG="$APP_DIR/deploy.log"
cd "$APP_DIR"

[ -f .env ] || { echo "Missing .env in $APP_DIR"; exit 1; }
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "Local changes in $APP_DIR. Aborting."; exit 1
fi

git fetch --quiet --tags origin
PREV="$(git rev-parse HEAD)"
NEXT="$(git rev-parse "${REF}^{commit}")"

up_now() { curl -fsS -o /dev/null "http://127.0.0.1:${PORT}/"; }
if [ "$PREV" = "$NEXT" ] && up_now; then
  echo "Already live on $(git log -1 --format='%h %s')"; exit 0
fi

echo "Deploying $(git log -1 --format='%h %s' "$NEXT")"
git checkout --quiet --detach "$NEXT"

start() { docker compose up -d --build --remove-orphans; }
healthy() {
  for _ in $(seq 1 30); do
    up_now && return 0
    sleep 2
  done
  return 1
}

if start && healthy; then
  echo "$(date -Is) ok $NEXT" >> "$LOG"
  echo "Live: $(git log -1 --format='%h %s')"
else
  echo "Deploy failed. Rolling back to ${PREV:0:7}."
  git checkout --quiet --detach "$PREV"
  if start && healthy; then echo "Rolled back."; else echo "Rollback failed. Check: docker compose logs"; fi
  echo "$(date -Is) fail $NEXT rollback $PREV" >> "$LOG"
  exit 1
fi
