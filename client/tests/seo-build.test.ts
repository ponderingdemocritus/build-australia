import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import { beforeAll, describe, expect, test } from 'vitest';

const PROJECT_ROOT = process.cwd();
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');

let buildOutput = '';

const readHtml = (relativePath: string) => {
  const fullPath = path.join(DIST_DIR, relativePath);
  if (!existsSync(fullPath)) {
    throw new Error(`Expected built file does not exist: ${relativePath}`);
  }
  return readFileSync(fullPath, 'utf8');
};

const findHtmlFiles = (dir: string): string[] => {
  const files = readdirSync(dir, { withFileTypes: true });
  return files.flatMap((file) => {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      return findHtmlFiles(fullPath);
    }
    if (file.name.endsWith('.html')) {
      return [fullPath];
    }
    return [];
  });
};

beforeAll(() => {
  if (existsSync(DIST_DIR)) {
    rmSync(DIST_DIR, { recursive: true, force: true });
  }

  buildOutput = execSync('npm run build', {
    cwd: PROJECT_ROOT,
    encoding: 'utf8',
    stdio: 'pipe',
  });
});

describe('SEO + GEO build contract', () => {
  test('every key route emits title, description, canonical, OG and Twitter tags', () => {
    const routes = [
      'index.html',
      'projects/index.html',
      'projects/what-can-australia-build/index.html',
      'projects/what-can-australia-build/product/steel/index.html',
      'essays/we-can-build-more/index.html',
      'store/index.html',
      'store/product/build-australia-tee/index.html',
    ];

    const descriptions = new Map<string, string>();

    for (const route of routes) {
      const $ = load(readHtml(route));
      const title = $('head > title').text().trim();
      const description = $('meta[name="description"]').attr('content')?.trim() ?? '';
      const canonical = $('link[rel="canonical"]').attr('href') ?? '';
      const ogTitle = $('meta[property="og:title"]').attr('content') ?? '';
      const ogDescription = $('meta[property="og:description"]').attr('content') ?? '';
      const ogUrl = $('meta[property="og:url"]').attr('content') ?? '';
      const twitterCard = $('meta[name="twitter:card"]').attr('content') ?? '';

      expect(title.length, `${route} is missing <title>`).toBeGreaterThan(0);
      expect(description.length, `${route} is missing meta description`).toBeGreaterThan(0);
      expect(canonical, `${route} is missing canonical`).toMatch(/^https?:\/\//);
      expect(ogTitle, `${route} is missing og:title`).toBeTruthy();
      expect(ogDescription, `${route} is missing og:description`).toBeTruthy();
      expect(ogUrl, `${route} is missing og:url`).toMatch(/^https?:\/\//);
      expect(twitterCard, `${route} is missing twitter:card`).toBeTruthy();

      descriptions.set(route, description);
    }

    expect(new Set(descriptions.values()).size).toBe(descriptions.size);
  });

  test('robots includes sitemap and sitemap index file exists', () => {
    const robotsText = readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8');
    expect(robotsText).toContain('Sitemap: https://buildaustralia.com/sitemap-index.xml');
    expect(existsSync(path.join(DIST_DIR, 'sitemap-index.xml'))).toBe(true);
  });

  test('/ has exactly one logical h1', () => {
    const $ = load(readHtml('index.html'));
    expect($('h1').length).toBe(1);
  });

  test('sample product page has product-specific description and Product JSON-LD', () => {
    const html = readHtml('projects/what-can-australia-build/product/steel/index.html');
    const $ = load(html);
    const description = $('meta[name="description"]').attr('content')?.trim() ?? '';

    expect(description).not.toContain('Build Australia is a movement to shake us out of stagnation');

    const jsonLdScripts = $('script[type="application/ld+json"]')
      .toArray()
      .map((el) => $(el).text())
      .filter(Boolean);

    const flattened = jsonLdScripts.flatMap((raw) => {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [parsed];
    });

    expect(
      flattened.some((entry) => entry['@type'] === 'Product'),
      'Product JSON-LD is missing on product page',
    ).toBe(true);
  });

  test('sample store product page has Product JSON-LD with offers', () => {
    const html = readHtml('store/product/build-australia-tee/index.html');
    const $ = load(html);

    const jsonLdScripts = $('script[type="application/ld+json"]')
      .toArray()
      .map((el) => $(el).text())
      .filter(Boolean);

    const flattened = jsonLdScripts.flatMap((raw) => {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [parsed];
    });

    const storeProduct = flattened.find((entry) => entry['@type'] === 'Product');

    expect(storeProduct, 'Store Product JSON-LD is missing').toBeTruthy();
    expect(storeProduct?.offers).toMatchObject({
      '@type': 'Offer',
      price: expect.any(String),
      priceCurrency: 'AUD',
      availability: expect.stringContaining('InStock'),
    });
  });

  test('no generated HTML contains "Invalid Date"', () => {
    const htmlFiles = findHtmlFiles(DIST_DIR);
    const offenders = htmlFiles.filter((filePath) =>
      readFileSync(filePath, 'utf8').includes('Invalid Date'),
    );

    expect(offenders).toEqual([]);
  });

  test('build output has no route conflict warnings', () => {
    expect(buildOutput).not.toMatch(/conflicts with higher priority route/i);
  });
});
