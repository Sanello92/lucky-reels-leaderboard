import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  base: './', // works on GitHub Pages under /<repo>/
  server: {
    // In development the client calls /api on its own origin and Vite forwards it to the local API.
    proxy: { '/api': 'http://localhost:3001' },
  },
});
