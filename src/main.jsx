import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionGlobalConfig } from 'framer-motion'
import App from './App'
import { NO_MOTION } from './lib/motionPrefs'

// Phones & tablets: every Framer Motion animation completes instantly.
if (NO_MOTION) MotionGlobalConfig.skipAnimations = true
import './styles/index.css'

// The site used hash URLs (/#/about) before. Rewrite old shared links to the
// real path before the router starts, so they still land on the right page.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1) || '/')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
