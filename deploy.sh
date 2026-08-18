#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "==> Cài đặt & build server"
cd "$ROOT_DIR/server"
npm ci
npx prisma generate
npx prisma migrate deploy
npx tsc -p tsconfig.json --noEmit

echo "==> Cài đặt & build client"
cd "$ROOT_DIR/client"
npm ci
npm run build

echo "==> Khởi động server"
cd "$ROOT_DIR/server"
npm start
