import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { NO_MOTION } from '../lib/motionPrefs'

/**
 * Accessible modal shell: portal, scroll lock, Escape to close,
 * focus moved in on open and restored on close, Tab kept inside.
 */
export default function GlassModal({ open, onClose, label, className = '', children, onKeyDown, containerRef }) {
  const localRef = useRef(null)
  const ref = containerRef || localRef
  const lastFocus = useRef(null)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      const el = ref.current?.querySelector('[data-autofocus]') || ref.current
      el?.focus()
    }, 30)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = overflow
      lastFocus.current?.focus?.()
    }
  }, [open, ref])

  const handleKey = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      if (document.fullscreenElement) return
      onClose()
      return
    }
    if (e.key === 'Tab' && ref.current) {
      const nodes = ref.current.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    onKeyDown?.(e)
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          tabIndex={-1}
          onKeyDown={handleKey}
          className={`fixed inset-0 z-[100] outline-none ${className}`}
          initial={NO_MOTION ? false : ({ opacity: 0 })}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div
            className="absolute inset-0 bg-navy-deep/85 backdrop-blur-xl"
            onClick={onClose}
            aria-hidden="true"
          />
          {children}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
