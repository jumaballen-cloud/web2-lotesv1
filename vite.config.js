import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El mismo servidor entrega React y las rutas de SQLite en /api.
async function conectar(server) {
  const { crearAPI } = await import('./backend/api.js')
  const api = crearAPI(undefined, server.config.env)
  server.middlewares.use('/api', api)
}

export default defineConfig({
  envPrefix: 'NEXT_PUBLIC_SUPABASE_',
  plugins: [react(), {
    name: 'api-sqlite',
    configureServer: conectar,
    configurePreviewServer: conectar,
  }],
  server: {
    host: '127.0.0.1', port: 5173,
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/backend/**', '**/*.sqlite*'] },
  },
})
