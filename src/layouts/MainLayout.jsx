import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'
import WhatsAppButton from '../components/WhatsAppButton'
import IntroGate from '../components/IntroGate'
import { NO_MOTION } from '../lib/motionPrefs'

const INTRO_KEY = 'cit-entered'
const introSeen = () => {
  try {
    return Boolean(sessionStorage.getItem(INTRO_KEY))
  } catch {
    return true
  }
}

export default function MainLayout() {
  const { pathname } = useLocation()
  // Opening logo screen: homepage only, once per browser session.
  const [showIntro, setShowIntro] = useState(() => pathname === '/' && !introSeen())
  const enter = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* storage unavailable */
    }
    setShowIntro(false)
  }

  return (
    <>
      <AnimatePresence>{showIntro && <IntroGate key="intro" onEnter={enter} />}</AnimatePresence>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only z-[200] rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <motion.main
        id="main"
        tabIndex={-1}
        key={pathname}
        className="outline-none"
        initial={NO_MOTION ? false : ({ opacity: 0 })}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
