#!/bin/bash
# Build and deploy with CDN functions

echo "🏗️  Building Astro site..."
cd client
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "📦 Compiling Pages Functions..."
cd ..
wrangler pages functions build client/functions --outdir=client/dist --compatibility-date=2024-11-19

echo "📝 Renaming worker file..."
mv client/dist/index.js client/dist/_worker.js

echo "🚀 Deploying to Cloudflare Pages..."
wrangler pages deploy client/dist --project-name=build-australia --branch=cdn-preview --commit-dirty=true

echo "✅ Done! Preview URL: https://cdn-preview.build-australia.pages.dev"
