import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: "/barcelona-view",

  plugins: [react()],

  optimizeDeps: {
    exclude: ["maplibre-gl"],
  },

  build: {
    rolldownOptions: {
      external: []
    }
  }
})
