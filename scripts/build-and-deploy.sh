#!/bin/bash
# Build and deploy with CDN functions
set -euo pipefail

cd "$(dirname "$0")/.."

echo "🏗️  Building Astro site..."
cd client
npm run build

echo "🗄️  Configuring D1 binding..."
npm run d1:configure

echo "🗄️  Applying D1 migrations..."
npx wrangler d1 migrations apply build-australia --remote

echo "🚀 Deploying to Cloudflare Pages..."
npx wrangler pages deploy dist --project-name=build-australia --branch=cdn-preview --commit-dirty=true

echo "✅ Done! Preview URL: https://cdn-preview.build-australia.pages.dev"
