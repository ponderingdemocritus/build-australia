import { Hono } from 'hono';
import { generateSpecs, resolver } from 'hono-openapi';
import type { ApiEnv } from './env';
import { handleError } from './errors';
import { productsRoutes } from './routes/products';
import { searchRoutes } from './routes/search';
import { submissionsRoutes } from './routes/submissions';
import { z } from 'zod';
import { describeRoute } from 'hono-openapi';

const HealthResponseSchema = z.object({
  ok: z.literal(true),
  service: z.literal('build-australia-api'),
  version: z.literal('1.0.0'),
});

export const openApiDocumentation = {
  openapi: '3.1.0',
  info: {
    title: 'Build Australia API',
    version: '1.0.0',
    description: 'Public API for Build Australia manufacturing database and submissions.',
  },
  servers: [
    { url: 'https://buildaustralia.com/api', description: 'Production' },
    { url: 'http://localhost:3000/api', description: 'Local Astro/Wrangler' },
  ],
  tags: [
    { name: 'Products', description: 'Manufacturing product data' },
    { name: 'Search', description: 'Manufacturing database search' },
    { name: 'Taxonomies', description: 'Product taxonomy and supply-chain data' },
    { name: 'Submissions', description: 'Community manufacturer submissions' },
  ],
};

const stripApiBasePath = (specs: Awaited<ReturnType<typeof generateSpecs>>) => ({
  ...specs,
  paths: Object.fromEntries(
    Object.entries(specs.paths).map(([path, value]) => [
      path.startsWith('/api/') ? path.slice('/api'.length) : path === '/api' ? '/' : path,
      value,
    ]),
  ),
});

export async function generateOpenApiSpec() {
  const specs = await generateSpecs(createApp({ includeOpenApiRoute: false }), {
    documentation: openApiDocumentation,
  });
  return stripApiBasePath(specs);
}

interface CreateAppOptions {
  includeOpenApiRoute?: boolean;
}

export function createApp(options: CreateAppOptions = {}) {
  const { includeOpenApiRoute = true } = options;
  const app = new Hono<ApiEnv>().basePath('/api');

  app.onError(handleError);

  app.get(
    '/health',
    describeRoute({
      operationId: 'getHealth',
      tags: ['Health'],
      summary: 'API health check',
      responses: {
        200: {
          description: 'API is healthy',
          content: { 'application/json': { schema: resolver(HealthResponseSchema) } },
        },
      },
    }),
    (c) =>
      c.json({
        ok: true,
        service: 'build-australia-api',
        version: '1.0.0',
      } as const),
  );

  app.route('/', productsRoutes);
  app.route('/', searchRoutes);
  app.route('/', submissionsRoutes);

  if (includeOpenApiRoute) {
    app.get('/openapi.json', async (c) => c.json(await generateOpenApiSpec()));
  }

  return app;
}
