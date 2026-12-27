import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'preview',
  base: './',
  publicDir: false,
  plugins: [react(), tailwindcss()],
  build: {
    outDir: '../dist-preview',
    emptyOutDir: true,
    // Inline images and fonts so the page is a single file.
    assetsInlineLimit: 1_000_000,
    modulePreload: false,
  },
});
