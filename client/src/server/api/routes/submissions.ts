import { Hono } from 'hono';
import { describeRoute, resolver, validator } from 'hono-openapi';
import type { ApiEnv } from '../env';
import { jsonError, validationIssuesError } from '../errors';
import {
  ApiErrorSchema,
  ManufacturerSubmissionCreateSchema,
  ManufacturerSubmissionCreatedSchema,
  ValidationErrorSchema,
} from '../schemas';
import { createManufacturerSubmission } from '../services/submissionsRepository';

export const submissionsRoutes = new Hono<ApiEnv>();

submissionsRoutes.post(
  '/manufacturer-submissions',
  describeRoute({
    operationId: 'createManufacturerSubmission',
    tags: ['Submissions'],
    summary: 'Submit an Australian manufacturer suggestion',
    responses: {
      201: {
        description: 'Submission received',
        content: { 'application/json': { schema: resolver(ManufacturerSubmissionCreatedSchema) } },
      },
      422: {
        description: 'Validation error',
        content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
      },
      500: {
        description: 'Persistence error',
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
      },
    },
  }),
  validator('json', ManufacturerSubmissionCreateSchema, (result, c) => {
    if (!result.success) return validationIssuesError(c, result.error);
  }),
  async (c) => {
    try {
      const result = await createManufacturerSubmission(c.env, c.req.valid('json'), {
        userAgent: c.req.header('user-agent') ?? null,
        ipHash: null,
      });
      return c.json(result, 201);
    } catch (error) {
      console.error(error);
      return jsonError(c, 500, 'persistence_error', 'Could not save submission');
    }
  },
);
