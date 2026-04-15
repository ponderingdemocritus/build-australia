import type { APIRoute } from 'astro';
import { buildLlmsIndex } from '../lib/llms/build';

export const GET = (async () =>
  new Response(await buildLlmsIndex(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  })) satisfies APIRoute;
