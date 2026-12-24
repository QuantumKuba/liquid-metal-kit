/** The website: a home page and the docs, written out as plain files for GitHub Pages. */
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import { docs } from './site/build/plugin';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), docs()],
  root: resolve(__dirname, 'site'),
  publicDir: false,
  base: '/liquid-metal-kit/',
  resolve: { alias: { 'liquid-metal-kit': resolve(__dirname, 'src/liquid/index.ts') } },
  build: {
    outDir: resolve(__dirname, isSsrBuild ? 'node_modules/.cache/site-server' : 'dist-site'),
    emptyOutDir: true,
    rollupOptions: isSsrBuild ? { input: resolve(__dirname, 'site/server.tsx') } : undefined,
  },
}));
