import { Hono } from 'hono';
import { describeRoute, resolver, validator } from 'hono-openapi';
import { z } from 'zod';
import type { ApiEnv } from '../env';
import { jsonError, validationIssuesError } from '../errors';
import {
  ApiErrorSchema,
  BuildStatusSchema,
  CategoriesResponseSchema,
  ProductDetailResponseSchema,
  ProductListResponseSchema,
  ProductTaxonomyResponseSchema,
  ValidationErrorSchema,
} from '../schemas';
import {
  getProductDetailBySlug,
  getProductTaxonomyBySlug,
  listCategories,
  listProducts,
} from '../services/staticManufacturingData';

const ProductListQuerySchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  builtInAustralia: BuildStatusSchema.optional(),
  limit: z.coerce.number().int().min(1).max(500).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

const SlugParamSchema = z.object({
  slug: z.string().min(1),
});

export const productsRoutes = new Hono<ApiEnv>();

productsRoutes.get(
  '/products',
  describeRoute({
    operationId: 'listProducts',
    tags: ['Products'],
    summary: 'List manufacturing products',
    responses: {
      200: {
        description: 'Product list',
        content: { 'application/json': { schema: resolver(ProductListResponseSchema) } },
      },
      422: {
        description: 'Validation error',
        content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
      },
    },
  }),
  validator('query', ProductListQuerySchema, (result, c) => {
    if (!result.success) return validationIssuesError(c, result.error);
  }),
  (c) => c.json(listProducts(c.req.valid('query'))),
);

productsRoutes.get(
  '/categories',
  describeRoute({
    operationId: 'listCategories',
    tags: ['Products'],
    summary: 'List product categories',
    responses: {
      200: {
        description: 'Category list',
        content: { 'application/json': { schema: resolver(CategoriesResponseSchema) } },
      },
    },
  }),
  (c) => c.json(listCategories()),
);

productsRoutes.get(
  '/products/:slug/taxonomy',
  describeRoute({
    operationId: 'getProductTaxonomy',
    tags: ['Taxonomies'],
    summary: 'Get product taxonomy by product slug',
    responses: {
      200: {
        description: 'Product taxonomy',
        content: { 'application/json': { schema: resolver(ProductTaxonomyResponseSchema) } },
      },
      404: {
        description: 'Product not found',
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
      },
    },
  }),
  validator('param', SlugParamSchema, (result, c) => {
    if (!result.success) return validationIssuesError(c, result.error);
  }),
  (c) => {
    const detail = getProductTaxonomyBySlug(c.req.valid('param').slug);
    if (!detail) return jsonError(c, 404, 'not_found', 'Product not found');
    return c.json(detail);
  },
);

productsRoutes.get(
  '/products/:slug',
  describeRoute({
    operationId: 'getProductBySlug',
    tags: ['Products'],
    summary: 'Get product detail by slug',
    responses: {
      200: {
        description: 'Product detail',
        content: { 'application/json': { schema: resolver(ProductDetailResponseSchema) } },
      },
      404: {
        description: 'Product not found',
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
      },
    },
  }),
  validator('param', SlugParamSchema, (result, c) => {
    if (!result.success) return validationIssuesError(c, result.error);
  }),
  (c) => {
    const detail = getProductDetailBySlug(c.req.valid('param').slug);
    if (!detail) return jsonError(c, 404, 'not_found', 'Product not found');
    return c.json(detail);
  },
);
