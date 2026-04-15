// Teaser redirect middleware
// Redirects all page requests to /teaser for pre-launch
// Remove this file to launch the full site

export async function onRequest(context: { request: Request; next: () => Promise<Response> }) {
  const url = new URL(context.request.url);

  // Allow the teaser page itself
  if (url.pathname === "/teaser" || url.pathname === "/teaser/") {
    return context.next();
  }

  // Allow static assets (anything with a file extension)
  if (url.pathname.match(/\.\w+$/)) {
    return context.next();
  }

  // Allow API routes (e.g. R2 image serving)
  if (url.pathname.startsWith("/api/")) {
    return context.next();
  }

  // Allow the public merchandise store while the rest of the site remains gated.
  if (
    url.pathname === "/store" ||
    url.pathname === "/store/" ||
    url.pathname.startsWith("/store/product/")
  ) {
    return context.next();
  }

  // Redirect everything else to teaser
  return Response.redirect(`${url.origin}/teaser`, 302);
}
