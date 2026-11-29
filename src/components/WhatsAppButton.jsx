import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { whatsappLink } from '../data/siteConfig'
import { NO_MOTION } from '../lib/motionPrefs'

function WhatsAppGlyph({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.6 20.4l1.25-4.05A8.6 8.6 0 1 1 8.1 19.3L3.6 20.4Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path
        fill="currentColor"
        d="M9.1 7.6c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2.1.4 0 .6l-.4.6c-.1.2-.2.3 0 .6.4.8 1 1.4 1.7 1.9.6.4 1.1.6 1.4.7.2.1.3 0 .5-.1l.6-.8c.2-.2.3-.2.6-.1l1.6.8c.2.1.4.2.4.3.1.2.1.8-.2 1.4-.3.6-1.4 1.1-1.9 1.1-.5.1-1.1.1-3.1-.7-2.5-1.1-4-3.6-4.1-3.8-.1-.2-1-1.3-1-2.5s.6-1.8.9-2.1Z"
      />
    </svg>
  )
}

const cls =
  'group fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-7 sm:right-7 focus-visible:outline-offset-4'

/**
 * Floating WhatsApp button shown on every page.
 * Opens WhatsApp when `contact.whatsapp` is set in siteConfig; until then it
 * links to the Contact page so the button is never a dead end.
 */
export default function WhatsAppButton() {
  const href = whatsappLink('Hello CIT Property Developer, I would like to know more about Neerora Township.')

  const inner = (
    <>
      <span className="glass-float pointer-events-none hidden translate-x-2 rounded-full px-4 py-2 text-sm font-semibold text-navy opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
      <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.85),inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
        {/* A few soft pulses on arrival, then still */}
        <motion.span
          className="absolute inset-0 rounded-full bg-[#25D366]"
          initial={NO_MOTION ? false : ({ scale: 1, opacity: 0.5 })}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1.8, repeat: 3, delay: 1.6, ease: 'easeOut' }}
          aria-hidden="true"
        />
        <WhatsAppGlyph className="relative size-7" />
      </span>
    </>
  )

  const motionProps = {
    initial: { scale: 0.6, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { delay: 1, type: 'spring', bounce: 0.3 },
  }

  if (href) {
    return (
      <motion.a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with CIT Property Developer on WhatsApp" className={cls} {...motionProps}>
        {inner}
      </motion.a>
    )
  }
  return (
    <motion.div className={cls} {...motionProps}>
      <Link to="/contact" aria-label="Contact CIT Property Developer" className="flex items-center gap-3 rounded-full">
        {inner}
      </Link>
    </motion.div>
  )
}
