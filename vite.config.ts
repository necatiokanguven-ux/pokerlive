import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/pokerlive/', // ÖNEMLÝ: Hostingdeki alt klasör adýnýz
  server: {
    port: 3000
  }
});