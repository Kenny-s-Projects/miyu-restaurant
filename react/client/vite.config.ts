import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En développement, les appels /api partent vers l'API Express (port 10000).
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:10000' } },
  preview: { proxy: { '/api': 'http://localhost:10000' } },
})
