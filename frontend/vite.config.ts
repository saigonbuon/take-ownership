import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const api = `http://127.0.0.1:${process.env.API_PORT ?? 8000}`

export default defineConfig({
  plugins: [react()],
  // A cache per port, so the test server leaves a running dev server alone.
  cacheDir: `node_modules/.vite-${process.env.WEB_PORT ?? 5173}`,
  server: {
    host: '127.0.0.1',
    port: Number(process.env.WEB_PORT ?? 5173),
    strictPort: true,
    proxy: { '/api': api, '/images': api },
  },
})
