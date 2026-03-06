#!/usr/bin/env node
/**
 * Automated image migration script
 * Updates all image references in Astro files to use the CDN helper
 * 
 * Usage: node scripts/migrate-images.js
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const SRC_DIR = join(__dirname, '..', 'client', 'src');
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.svg', '.gif', '.webp', '.ico'];

function getAstroFiles(dir, files = []) {
  const entries = readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      getAstroFiles(fullPath, files);
    } else if (entry.isFile() && extname(entry.name) === '.astro') {
      files.push(fullPath);
    }
  }
  
  return files;
}

function hasImageReferences(content) {
  // Match src="/something.jpg" or src='/something.png' patterns
  const pattern = /src=["']\/[^"']+\.(jpg|jpeg|png|svg|gif|webp|ico)["']/gi;
  return pattern.test(content);
}

function migrateFile(filePath) {
  let content = readFileSync(filePath, 'utf-8');
  let modified = false;
  
  // Check if file already has cdnUrl import
  const hasCdnImport = content.includes("import { cdnUrl }") || 
                       content.includes("from '@/lib/cdn'");
  
  // Pattern to match image src attributes
  const srcPattern = /src=["'](\/[^"']+\.(?:jpg|jpeg|png|svg|gif|webp|ico))["']/gi;
  
  // Replace image paths with cdnUrl calls
  const newContent = content.replace(srcPattern, (match, imagePath) => {
    modified = true;
    // Check if already wrapped in cdnUrl
    if (content.substring(content.indexOf(match) - 20, content.indexOf(match)).includes('cdnUrl')) {
      return match;
    }
    // Replace with cdnUrl helper
    return `src={cdnUrl('${imagePath}')}`;
  });
  
  if (modified && !hasCdnImport) {
    // Add import statement at the top of the file
    const frontmatterEnd = newContent.indexOf('---', 3);
    if (frontmatterEnd > 0) {
      const importStatement = "\nimport { cdnUrl } from '@/lib/cdn';\n";
      const beforeFrontmatter = newContent.substring(0, frontmatterEnd + 3);
      const afterFrontmatter = newContent.substring(frontmatterEnd + 3);
      
      return beforeFrontmatter + importStatement + afterFrontmatter;
    }
  }
  
  return modified ? newContent : null;
}

function main() {
  console.log('🔄 Image Migration Tool\n');
  
  const astroFiles = getAstroFiles(SRC_DIR);
  console.log(`📄 Found ${astroFiles.length} Astro files\n`);
  
  let migratedCount = 0;
  let skippedCount = 0;
  
  for (const file of astroFiles) {
    const content = readFileSync(file, 'utf-8');
    
    if (!hasImageReferences(content)) {
      skippedCount++;
      continue;
    }
    
    const newContent = migrateFile(file);
    
    if (newContent) {
      // Perform actual migration
      writeFileSync(file, newContent, 'utf-8');
      console.log(`✅ Migrated: ${file.replace(SRC_DIR, 'src')}`);
      migratedCount++;
    } else {
      skippedCount++;
    }
  }
  
  console.log(`\n📊 Summary:`);
  console.log(`   Migrated: ${migratedCount} files`);
  console.log(`   Skipped: ${skippedCount} files`);
  console.log(`\n✅ Migration complete! All files updated to use CDN helper.`);
}

main();
