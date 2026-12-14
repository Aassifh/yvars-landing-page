import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        panel: fileURLToPath(new URL('./panel.html', import.meta.url)),
        grc: fileURLToPath(new URL('./grc.html', import.meta.url)),
      },
    },
  },
  server: {
    port: 5174,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    port: 5174,
    strictPort: true,
  },
});
