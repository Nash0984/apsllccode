import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
      // USWDS fonts and images, referenced from the Sass theme.
      '@uswds-dist': path.resolve(__dirname, '../../node_modules/@uswds/uswds/dist'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [path.resolve(__dirname, '../../node_modules/@uswds/uswds/packages')],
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
