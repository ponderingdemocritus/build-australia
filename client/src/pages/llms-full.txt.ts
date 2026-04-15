import type { APIRoute } from 'astro';
import { buildLlmsFull } from '../lib/llms/build';

export const GET = (async () =>
  new Response(await buildLlmsFull(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  })) satisfies APIRoute;
