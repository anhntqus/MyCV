import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/MyCV/',  // Cần thiết cho GitHub Pages
  plugins: [react()],
});
