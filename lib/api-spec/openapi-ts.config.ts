import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './openapi.yaml',
  output: '../api-zod/src/contract',
  plugins: ['@hey-api/typescript', 'zod'],
});
