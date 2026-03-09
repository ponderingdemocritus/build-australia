// Cloudflare CDN URL utility
// Usage: import { cdnUrl } from '@/lib/cdn';
//        <img src={cdnUrl('/rocket-landscape.jpg')} />

// Get CDN URL from environment or fallback to local
// During static build, import.meta.env may not be available
let CDN_BASE_URL = '';
try {
  CDN_BASE_URL = (import.meta as any).env?.PUBLIC_CDN_URL || '';
} catch {
  // Fallback if import.meta.env is not available
  CDN_BASE_URL = '';
}

/**
 * Generate a CDN URL for an image path
 * @param path - The image path (e.g., '/rocket-landscape.jpg')
 * @returns Full CDN URL or local path if CDN not configured
 */
export function cdnUrl(path: string): string {
  if (!CDN_BASE_URL) {
    // Fallback to local path if CDN not configured
    return path;
  }
  
  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  // Remove trailing slash from CDN base if present
  const base = CDN_BASE_URL.endsWith('/') 
    ? CDN_BASE_URL.slice(0, -1) 
    : CDN_BASE_URL;
  
  return `${base}/${cleanPath}`;
}

/**
 * Check if CDN is configured
 */
export function isCdnConfigured(): boolean {
  return !!CDN_BASE_URL;
}
