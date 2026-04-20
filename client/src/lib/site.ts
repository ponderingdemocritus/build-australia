export const SITE_URL = 'https://build-australia.pages.dev';

export const siteUrl = (path = '/') => new URL(path, SITE_URL).toString();
