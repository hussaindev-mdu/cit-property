import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, Download, FileText, LoaderCircle, Lock, X } from 'lucide-react'
import GlassModal from './GlassModal'
import Button from './Button'
import { siteConfig } from '../data/siteConfig'
import { isValidEmail, isValidPhone, sendLead } from '../lib/leads'
import cover from '../assets/projects/neerora/brochure-cover.webp'
import { NO_MOTION } from '../lib/motionPrefs'

const STORAGE_KEY = 'cit-brochure-unlocked'
const empty = { name: '', phone: '', email: '', consent: true }

const brochureUrl = () => `${import.meta.env.BASE_URL}${siteConfig.brochure.file}`

function triggerDownload() {
  const a = document.createElement('a')
  a.href = brochureUrl()
  a.download = siteConfig.brochure.downloadName
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

const readUnlocked = () => {
  try {
    return Boolean(localStorage.getItem(STORAGE_KEY))
  } catch {
    return false
  }
}

/** Collects basic details, records the lead, then downloads the brochure. */
export default function BrochureModal({ open, onClose }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | done

  useEffect(() => {
    if (open) {
      setErrors({})
      setStatus(readUnlocked() ? 'done' : 'idle')
    }
  }, [open])

  const set = (k) => (e) => {
    const v = k === 'consent' ? e.target.checked : e.target.value
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (values.name.trim().length < 2) errs.name = 'Please enter your full name.'
    if (!values.phone.trim()) errs.phone = 'Please enter your phone number.'
    else if (!isValidPhone(values.phone)) errs.phone = 'Please enter a valid phone number.'
    if (!values.email.trim()) errs.email = 'Please enter your email address.'
    else if (!isValidEmail(values.email)) errs.email = 'Please enter a valid email address.'
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`bro-${Object.keys(errs)[0]}`)?.focus()
      return
    }

    setStatus('loading')
    try {
      await Promise.all([
        sendLead({
          name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          interest: 'Neerora Township',
          source: 'Brochure download',
          updatesConsent: values.consent,
        }),
        new Promise((r) => setTimeout(r, 600)),
      ])
    } catch {
      // Never block the visitor from the brochure because a lead failed to send.
    }
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* storage unavailable — fine */
    }
    setStatus('done')
    triggerDownload()
  }

  const inputCls = (err) =>
    `w-full rounded-2xl border bg-white px-4 py-3 text-[0.97rem] text-ink placeholder:text-slate/60 outline-none transition focus:ring-4 ${
      err ? 'border-red-400 focus:ring-red-100' : 'border-navy/10 focus:border-royal focus:ring-royal/10'
    }`

  const Err = ({ k }) =>
    errors[k] ? (
      <p id={`bro-${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
        <CircleAlert className="size-3.5" aria-hidden="true" /> {errors[k]}
      </p>
    ) : null

  return (
    <GlassModal open={open} onClose={onClose} label="Download the Neerora Township brochure">
      <div className="pointer-events-none relative flex h-full items-end justify-center p-0 sm:items-center sm:p-6">
        <motion.div
          className="glass-float pointer-events-auto relative grid max-h-[94svh] w-full max-w-3xl overflow-y-auto rounded-t-[32px] !bg-white/90 sm:rounded-[32px] md:grid-cols-5"
          initial={NO_MOTION ? false : ({ y: 40, opacity: 0, scale: 0.98 })}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 30, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            onClick={onClose}
            data-autofocus
            aria-label="Close"
            className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-navy/5 text-navy transition hover:bg-navy/10"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          {/* Brochure preview */}
          <div className="relative hidden flex-col justify-between gap-6 overflow-hidden rounded-l-[32px] bg-gradient-to-b from-[#eef4fb] to-navy p-6 md:col-span-2 md:flex">
            <img src={cover} alt="Neerora Township brochure cover" width="1226" height="1226" className="relative w-full rounded-2xl shadow-[0_24px_50px_-20px_rgba(7,26,61,0.5)]" />
            <div className="glass-dark relative rounded-2xl p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
                <FileText className="size-4" aria-hidden="true" /> Project Brochure
              </p>
              <p className="mt-1 text-sm text-white/80">{siteConfig.brochure.sizeLabel}</p>
            </div>
          </div>

          <div className="p-6 sm:p-8 md:col-span-3">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div key="done" role="status" initial={NO_MOTION ? false : ({ opacity: 0, y: 10 })} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-6 text-center sm:py-10">
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <CircleCheck className="size-8" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 font-serif text-3xl text-navy">Your brochure is ready</h2>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate">
                    The download should begin automatically. If it doesn't, use the button below.
                  </p>
                  <div className="mt-8 flex flex-col items-center gap-3">
                    <Button href={brochureUrl()} download={siteConfig.brochure.downloadName} external={false} iconLeft={Download} size="lg">
                      Download Brochure
                    </Button>
                    <a href={brochureUrl()} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-royal hover:underline">
                      Open in a new tab
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} initial={NO_MOTION ? false : ({ opacity: 0 })} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="eyebrow text-royal">Neerora Township</p>
                  <h2 className="mt-3 pr-10 font-serif text-3xl leading-tight text-navy sm:text-[2.1rem]">Download the Brochure</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    Share a few details to get the full brochure — villa types, floor plans, amenities, specifications and location.
                  </p>

                  <div className="mt-6 grid gap-4">
                    <div>
                      <label htmlFor="bro-name" className="mb-1.5 block text-sm font-semibold text-navy">Full Name</label>
                      <input id="bro-name" autoComplete="name" value={values.name} onChange={set('name')} className={inputCls(errors.name)} placeholder="Your full name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'bro-name-error' : undefined} />
                      <Err k="name" />
                    </div>
                    <div>
                      <label htmlFor="bro-phone" className="mb-1.5 block text-sm font-semibold text-navy">Phone Number</label>
                      <input id="bro-phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} className={inputCls(errors.phone)} placeholder="+91" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'bro-phone-error' : undefined} />
                      <Err k="phone" />
                    </div>
                    <div>
                      <label htmlFor="bro-email" className="mb-1.5 block text-sm font-semibold text-navy">Email</label>
                      <input id="bro-email" type="email" autoComplete="email" value={values.email} onChange={set('email')} className={inputCls(errors.email)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'bro-email-error' : undefined} />
                      <Err k="email" />
                    </div>
                    <label className="flex items-start gap-3 text-sm text-slate">
                      <input type="checkbox" checked={values.consent} onChange={set('consent')} className="mt-0.5 size-4 rounded accent-royal" />
                      I'd like CIT Property Developer to contact me about Neerora Township.
                    </label>
                  </div>

                  <Button type="submit" size="lg" className="mt-6 w-full" disabled={status === 'loading'} iconLeft={status === 'loading' ? undefined : Download} aria-busy={status === 'loading'}>
                    {status === 'loading' ? (
                      <span className="inline-flex items-center gap-2">
                        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Preparing…
                      </span>
                    ) : (
                      'Get the Brochure'
                    )}
                  </Button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate">
                    <Lock className="size-3" aria-hidden="true" /> Your details are only used to share project information.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </GlassModal>
  )
}
