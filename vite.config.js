import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { beasties } from 'vite-plugin-beasties'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    beasties({
      options: {
        preload: 'swap',
        pruneSource: true,
      },
    }),
  ],
})
