import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { generateOpenApiSpec } from '../src/server/api/app';

const outputPath = resolve('openapi/build-australia-api.json');

const specs = await generateOpenApiSpec();

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(specs, null, 2)}\n`);
