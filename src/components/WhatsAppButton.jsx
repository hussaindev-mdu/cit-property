import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { siteConfig, whatsappLink } from '../data/siteConfig'
import { LogoMark } from './Logo'
import WhatsAppIcon from './WhatsAppIcon'

const POPUP_KEY = 'cit-wa-popup-closed'
const POPUP_DELAY = 3500 // ms after page load
const TYPING_TIME = 1400 // ms of "typing…" before the message appears

const popupClosed = () => {
  try {
    return Boolean(sessionStorage.getItem(POPUP_KEY))
  } catch {
    return false
  }
}

/**
 * Floating WhatsApp button on every page, with a chat-bubble popup that
 * appears once per visit ("typing…" → greeting → Start Chat).
 * Every 4 seconds the button flips like a coin to show a waving 👋 "Hi!",
 * then turns back to the WhatsApp logo.
 * Animations are pure CSS on transform/opacity (see `.wa-*` in index.css):
 * pulse rings, coin flip, popup pop-in and typing dots. They are
 * the only animations allowed on phones and stop for prefers-reduced-motion.
 */
export default function WhatsAppButton() {
  const href = whatsappLink(siteConfig.contact.whatsappMessage)
  const [popup, setPopup] = useState('hidden') // hidden | typing | message
  const [dismissed, setDismissed] = useState(popupClosed)

  useEffect(() => {
    if (dismissed || !href) return
    const t1 = setTimeout(() => setPopup('typing'), POPUP_DELAY)
    const t2 = setTimeout(() => setPopup('message'), POPUP_DELAY + TYPING_TIME)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [dismissed, href])

  const close = () => {
    setDismissed(true)
    setPopup('hidden')
    try {
      sessionStorage.setItem(POPUP_KEY, '1')
    } catch {
      /* storage unavailable */
    }
  }

  const showPopup = !dismissed && popup !== 'hidden'

  const button = (
    <>
      {!showPopup && (
        <span className="glass-float pointer-events-none hidden translate-x-2 rounded-full px-4 py-2 text-sm font-semibold text-navy opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
          Chat on WhatsApp
        </span>
      )}
      <span className="relative grid size-14 place-items-center sm:size-[60px]">
        <span className="wa-ring absolute inset-0 rounded-full bg-[#25D366]" aria-hidden="true" />
        <span className="wa-ring wa-ring-2 absolute inset-0 rounded-full bg-[#25D366]" aria-hidden="true" />
        {/* Coin: flips every 4s to a waving 👋 "Hi!" face and back */}
        <span className="relative block size-full transition-transform duration-300 [perspective:600px] group-hover:scale-105 group-active:scale-95">
          <span className="wa-coin wa-flip relative block size-full">
            <span className="wa-face absolute inset-0 grid place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.85),inset_0_1px_0_rgba(255,255,255,0.35)]">
              <WhatsAppIcon className="size-7 sm:size-[30px]" />
            </span>
            <span
              className="wa-face wa-back absolute inset-0 grid place-items-center rounded-full bg-white shadow-[0_14px_34px_-12px_rgba(7,26,61,0.45),inset_0_0_0_2.5px_#25D366,inset_0_0_0_4px_rgba(217,163,33,0.55)]"
              aria-hidden="true"
            >
              <span className="flex flex-col items-center leading-none">
                <span className="wa-hand text-[22px] sm:text-[24px]">👋</span>
                <span className="mt-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-navy">Hi!</span>
              </span>
            </span>
          </span>
        </span>
        {showPopup && (
          <span className="wa-badge absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-red-500 text-[0.65rem] font-bold text-white ring-2 ring-white" aria-hidden="true">
            1
          </span>
        )}
      </span>
    </>
  )

  const btnCls = 'group flex items-center gap-3 rounded-full focus-visible:outline-offset-4'

  return (
    <div className="wa-float fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {showPopup && (
        <div
          className="wa-pop relative w-[min(300px,calc(100vw-2.5rem))] overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_-18px_rgba(7,26,61,0.45)] ring-1 ring-navy/[0.06]"
          role="status"
          aria-live="polite"
        >
          {/* Header */}
          <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white">
              <LogoMark className="h-6 w-auto" />
              <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-[#25D366] ring-2 ring-[#075E54]" aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-semibold">CIT Property Developer</span>
              <span className="block text-xs text-white/75">{popup === 'typing' ? 'typing…' : 'WhatsApp'}</span>
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close WhatsApp message"
              className="ml-auto grid size-8 shrink-0 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Chat body */}
          <div className="bg-[#ECE5DD] px-4 py-4">
            {popup === 'typing' ? (
              <span className="inline-flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm" aria-label="typing">
                <span className="wa-dot size-2 rounded-full bg-slate/60" />
                <span className="wa-dot wa-dot-2 size-2 rounded-full bg-slate/60" />
                <span className="wa-dot wa-dot-3 size-2 rounded-full bg-slate/60" />
              </span>
            ) : (
              <p className="wa-msg max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm leading-relaxed text-ink shadow-sm">
                Hi there 👋
                <br />
                Interested in a villa at <strong className="font-semibold text-navy">Neerora Township</strong>? Chat with us on WhatsApp for details.
              </p>
            )}
          </div>

          {popup === 'message' && (
            <div className="bg-white p-3">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white transition hover:bg-[#1fb957]"
              >
                <WhatsAppIcon className="size-4" />
                Start Chat
              </a>
            </div>
          )}
        </div>
      )}

      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with CIT Property Developer on WhatsApp" className={btnCls} onClick={close}>
          {button}
        </a>
      ) : (
        <Link to="/contact" aria-label="Contact CIT Property Developer" className={btnCls}>
          {button}
        </Link>
      )}
    </div>
  )
}
