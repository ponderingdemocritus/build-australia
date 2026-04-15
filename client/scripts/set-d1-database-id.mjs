import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const databaseId = process.env.D1_DATABASE_ID ?? process.env.CLOUDFLARE_D1_DATABASE_ID;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const allZeroUuid = '00000000-0000-0000-0000-000000000000';

if (!databaseId || !uuidPattern.test(databaseId) || databaseId === allZeroUuid) {
  throw new Error(
    'Set D1_DATABASE_ID or CLOUDFLARE_D1_DATABASE_ID to the real build-australia D1 database UUID before deploying.',
  );
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const wranglerPath = path.resolve(scriptDir, '..', 'wrangler.toml');
const config = readFileSync(wranglerPath, 'utf8');

const updated = config.replace(
  /database_id = "[^"]+"/,
  `database_id = "${databaseId}"`,
);

if (updated === config) {
  throw new Error('Could not find database_id in client/wrangler.toml');
}

writeFileSync(wranglerPath, updated);
