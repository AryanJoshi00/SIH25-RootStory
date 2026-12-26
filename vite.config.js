import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel serves 404.html with a real 404 status, so unknown URLs still get the app's own page
const notFoundPage = () => ({
  name: 'not-found-page',
  apply: 'build',
  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html')
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), notFoundPage()],
})
