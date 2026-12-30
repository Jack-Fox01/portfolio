import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative paths let the build work from any folder, including GitHub Pages.
  base: './',
  test: { environment: 'jsdom', globals: true },
})
