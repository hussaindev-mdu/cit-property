import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CircleAlert, CircleCheck, Clock, Download, LoaderCircle, Mail, MapPin, Navigation, Phone, Send } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import { NeeroraLogo } from '../components/Logo'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { useBrochure } from '../context/BrochureContext'
import Reveal, { Stagger, StaggerItem, ease } from '../components/Reveal'
import { images, neerora } from '../data/projects'
import { localities } from '../data/location'
import { amenityCount } from '../data/amenities'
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
  usePageMeta()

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
  const { openBrochure } = useBrochure()

  // Quick-contact cards: phone & email appear automatically once configured.
  const quick = [
    wa && { key: 'wa', icon: WhatsAppIcon, tone: 'wa', label: 'WhatsApp', value: contact.whatsappDisplay, note: 'Chat with our team', href: wa },
    tel && { key: 'tel', icon: Phone, label: 'Call Us', value: contact.phone, note: 'Speak to our team', href: tel },
    contact.email && { key: 'mail', icon: Mail, label: 'Email', value: contact.email, note: 'Write to us', href: `mailto:${contact.email}` },
    { key: 'bro', icon: Download, label: 'Project Brochure', value: 'Neerora Township', note: 'Download the PDF', onClick: openBrochure },
    { key: 'map', icon: Navigation, label: 'Visit the Site', value: 'Kannivakkam, Guduvancherry', note: 'Open in Google Maps', href: siteConfig.map.linkUrl },
  ].filter(Boolean)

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
      {/* ── Header ───────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-navy-deep pb-32 pt-36 sm:pb-36 lg:pb-44 lg:pt-44" aria-label="Contact CIT Property Developer">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: 'radial-gradient(55% 60% at 15% 20%, rgba(20,121,201,0.35), transparent 70%), radial-gradient(40% 50% at 95% 100%, rgba(217,163,33,0.14), transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" aria-hidden="true" />

        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.p className="eyebrow text-gold-light" initial={NO_MOTION ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              Contact Us
            </motion.p>
            <motion.h1
              className="mt-5 font-serif text-[2.6rem] leading-[1.05] tracking-[-0.015em] text-white sm:text-6xl lg:text-[4.4rem]"
              initial={NO_MOTION ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.1 }}
            >
              Let&rsquo;s Build Your
              <span className="block italic text-gold-light">Future Together.</span>
            </motion.h1>
            <motion.p
              className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
              initial={NO_MOTION ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.25 }}
            >
              Get in touch with CIT Property Developer to explore our residential and commercial developments. Ask about villas, floor plans or a visit to Neerora Township.
            </motion.p>
            {wa && (
              <motion.a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pl-2 pr-5 text-white transition hover:bg-white/10"
                initial={NO_MOTION ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.4 }}
              >
                <span className="grid size-10 place-items-center rounded-full bg-[#25D366]">
                  <WhatsAppIcon className="size-5" />
                </span>
                <span className="text-sm">
                  <span className="block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/55">WhatsApp</span>
                  <span className="font-semibold tracking-wide">{contact.whatsappDisplay}</span>
                </span>
              </motion.a>
            )}
          </div>

          <motion.figure
            className="relative mx-auto w-full max-w-md lg:col-span-5"
            initial={NO_MOTION ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.2 }}
          >
            <div className="overflow-hidden rounded-[32px] border border-white/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]">
              <img src={images.villaFamilyHd} alt="Family walking along the driveway of a Neerora Township villa" width="903" height="1400" className="aspect-[4/5] w-full object-cover object-[50%_60%]" />
            </div>
            <figcaption className="absolute -bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-2xl bg-white px-5 py-4 shadow-[0_20px_50px_-20px_rgba(7,26,61,0.6)]">
              <NeeroraLogo className="mx-auto h-auto w-full max-w-[240px]" />
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* ── Quick contact cards ─────────────────────────────── */}
      <section className="relative z-10 -mt-20 sm:-mt-24" aria-label="Ways to reach us">
        <div className="container-x">
          <Stagger className={`grid gap-3 sm:grid-cols-2 ${quick.length >= 5 ? 'lg:grid-cols-5' : quick.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {quick.map(({ key, icon: I, label, value, note, href, onClick, tone }) => {
              const inner = (
                <>
                  <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${tone === 'wa' ? 'bg-[#25D366] text-white' : 'bg-navy text-gold-light'}`}>
                    <I className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold">{label}</span>
                    <span className="mt-1 block truncate font-semibold text-navy">{value}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-sm text-slate">
                      {note} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </>
              )
              const cls = 'group flex h-full w-full items-center gap-4 rounded-[24px] border border-navy/[0.06] bg-white p-5 text-left shadow-[0_24px_60px_-30px_rgba(7,26,61,0.45)] transition hover:-translate-y-0.5 hover:border-royal/30'
              return (
                <StaggerItem key={key}>
                  {onClick ? (
                    <button type="button" onClick={onClick} aria-haspopup="dialog" className={cls}>{inner}</button>
                  ) : (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className={cls}>{inner}</a>
                  )}
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* ── Form + project card ─────────────────────────────── */}
      <section className="section-y bg-white" aria-label="Enquiry form">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          <Reveal className="rounded-[36px] border border-navy/[0.07] bg-mist/60 p-6 sm:p-10 lg:col-span-7">
            <p className="eyebrow text-royal">Enquiry</p>
            <h2 className="mt-3 font-serif text-3xl text-navy sm:text-4xl">Send Us a Message</h2>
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

          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal delay={0.1} className="overflow-hidden rounded-[36px] bg-navy text-white">
              <div className="relative">
                <img src={images.villaRowHd} alt="Neerora Township villas with classical facades" width="2077" height="1400" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" aria-hidden="true" />
              </div>
              <div className="-mt-10 p-7 pt-0 sm:p-8 sm:pt-0">
                <p className="relative text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold-light">Featured Project</p>
                <h3 className="relative mt-2 font-serif text-3xl">Neerora Township</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/65">
                  <MapPin className="size-4" aria-hidden="true" /> Guduvancherry · {neerora.category}
                </p>
                <dl className="mt-6 grid grid-cols-3 divide-x divide-white/10 rounded-2xl bg-white/5">
                  {[
                    ['Villas', neerora.villas.length],
                    ['Amenities', amenityCount],
                    ['BHK', '2 – 4'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col-reverse p-4 text-center">
                      <dt className="mt-0.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white/55">{k}</dt>
                      <dd className="font-serif text-2xl text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button to={neerora.path} variant="gold" size="sm" icon={ArrowUpRight}>
                    View Project
                  </Button>
                  <Button onClick={openBrochure} variant="outline-light" size="sm" iconLeft={Download}>
                    Brochure
                  </Button>
                </div>
              </div>
            </Reveal>

            {contact.offices.map((o, i) => (
              <Reveal key={o.label} delay={0.2 + i * 0.05} className="rounded-[28px] border border-navy/[0.07] bg-white p-7">
                <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">{o.label}</h3>
                <address className="mt-3 flex gap-3 not-italic leading-relaxed text-ink/85">
                  <MapPin className="mt-1 size-4 shrink-0 text-royal" aria-hidden="true" />
                  <span>{o.lines.map((l) => <span key={l} className="block">{l}</span>)}</span>
                </address>
                {i === 0 && contact.hours && (
                  <p className="mt-3 flex items-center gap-3 text-ink/85">
                    <Clock className="size-4 text-royal" aria-hidden="true" /> {contact.hours}
                  </p>
                )}
                {i === 0 && contact.googleProfile && (
                  <a href={contact.googleProfile} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:text-navy">
                    View on Google <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location ─────────────────────────────────────────── */}
      <section className="bg-white px-3 pb-3 sm:px-5 sm:pb-5" aria-label="Location map">
        <div className="relative overflow-hidden rounded-[36px] bg-mist">
          <div className="h-[420px] sm:h-[520px]">
            {siteConfig.map.embedUrl && (
              <iframe
                title="Map of the Neerora Township site office, Kannivakkam, Guduvancherry"
                src={siteConfig.map.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            )}
          </div>
          <div className="relative p-4 sm:absolute sm:right-8 sm:top-8 sm:w-[380px] sm:p-0">
            <div className="rounded-[28px] bg-white p-6 shadow-[0_30px_70px_-30px_rgba(7,26,61,0.5)] sm:p-7">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold">Find Us</p>
              <h2 className="mt-2 font-serif text-2xl text-navy">Neerora Township, Guduvancherry</h2>
              <ul className="mt-4 divide-y divide-navy/[0.06] text-sm">
                {localities.map((l) => (
                  <li key={l.name} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="text-ink/80">{l.name}</span>
                    <span className="shrink-0 font-semibold text-navy">{l.time}</span>
                  </li>
                ))}
              </ul>
              <Button href={siteConfig.map.linkUrl} size="sm" className="mt-5 w-full" icon={ArrowUpRight}>
                Open in Google Maps
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
