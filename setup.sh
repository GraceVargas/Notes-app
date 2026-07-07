#!/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

if [ ! -f .env ]; then
  cat > .env <<'EOF'
DB_HOST=localhost
DB_PORT=5432
DB_USER=notes_user
DB_PASSWORD=notes_pass
DB_NAME=notes_db
EOF
fi

if docker compose version >/dev/null 2>&1; then
  COMPOSE_CMD=(docker compose)
elif docker-compose version >/dev/null 2>&1; then
  COMPOSE_CMD=(docker-compose)
else
  echo "❌ Docker Compose no está disponible. Abre Docker Desktop y vuelve a intentarlo."
  exit 1
fi

echo "🔧 Installing backend..."
cd backend
npm install
npm run build

echo "🔧 Installing frontend..."
cd ../frontend
npm install

echo "🐳 Starting database..."
"${COMPOSE_CMD[@]}" up -d db

echo "🚀 Starting backend..."
cd ../backend
npm run start:dev &
BACK_PID=$!

echo "🌐 Starting frontend..."
cd ../frontend
npm run dev &
FRONT_PID=$!

wait "$BACK_PID" "$FRONT_PID"
