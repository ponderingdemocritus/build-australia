import { handle } from 'hono/cloudflare-pages';
import { createApp } from '../../src/server/api/app';

export const onRequest = handle(createApp());
