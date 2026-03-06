// Serve images from R2 bucket via Cloudflare Pages Functions
// This provides CDN caching automatically through Pages

interface Env {
  build_australia_images: R2Bucket;
}

export async function onRequest(context: { request: Request; env: Env }) {
  const url = new URL(context.request.url);
  
  // Extract image path from URL
  // URL format: /api/images/rocket-landscape.jpg
  const path = url.pathname.replace('/api/images/', '');
  
  if (!path) {
    return new Response('Not Found: No path specified', { status: 404 });
  }
  
  // Check if R2 binding exists
  if (!context.env.build_australia_images) {
    console.error('R2 binding not found. Available env:', Object.keys(context.env));
    return new Response('R2 bucket binding not configured', { status: 500 });
  }
  
  try {
    // Get object from R2 bucket
    const object = await context.env.build_australia_images.get(path);
    
    if (!object) {
      return new Response(`Image not found: ${path}`, { status: 404 });
    }
    
    // Determine content type based on extension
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
    
    const contentType = contentTypes[ext || ''] || 'application/octet-stream';
    
    // Return image with proper headers for CDN caching
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set('Content-Type', contentType);
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    headers.set('Access-Control-Allow-Origin', '*');
    
    return new Response(object.body, { headers });
  } catch (error) {
    console.error('Error serving image:', error);
    return new Response(`Internal Server Error: ${error}`, { status: 500 });
  }
}
