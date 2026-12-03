import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { FullLogo, NeeroraLogo } from './Logo'
import { NO_MOTION } from '../lib/motionPrefs'

/**
 * Opening screen: the CIT logo on its own. Clicking the logo or the
 * "Step Inside" button reveals the main website. Rendered by MainLayout on the homepage,
 * once per browser session.
 */
export default function IntroGate({ onEnter }) {
  const btnRef = useRef(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    btnRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  const fade = (delay) => ({
    initial: NO_MOTION ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay },
  })

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to CIT Property Developer"
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center overflow-y-auto bg-white px-6 py-10"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* soft static light, no blur filters (mobile-safe) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 38%, rgba(69,182,242,0.16), transparent 70%), radial-gradient(40% 30% at 85% 90%, rgba(217,163,33,0.12), transparent 70%), linear-gradient(180deg, #ffffff, #f5f8fc)',
        }}
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center text-center">
        <motion.button
          type="button"
          onClick={onEnter}
          className="group rounded-[32px] p-2 focus-visible:outline-offset-8"
          aria-label="Step inside — CIT Property Developer"
          {...fade(0.1)}
          whileHover={NO_MOTION ? undefined : { scale: 1.02 }}
        >
          <FullLogo className="h-auto w-[min(78vw,440px)]" />
        </motion.button>

        <motion.div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" {...fade(0.35)} aria-hidden="true" />

        <motion.div {...fade(0.5)} className="mt-8">
          <button
            ref={btnRef}
            type="button"
            onClick={onEnter}
            className="group inline-flex h-14 items-center gap-2 rounded-full bg-navy px-8 text-base font-semibold text-white shadow-[0_14px_34px_-12px_rgba(7,26,61,0.6)] transition hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
          >
            Step Inside
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </motion.div>

        <motion.div {...fade(0.7)} className="mt-14 flex flex-col items-center gap-3">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.24em] text-slate/80">Featured Project</p>
          <NeeroraLogo className="h-auto w-[min(62vw,260px)]" />
        </motion.div>
      </div>
    </motion.div>
  )
}
