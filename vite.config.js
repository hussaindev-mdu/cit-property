import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// A relative base keeps every asset path valid on GitHub Pages
// (https://<user>.github.io/<repo>/) and on a custom domain alike.
// HashRouter handles client-side routes, so no server rewrites are needed.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // Main bundle is ~510 kB raw / ~165 kB gzipped (React, router, Framer Motion);
  // inner pages are already lazy-loaded.
  build: { chunkSizeWarningLimit: 600 },
})
