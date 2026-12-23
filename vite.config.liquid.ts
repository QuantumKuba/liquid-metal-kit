/** Stand-alone build of the liquid demo, with relative paths, for hosting anywhere. */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  root: resolve(__dirname, 'demo'),
  publicDir: false,
  base: './',
  build: {
    outDir: resolve(__dirname, 'dist-liquid'),
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(__dirname, 'demo/liquid.html'),
      output: { entryFileNames: 'liquid.js', assetFileNames: 'liquid[extname]' },
    },
  },
});
