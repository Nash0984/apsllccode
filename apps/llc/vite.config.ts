import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
      // USWDS fonts and images, referenced from the Sass theme.
      '@uswds-dist': fileURLToPath(new URL('../../node_modules/@uswds/uswds/dist', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [fileURLToPath(new URL('../../node_modules/@uswds/uswds/packages', import.meta.url))],
        quietDeps: true,
        silenceDeprecations: ['mixed-decls', 'global-builtin', 'import'],
      },
    },
  },
  server: {
    // `npm run dev:api` serves the Cloudflare functions on 8788. Vite forwards /api calls there.
    proxy: {
      '/api': 'http://localhost:8788',
    },
  },
});
