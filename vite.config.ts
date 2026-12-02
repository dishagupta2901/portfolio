import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Pages the site is served from /portfolio/, locally and elsewhere from /.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/portfolio/' : '/',
  plugins: [react()],
})
