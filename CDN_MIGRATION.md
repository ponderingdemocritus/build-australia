# CDN Migration Guide

This branch contains the infrastructure for migrating static images to Cloudflare CDN.

## Files Added

1. **`client/src/lib/cdn.ts`** - CDN URL helper utility
2. **`client/.env.example`** - Environment variable template
3. **`scripts/upload-to-r2.js`** - Script to upload images to Cloudflare R2

## Current Image Inventory

**35 images** found in `client/public/`:
- Photos: rocket-landscape.jpg, production-plant.jpg, steel-foundry-manufacturing.jpg, etc.
- Logos: Logo-light-navbar.svg, Logo-dark-navbar.svg, wordmark.svg, etc.
- Backgrounds: contact-bg.jpg, pattern-bg.png
- Icons: favicon.ico, logo192.png, logo512.png

**29 files** reference these images across:
- Header.astro
- Footer.astro
- index.astro
- manifesto.astro
- Various component files

## Migration Steps

### 1. Set up Cloudflare R2

```bash
# Install wrangler globally
npm install -g wrangler

# Authenticate with Cloudflare
wrangler login

# Create R2 bucket
wrangler r2 bucket create build-australia-images

# Create custom domain (via Cloudflare dashboard)
# Go to R2 > Manage buckets > build-australia-images > Settings > Custom domains
# Add: cdn.build-australia.com
```

### 2. Install AWS SDK v3

```bash
cd client
npm install @aws-sdk/client-s3
```

### 3. Configure Environment Variables

Create `client/.env`:
```
PUBLIC_CDN_URL=https://cdn.build-australia.com
```

### 4. Upload Images

```bash
# Set R2 credentials
export R2_BUCKET_NAME=build-australia-images
export R2_ACCOUNT_ID=your-account-id
export R2_ACCESS_KEY_ID=your-access-key
export R2_SECRET_ACCESS_KEY=your-secret-key

# Run upload script
node scripts/upload-to-r2.js
```

### 5. Update Components

Replace static image paths with CDN helper:

```astro
<!-- Before -->
<img src="/rocket-landscape.jpg" alt="Rocket" />

<!-- After -->
---
import { cdnUrl } from '@/lib/cdn';
---
<img src={cdnUrl('/rocket-landscape.jpg')} alt="Rocket" />
```

### 6. Test Locally

```bash
cd client
npm run dev
```

Verify images load from CDN URL in browser dev tools.

### 7. Update Components in Batch

See `scripts/migrate-images.js` for automated migration script.

## Benefits

- **Faster loading**: Images served from 300+ global edge locations
- **Reduced bandwidth**: R2 has zero egress fees
- **Better caching**: Automatic browser and edge caching
- **Image optimization**: Optional Cloudflare Images integration
- **Versioning**: Easy asset versioning and cache busting

## Alternative: Cloudflare Images

For automatic image optimization (resizing, WebP/AVIF conversion):

1. Enable Cloudflare Images in dashboard
2. Use delivery URL format:
   `https://imagedelivery.net/<account>/<image-id>/<variant>`
3. Update `cdn.ts` to support image variants

## Rollback Plan

If issues occur:
1. Remove `PUBLIC_CDN_URL` from `.env`
2. Images automatically fall back to local `/public` folder
3. Revert component changes from git history

## Next Steps

1. ✅ Create R2 bucket and custom domain
2. ⏳ Upload all 35 images
3. ⏳ Run migration script to update all 29 references
4. ⏳ Test thoroughly on staging
5. ⏳ Merge to main and deploy
