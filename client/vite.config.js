import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwind()],
  server: {
    port: 3000,
    proxy: {
      '/all': 'http://localhost:5000',
      '/add': 'http://localhost:5000',
      '/delete': 'http://localhost:5000',
      '/auth': 'http://localhost:5000',
    },
  },
});
