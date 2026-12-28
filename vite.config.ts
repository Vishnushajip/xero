import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { offlineCache } from './build/offline'

export default defineConfig({
  plugins: [react(), offlineCache()],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) return 'three-core'
        },
      },
    },
  },
})
