import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// A relative base keeps every asset path valid on GitHub Pages
// (https://<user>.github.io/<repo>/) and on a custom domain alike.
// HashRouter handles client-side routes, so no server rewrites are needed.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
