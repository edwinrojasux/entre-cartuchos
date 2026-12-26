import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import process from 'node:process'
import { URL } from 'node:url'
import { requestRawg } from './server/rawgProxy.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'RAWG_')

  return {
    plugins: [
      react(),
      {
        name: 'rawg-proxy',

        configureServer(server) {
          server.middlewares.use('/api/rawg', async (req, res) => {
            const url = new URL(req.url, 'http://localhost')

            const { status, body } = await requestRawg({
              method: req.method,
              pathname: url.pathname,
              searchParams: url.searchParams,
              apiKey: env.RAWG_API_KEY
            })

            res.statusCode = status
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(body))
          })
        }
      }
    ]
  }
})