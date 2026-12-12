import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { FullLogo } from './Logo'
import { useBrochure } from '../context/BrochureContext'
import SocialIcon, { socialLabels } from './SocialIcons'
import { navLinks, siteConfig, telLink } from '../data/siteConfig'
import { projects } from '../data/projects'

export default function Footer() {
  const { contact, social } = siteConfig
  const { openBrochure } = useBrochure()
  const tel = telLink()
  const socials = Object.entries(social)
  const anySocial = socials.some(([, url]) => url)
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      {/* Decorative light */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-royal/25 max-lg:hidden blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-gold/10 max-lg:hidden blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden="true" />

      <div className="container-x relative pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block rounded-3xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]" aria-label="CIT Property Developer — home">
              <FullLogo className="h-28 w-auto" />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
              Thoughtfully designed residential and commercial spaces that combine modern architecture, quality construction and practical living.
            </p>
            <p className="mt-4 text-[0.7rem] font-bold uppercase leading-relaxed tracking-[0.18em] text-gold-light">
              <span className="block">Unlocking Your Future</span>
              <span className="block text-white/60">Residential <span className="text-gold">|</span> Commercial</span>
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">Explore</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/80 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">Projects</h2>
            <ul className="mt-5 space-y-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link to={p.path} className="group inline-flex items-center gap-1.5 text-sm text-white/80 transition hover:text-white">
                    {p.name}
                    <ArrowUpRight className="size-3.5 opacity-50 transition group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                  <p className="text-xs text-white/45">
                    {p.category} · {p.location}
                  </p>
                </li>
              ))}
              <li>
                <button type="button" onClick={openBrochure} aria-haspopup="dialog" className="text-sm font-semibold text-gold-light transition hover:text-white">
                  Download Brochure
                </button>
              </li>
              <li>
                <Link to="/projects/neerora-township?section=amenities" className="text-sm text-white/80 transition hover:text-white">Amenities</Link>
              </li>
              <li>
                <Link to="/location" className="text-sm text-white/80 transition hover:text-white">Location Highlights</Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">Contact</h2>
            <ul className="mt-5 space-y-3.5 text-sm text-white/80">
              {tel && (
                <li>
                  <a href={tel} className="inline-flex items-center gap-2.5 hover:text-white">
                    <Phone className="size-4 text-sky" aria-hidden="true" /> {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 break-all hover:text-white">
                    <Mail className="size-4 shrink-0 text-sky" aria-hidden="true" /> {contact.email}
                  </a>
                </li>
              )}
              {contact.offices.map((o) => (
                <li key={o.label} className="flex gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.66rem] font-bold uppercase tracking-[0.18em] text-white/45">{o.label}</span>
                    <address className="not-italic leading-relaxed">{o.lines.join(', ')}</address>
                  </span>
                </li>
              ))}
              <li>
                <Link to="/contact" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold-light">
                  Send an enquiry <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>

            <div className="mt-7 flex gap-2.5">
              {socials.map(([key, url]) =>
                url ? (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`CIT Property Developer on ${socialLabels[key]}`}
                    className="glass-dark grid size-10 place-items-center rounded-full text-white/85 transition hover:text-gold-light"
                  >
                    <SocialIcon name={key} />
                  </a>
                ) : anySocial ? null : (
                  <span
                    key={key}
                    title={`${socialLabels[key]} — coming soon`}
                    className="glass-dark grid size-10 place-items-center rounded-full text-white/35"
                  >
                    <SocialIcon name={key} />
                    <span className="sr-only">{socialLabels[key]} profile coming soon</span>
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} CIT Property Developer. All rights reserved.</p>
          <p>Images are artist's impressions. Plans and specifications are as per the project brochure.</p>
        </div>
      </div>
    </footer>
  )
}
