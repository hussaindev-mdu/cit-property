import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from the root of https://neeroratownship.com, so assets use absolute
// paths ("/assets/..."), which work from nested pages like /projects/neerora-township/.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  // Main bundle is ~510 kB raw / ~165 kB gzipped (React, router, Framer Motion);
  // inner pages are already lazy-loaded.
  build: { chunkSizeWarningLimit: 600 },
})
