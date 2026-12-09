import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
  // three.js + react-three form one lazy chunk (~240 KB gzip) shared by the
  // hero and the café scenes; it is never part of the initial load.
  build: { chunkSizeWarningLimit: 1000 },
})
