import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

/** Local same-origin proxy target. The Worker serves `/health`, not `/api/health`. */
const DEV_API_TARGET = 'https://genova-api-dev.johnjoshuajj200.workers.dev'

const apiProxy = {
  // Match `/api` and `/api/...` only, so frontend paths such as `/apiary` stay on the SPA.
  '^/api(?:/|$)': {
    target: DEV_API_TARGET,
    changeOrigin: true,
    secure: true,
    rewrite: (requestPath: string) => requestPath.replace(/^\/api/, '') || '/',
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: apiProxy,
  },
  preview: {
    proxy: apiProxy,
  },
  resolve: {
    alias: {
      '@': path.resolve(rootDir, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    css: true,
  },
})
