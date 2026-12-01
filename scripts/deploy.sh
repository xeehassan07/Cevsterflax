#!/usr/bin/env bash
set -euo pipefail

# Manual local deploy to Vercel (production).
#
# One-time setup:
#   1. Install the Vercel CLI and log in:  npx vercel login
#   2. Link the project:                   npx vercel link
#      (this creates .vercel/project.json with orgId + projectId)
#
# After that, just run:  ./scripts/deploy.sh

if ! command -v vercel >/dev/null 2>&1; then
  echo "Vercel CLI not found, installing..."
  npm install --global vercel@latest
fi

echo "Deploying to Vercel (production)..."
vercel deploy --prod --yes
