import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, Clock, LoaderCircle, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { images } from '../data/projects'
import { enquiryOptions, siteConfig, telLink, whatsappLink } from '../data/siteConfig'
import { NO_MOTION } from '../lib/motionPrefs'

const empty = { name: '', phone: '', email: '', interest: '', message: '', company: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  const digits = v.phone.replace(/\D/g, '')
  if (!digits) e.phone = 'Please enter your phone number.'
  else if (digits.length < 10 || digits.length > 13 || !/^[+\d\s()-]+$/.test(v.phone)) e.phone = 'Please enter a valid phone number.'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (!v.interest) e.interest = 'Please choose what you are interested in.'
  if (v.message.length > 1500) e.message = 'Please keep your message under 1500 characters.'
  return e
}

const composeText = (v) =>
  [
    'New enquiry — CIT Property Developer website',
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    `Interested in: ${v.interest}`,
    v.message && `Message: ${v.message}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Sends via the configured endpoint, else hands off to WhatsApp or email. */
async function deliver(values) {
  const { form, contact } = siteConfig
  if (form.endpoint) {
    const res = await fetch(form.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...form.extraFields, ...values, source: 'Website enquiry' }),
    })
    if (!res.ok) throw new Error('send-failed')
    return 'sent'
  }
  const wa = whatsappLink(composeText(values))
  if (wa) {
    window.open(wa, '_blank', 'noopener,noreferrer')
    return 'whatsapp'
  }
  if (contact.email) {
    const subject = encodeURIComponent(`Enquiry: ${values.interest}`)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(composeText(values))}`
    return 'email'
  }
  throw new Error('not-configured')
}

const successCopy = {
  sent: 'Thank you. Your enquiry has been sent — our team will be in touch soon.',
  whatsapp: 'WhatsApp has opened with your enquiry. Please press send to reach our team.',
  email: 'Your email app has opened with your enquiry. Please press send to reach our team.',
}

