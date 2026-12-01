import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { copyFileSync } from 'node:fs'

function v2AsHomepage() {
  return {
    name: 'v2-as-homepage',
    configureServer(server: { middlewares: { use: (handler: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '/'
        const queryStart = url.indexOf('?')
        const pathname = queryStart >= 0 ? url.slice(0, queryStart) : url
        const query = queryStart >= 0 ? url.slice(queryStart) : ''

        if (pathname === '/' || pathname === '/index.html') {
          req.url = `/v2/index.html${query}`
        }

        next()
      })
    },
    writeBundle(outputOptions: { dir?: string }) {
      const outputDirectory = resolve(__dirname, outputOptions.dir ?? 'dist')
      copyFileSync(
        resolve(outputDirectory, 'v2/index.html'),
        resolve(outputDirectory, 'index.html')
      )
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), v2AsHomepage()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: true
  },
  build: {
    rollupOptions: {
      input: {
        v2: resolve(__dirname, 'v2/index.html'),
        v3: resolve(__dirname, 'v3/index.html'),
        eduardo: resolve(__dirname, 'eduardo/index.html')
      }
    }
  }
})
