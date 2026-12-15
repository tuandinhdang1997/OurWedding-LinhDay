import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages phục vụ trang ở /our-wedding-linh-day/ — script deploy đặt BASE_PATH; chạy trên máy thì là '/'.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
});
