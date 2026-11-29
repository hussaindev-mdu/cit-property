import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionGlobalConfig } from 'framer-motion'
import App from './App'
import { NO_MOTION } from './lib/motionPrefs'

// Phones & tablets: every Framer Motion animation completes instantly.
if (NO_MOTION) MotionGlobalConfig.skipAnimations = true
import './styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
