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
import { getClientIp, hashIp, rateLimit } from '../middleware/spam-protection';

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
  rateLimit(),
  validator('json', ManufacturerSubmissionCreateSchema, (result, c) => {
    if (!result.success) return validationIssuesError(c, result.error);
  }),
  async (c) => {
    const body = c.req.valid('json');

    // Honeypot: if the hidden "company" field has a value, silently accept but don't persist.
    if (body.company) {
      return c.json({ id: crypto.randomUUID(), status: 'pending' as const, message: 'Submission received' as const }, 201);
    }

    try {
      const ipHash = (c.get('ipHash' as never) as string | null) ?? await hashIp(getClientIp(c));
      const result = await createManufacturerSubmission(c.env, body, {
        userAgent: c.req.header('user-agent') ?? null,
        ipHash,
      });
      return c.json(result, 201);
    } catch (error) {
      console.error(error);
      return jsonError(c, 500, 'persistence_error', 'Could not save submission');
    }
  },
);
