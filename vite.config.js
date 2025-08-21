import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// replace my-portfolio with your repo name
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
