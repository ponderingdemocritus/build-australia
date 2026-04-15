export async function onRequest(context: { request: Request; next: () => Promise<Response> }) {
  return context.next();
}
