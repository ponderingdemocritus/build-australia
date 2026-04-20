export const SITE_URL = 'https://buildaustralia.com';

export const siteUrl = (path = '/') => new URL(path, SITE_URL).toString();
