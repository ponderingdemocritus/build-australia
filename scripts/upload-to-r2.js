#!/usr/bin/env node
/**
 * Upload images to Cloudflare R2 Storage
 * 
 * Prerequisites:
 * 1. Install wrangler: npm install -g wrangler
 * 2. Authenticate: wrangler login
 * 3. Create R2 bucket: wrangler r2 bucket create <bucket-name>
 * 4. Set environment variables or use wrangler secrets
 * 
 * Usage:
 *   node scripts/upload-to-r2.js [bucket-name]
 * 
 * Environment Variables:
 *   R2_BUCKET_NAME - R2 bucket name
 *   R2_ACCOUNT_ID - Cloudflare account ID
 *   R2_ACCESS_KEY_ID - R2 access key ID
 *   R2_SECRET_ACCESS_KEY - R2 secret access key
 */

import { readdirSync, statSync, createReadStream } from 'fs';
import { join, relative, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// R2 configuration from environment
const R2_BUCKET = process.env.R2_BUCKET_NAME || process.argv[2];
const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;

// Public folder path
const PUBLIC_DIR = join(__dirname, '..', 'client', 'public');

// Image extensions to upload
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.svg', '.gif', '.webp', '.ico']);

function isImageFile(filename) {
  return IMAGE_EXTENSIONS.has(extname(filename).toLowerCase());
}

function getAllImages(dir, baseDir = dir) {
  const images = [];
  
  function walk(currentDir) {
    const entries = readdirSync(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = join(currentDir, entry.name);
      
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && isImageFile(entry.name)) {
        images.push({
          path: fullPath,
          key: relative(baseDir, fullPath).replace(/\\/g, '/')
        });
      }
    }
  }
  
  walk(dir);
  return images;
}

async function uploadToR2(imagePath, key) {
  const { S3Client, PutObjectCommand } = await import('@aws-sdk/client-s3');
  const { createReadStream } = await import('fs');
  
  const s3Client = new S3Client({
    region: 'auto',
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY,
    },
  });
  
  const fileStream = createReadStream(imagePath);
  const command = new PutObjectCommand({
    Bucket: R2_BUCKET,
    Key: key,
    Body: fileStream,
    ContentType: getContentType(key),
  });
  
  await s3Client.send(command);
  console.log(`  ✅ Uploaded: ${key}`);
  return true;
}

function getContentType(filename) {
  const ext = extname(filename).toLowerCase();
  const types = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
  };
  return types[ext] || 'application/octet-stream';
}

async function main() {
  console.log('🚀 Cloudflare R2 Image Uploader\n');
  
  if (!R2_BUCKET) {
    console.error('❌ Error: R2_BUCKET_NAME not set and no bucket name provided');
    console.error('   Usage: node upload-to-r2.js <bucket-name>');
    console.error('   Or set R2_BUCKET_NAME environment variable');
    process.exit(1);
  }
  
  console.log(`📦 Bucket: ${R2_BUCKET}`);
  console.log(`📁 Source: ${PUBLIC_DIR}\n`);
  
  // Get all images
  const images = getAllImages(PUBLIC_DIR);
  
  if (images.length === 0) {
    console.log('⚠️  No images found in public folder');
    process.exit(0);
  }
  
  console.log(`🖼️  Found ${images.length} images to upload:\n`);
  
  for (const img of images) {
    console.log(`  ${img.key}`);
  }
  
  console.log('\n📋 Next Steps:');
  console.log('1. Install AWS SDK v3: npm install @aws-sdk/client-s3');
  console.log('2. Uncomment the upload code in this script');
  console.log('3. Set environment variables:');
  console.log('   - R2_BUCKET_NAME');
  console.log('   - R2_ACCOUNT_ID');
  console.log('   - R2_ACCESS_KEY_ID');
  console.log('   - R2_SECRET_ACCESS_KEY');
  console.log('4. Run: node scripts/upload-to-r2.js');
  console.log('\n🌐 After upload, configure CDN:');
  console.log('   - Create R2 custom domain in Cloudflare dashboard');
  console.log('   - Add PUBLIC_CDN_URL to client/.env');
  console.log('   - Update components to use cdnUrl() helper\n');
}

main().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