function Field({ id, label, error, required, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy">
        {label} {required ? <span className="text-royal" aria-hidden="true">*</span> : <span className="font-normal text-slate">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-slate">{hint}</p>}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600"
            initial={NO_MOTION ? false : ({ opacity: 0, y: -4 })}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <CircleAlert className="size-3.5" aria-hidden="true" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (err) =>
  `w-full rounded-2xl border bg-white/80 px-4 py-3.5 text-[0.97rem] text-ink placeholder:text-slate/60 outline-none transition focus:bg-white focus:ring-4 ${
    err ? 'border-red-400 focus:ring-red-100' : 'border-navy/10 focus:border-royal focus:ring-royal/10'
  }`

export default function Contact() {
  usePageMeta({
    title: 'Contact Us',
    description: 'Get in touch with CIT Property Developer to explore Neerora Township and our residential and commercial developments.',
  })

  const [params] = useSearchParams()
  const presetInterest = enquiryOptions.includes(params.get('interest')) ? params.get('interest') : ''
  const presetVilla = params.get('villa')
  const [values, setValues] = useState({
    ...empty,
    interest: presetInterest,
    message: presetVilla ? `I'd like to know more about the ${presetVilla} at Neerora Township.` : '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [result, setResult] = useState('')

  const { contact } = siteConfig
  const tel = telLink()
  const wa = whatsappLink('Hello CIT Property Developer, I would like to know more about your projects.')

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.company) return // honeypot
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    setStatus('loading')
    try {
      const [mode] = await Promise.all([deliver(values), new Promise((r) => setTimeout(r, 700))])
      setResult(mode)
      setStatus('success')
      setValues({ ...empty })
    } catch (err) {
      setResult(err.message)
      setStatus('error')
    }
  }

  const aria = (k) => ({ 'aria-invalid': Boolean(errors[k]), 'aria-describedby': errors[k] ? `${k}-error` : undefined })

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={["Let's Build Your", 'Future Together.']}
        subtitle="Get in touch with CIT Property Developer to explore our residential and commercial developments."
        image={images.elevationColumns}
        imageAlt="Villa entrance with tall columns and warm evening lighting"
        position="50% 35%"
      />

      <section className="ambient section-y bg-mist" aria-label="Enquiry form and contact details">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          {/* Form */}
          <Reveal className="glass rounded-[36px] p-6 sm:p-10 lg:col-span-7">
            <h2 className="font-serif text-3xl text-navy sm:text-4xl">Send an Enquiry</h2>
            <p className="mt-2 text-slate">Share a few details and our team will get back to you.</p>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  role="status"
                  className="mt-10 rounded-[28px] bg-white p-8 text-center sm:p-12"
                  initial={NO_MOTION ? false : ({ opacity: 0, scale: 0.97 })}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <CircleCheck className="size-8" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-navy">Thank you!</h3>
                  <p className="mx-auto mt-2 max-w-sm leading-relaxed text-slate">{successCopy[result]}</p>
                  <Button variant="outline" className="mt-8" onClick={() => setStatus('idle')}>
                    Send another enquiry
                  </Button>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} className="mt-8 grid gap-5" initial={NO_MOTION ? false : ({ opacity: 0 })} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Full Name" error={errors.name} required>
                      <input id="name" name="name" autoComplete="name" value={values.name} onChange={set('name')} className={inputCls(errors.name)} placeholder="Your full name" {...aria('name')} />
                    </Field>
                    <Field id="phone" label="Phone Number" error={errors.phone} required>
                      <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} className={inputCls(errors.phone)} placeholder="+91" {...aria('phone')} />
                    </Field>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="email" label="Email" error={errors.email}>
                      <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} className={inputCls(errors.email)} placeholder="you@example.com" {...aria('email')} />
                    </Field>
                    <Field id="interest" label="Interested In" error={errors.interest} required>
                      <select id="interest" name="interest" value={values.interest} onChange={set('interest')} className={`${inputCls(errors.interest)} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%230B2C66%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10`} {...aria('interest')}>
                        <option value="" disabled>
                          Select an option
                        </option>
                        {enquiryOptions.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field id="message" label="Message" error={errors.message}>
                    <textarea id="message" name="message" rows={5} value={values.message} onChange={set('message')} className={`${inputCls(errors.message)} resize-y`} placeholder="Tell us what you're looking for" {...aria('message')} />
                  </Field>
                  {/* Honeypot — hidden from people */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set('company')} />
                  </div>

                  <AnimatePresence>
                    {status === 'error' && (
                      <motion.div
                        role="alert"
                        className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        initial={NO_MOTION ? false : ({ opacity: 0, y: -6 })}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <p>
                          {result === 'not-configured'
                            ? 'Online enquiries are not available just yet. Please reach out to CIT Property Developer directly — we apologise for the inconvenience.'
                            : 'Sorry, your enquiry could not be sent. Please check your connection and try again.'}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate">Fields marked * are required.</p>
                    <Button type="submit" size="lg" disabled={status === 'loading'} icon={status === 'loading' ? undefined : Send} aria-busy={status === 'loading'}>
                      {status === 'loading' ? (
                        <span className="inline-flex items-center gap-2">
                          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending…
                        </span>
                      ) : (
                        'Submit Enquiry'
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          {/* Details */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal delay={0.1} className="relative overflow-hidden rounded-[36px] bg-navy p-8 text-white sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-royal/40 max-lg:hidden blur-[70px]" aria-hidden="true" />
              <h2 className="relative font-serif text-3xl">Talk to Us</h2>
              <p className="relative mt-2 text-white/65">We'd be glad to help with Neerora Township and our residential and commercial developments.</p>
              <ul className="relative mt-8 space-y-4">
                {tel && (
                  <li>
                    <a href={tel} className="flex items-center gap-4 rounded-2xl p-1 hover:text-gold-light">
                      <span className="glass-dark grid size-11 place-items-center rounded-2xl"><Phone className="size-5" aria-hidden="true" /></span>
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`} className="flex items-center gap-4 break-all rounded-2xl p-1 hover:text-gold-light">
                      <span className="glass-dark grid size-11 shrink-0 place-items-center rounded-2xl"><Mail className="size-5" aria-hidden="true" /></span>
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.address.length > 0 && (
                  <li className="flex items-start gap-4 p-1">
                    <span className="glass-dark grid size-11 shrink-0 place-items-center rounded-2xl"><MapPin className="size-5" aria-hidden="true" /></span>
                    <address className="not-italic leading-relaxed text-white/85">{contact.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
                  </li>
                )}
                {contact.hours && (
                  <li className="flex items-center gap-4 p-1 text-white/85">
                    <span className="glass-dark grid size-11 place-items-center rounded-2xl"><Clock className="size-5" aria-hidden="true" /></span>
                    {contact.hours}
                  </li>
                )}
                <li className="flex items-center gap-4 p-1 text-white/85">
                  <span className="glass-dark grid size-11 shrink-0 place-items-center rounded-2xl"><MapPin className="size-5" aria-hidden="true" /></span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.18em] text-gold-light">Featured Project</span>
                    Neerora Township, Guduvancherry
                  </span>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="glass rounded-[32px] p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#25D366] text-white">
                <MessageCircle className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-navy">Chat on WhatsApp</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">Prefer messaging? Reach our team directly on WhatsApp for quick answers.</p>
              <div className="mt-6">
                {wa ? (
                  <Button href={wa} iconLeft={MessageCircle} className="!bg-[#25D366] hover:!bg-[#1fb957]">
                    Start WhatsApp Chat
                  </Button>
                ) : (
                  <p className="rounded-2xl bg-white/70 px-4 py-3 text-sm text-slate">WhatsApp chat will be available soon.</p>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
