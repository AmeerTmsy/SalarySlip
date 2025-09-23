import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['buffer'],
  },
  define: {
    'process.env': {},
    global: 'window',
  },
  server:{
    port: 5174,
    host: true
  }
})
