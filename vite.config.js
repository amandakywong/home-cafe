import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // base: '/HomeCafe/',
  server: {
    port: 5173,
    strictPort: false,
    host: true, // Allow external connections
  },
  build: {
    outDir: 'dist',
    base: '/HomeCafe/',
  },
})