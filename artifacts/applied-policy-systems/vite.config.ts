import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

const uswds = path.resolve(import.meta.dirname, 'node_modules/@uswds/uswds');

// Cloudflare builds still work without Replit-specific environment variables.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': import.meta.dirname,
      '@uswds-dist': path.join(uswds, 'dist'),
    },
    dedupe: ['react', 'react-dom'],
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [path.join(uswds, 'packages')],
        quietDeps: true,
        silenceDeprecations: ['mixed-decls', 'global-builtin', 'import'],
      },
    },
  },
  build: { outDir: 'dist' },
  server: {
    host: '0.0.0.0',
    port: Number(process.env.PORT || 5173),
    strictPort: true,
    allowedHosts: true,
  },
  preview: { host: '0.0.0.0', port: Number(process.env.PORT || 5173), allowedHosts: true },
});
