import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './openapi/build-australia-api.json',
  output: {
    path: './src/api/generated',
    clean: true,
  },
  plugins: ['@hey-api/typescript', '@hey-api/sdk', '@hey-api/client-fetch'],
});
