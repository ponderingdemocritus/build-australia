import { Hono } from 'hono';
import { describeRoute, resolver, validator } from 'hono-openapi';
import { z } from 'zod';
import type { ApiEnv } from '../env';
import { validationIssuesError } from '../errors';
import { ProductSearchResponseSchema, ValidationErrorSchema } from '../schemas';
import { createSearchLog } from '../services/searchLogsRepository';
import { searchProducts } from '../services/staticManufacturingData';

const ProductSearchQuerySchema = z.object({
  q: z.string().trim().min(1),
  limit: z.coerce.number().int().min(1).max(100).optional(),
});

export const searchRoutes = new Hono<ApiEnv>();

searchRoutes.get(
  '/search/products',
  describeRoute({
    operationId: 'searchProducts',
    tags: ['Search'],
    summary: 'Search manufacturing products',
    responses: {
      200: {
        description: 'Product search results',
        content: { 'application/json': { schema: resolver(ProductSearchResponseSchema) } },
      },
      422: {
        description: 'Validation error',
        content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
      },
    },
  }),
  validator('query', ProductSearchQuerySchema, (result, c) => {
    if (!result.success) return validationIssuesError(c, result.error);
  }),
  async (c) => {
    const query = c.req.valid('query');
    const results = searchProducts(query.q, query.limit);

    if (c.env?.DB) {
      try {
        await createSearchLog(c.env, {
          query: query.q,
          resultCount: results.total,
          userAgent: c.req.header('user-agent') ?? null,
        });
      } catch (error) {
        console.error(error);
      }
    }

    return c.json(results);
  },
);
