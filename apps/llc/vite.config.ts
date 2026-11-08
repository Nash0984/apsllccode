import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    // `npm run dev:api` serves the Cloudflare functions on 8788. Vite forwards /api calls there.
    proxy: {
      '/api': 'http://localhost:8788',
    },
  },
});
