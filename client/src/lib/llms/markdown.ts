import { SITE_URL } from '../site';

export const normalizeWhitespace = (value: string) =>
  value.replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').trim();

export const stripUnsafeHtml = (value: string) =>
  normalizeWhitespace(value)
    .replace(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gis, '[$2]($1)')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>\s*<p>/gi, '\n\n')
    .replace(/<\/?[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

export const escapeMarkdownLinkText = (value: string) =>
  stripUnsafeHtml(value).replace(/[[\]]/g, '\\$&');

export const internalUrl = (path: string) => {
  if (/^https?:\/\//.test(path)) {
    return path.replace(/^https:\/\/buildaustralia\.com/, SITE_URL);
  }

  return new URL(path, SITE_URL).toString();
};

export const markdownLink = (title: string, url: string, description?: string) => {
  const base = `[${escapeMarkdownLinkText(title)}](${internalUrl(url)})`;
  return description ? `${base}: ${stripUnsafeHtml(description)}` : base;
};

export const h = (level: number, text: string) => `${'#'.repeat(level)} ${stripUnsafeHtml(text)}`;

export const bullet = (value: string) => `- ${stripUnsafeHtml(value)}`;

export const bullets = (values: string[]) => values.filter(Boolean).map(bullet).join('\n');

export const paragraphs = (values: string[]) =>
  values.filter(Boolean).map(stripUnsafeHtml).filter(Boolean).join('\n\n');

export const section = (level: number, title: string, body: string[] = []) =>
  [h(level, title), ...body.filter(Boolean)].join('\n\n');

export const formatDate = (value?: string) => {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toISOString().slice(0, 10);
};

export const statusLabel = (value: 'Y' | 'N' | 'MIXED') => {
  if (value === 'Y') return 'Yes / built in Australia';
  if (value === 'N') return 'No / not currently built in Australia';
  return 'Mixed / partly built in Australia';
};

export const joinDocument = (parts: string[]) =>
  `${parts.map((part) => normalizeWhitespace(part)).filter(Boolean).join('\n\n')}\n`;
