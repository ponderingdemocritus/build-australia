// Serve images from R2 bucket via Cloudflare Pages Functions
// Falls back to static assets (client/public/) if R2 is unavailable or image not found
// This provides CDN caching automatically through Pages

interface Env {
  build_australia_images?: R2Bucket;
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

// Determine content type based on file extension
function getContentType(path: string): string {
  const ext = path.split('.').pop()?.toLowerCase();
  const contentTypes: Record<string, string> = {
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'png': 'image/png',
    'svg': 'image/svg+xml',
    'gif': 'image/gif',
    'webp': 'image/webp',
    'ico': 'image/x-icon',
  };
  return contentTypes[ext || ''] || 'application/octet-stream';
}

export async function onRequest(context: { request: Request; env: Env }) {
  const url = new URL(context.request.url);
  
  // Extract image path from URL
  // URL format: /api/images/rocket-landscape.jpg
  const path = url.pathname.replace('/api/images/', '');
  
  if (!path) {
    return new Response('Not Found: No path specified', { status: 404 });
  }
  
  // Try R2 bucket first (if binding exists)
  if (context.env.build_australia_images) {
    try {
      const object = await context.env.build_australia_images.get(path);
      
      if (object) {
        const contentType = getContentType(path);
        const headers = new Headers();
        object.writeHttpMetadata(headers);
        headers.set('Content-Type', contentType);
        headers.set('Cache-Control', 'public, max-age=31536000, immutable');
        headers.set('Access-Control-Allow-Origin', '*');
        
        return new Response(object.body, { headers });
      }
      // Image not in R2, fall through to static assets
    } catch (error) {
      console.error('R2 error, falling back to static assets:', error);
      // Fall through to static assets
    }
  }
  
  // Fallback: serve from static assets (client/public/)
  try {
    const assetUrl = new URL(`/${path}`, url.origin);
    const assetResponse = await context.env.ASSETS.fetch(new Request(assetUrl.toString()));
    
    if (assetResponse.ok) {
      const contentType = getContentType(path);
      const headers = new Headers(assetResponse.headers);
      headers.set('Content-Type', contentType);
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      headers.set('Access-Control-Allow-Origin', '*');
      
      return new Response(assetResponse.body, { headers });
    }
  } catch (error) {
    console.error('Static asset fallback error:', error);
  }
  
  return new Response(`Image not found: ${path}`, { status: 404 });
}
