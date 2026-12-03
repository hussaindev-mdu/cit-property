import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import Logo, { NeeroraLink } from './Logo'
import Button from './Button'
import BrochureButton from './BrochureButton'
import { navLinks, siteConfig, telLink } from '../data/siteConfig'
import { NO_MOTION } from '../lib/motionPrefs'

/** Floating Liquid Glass navbar with an animated mobile panel. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to))
  const tel = telLink()

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 [transform:translateZ(0)] sm:px-5 sm:pt-4">
      <motion.nav
        aria-label="Primary"
        initial={NO_MOTION ? false : ({ y: -24, opacity: 0 })}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={`glass mx-auto flex max-w-[1320px] items-center justify-between gap-3 rounded-[22px] px-3 py-1.5 transition-[background-color,box-shadow] duration-500 sm:px-5 lg:rounded-[28px] lg:py-2 ${
          scrolled
            ? 'max-lg:!bg-white !bg-white/80 shadow-[0_12px_40px_-12px_rgba(7,26,61,0.25),inset_0_1px_0_rgba(255,255,255,0.8)]'
            : 'max-lg:!bg-white !bg-white/55'
        }`}
      >
        <Logo
          className={`h-14 transition-[height] duration-300 sm:h-16 ${scrolled ? 'lg:h-16 xl:h-[72px]' : 'lg:h-[84px] xl:h-[100px]'}`}
        />

        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={`relative rounded-full px-3 py-2 text-[0.9rem] font-semibold transition-colors xl:px-4 ${
                  isActive(l.to) ? 'text-navy' : 'text-navy/65 hover:text-navy'
                }`}
              >
                {isActive(l.to) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/90 shadow-[0_2px_10px_rgba(7,26,61,0.08),inset_0_1px_0_#fff]"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.55 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 xl:gap-4">
          <span className="hidden 2xl:inline-flex">
            <Button to="/contact" size="sm" icon={ArrowUpRight}>
              Enquire Now
            </Button>
          </span>
          <NeeroraLink
            className={`h-10 transition-[height] duration-300 sm:h-12 ${scrolled ? 'lg:h-11 xl:h-12' : 'lg:h-14 xl:h-[66px]'}`}
          />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-10 place-items-center rounded-full bg-navy text-white lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-navy-deep/40 backdrop-blur-sm lg:hidden"
              initial={NO_MOTION ? false : ({ opacity: 0 })}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="glass fixed inset-x-3 top-3 z-50 rounded-[32px] !bg-white/85 p-5 lg:hidden"
              initial={NO_MOTION ? false : ({ opacity: 0, y: -16, scale: 0.97 })}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo onClick={() => setOpen(false)} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid size-10 place-items-center rounded-full bg-navy/5 text-navy"
                  aria-label="Close menu"
                  autoFocus
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <motion.ul
                className="mt-6 space-y-1"
                initial={NO_MOTION ? false : 'hidden'}
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } } }}
              >
                {navLinks.map((l) => (
                  <motion.li key={l.to} variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}>
                    <NavLink
                      to={l.to}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold ${
                        isActive(l.to) ? 'bg-navy text-white' : 'text-navy hover:bg-navy/5'
                      }`}
                    >
                      {l.label}
                      {isActive(l.to) && <span className="size-1.5 rounded-full bg-gold-light" aria-hidden="true" />}
                    </NavLink>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-6 grid gap-2.5">
                <Button to="/contact" size="lg" icon={ArrowUpRight} className="w-full">
                  Enquire Now
                </Button>
                <BrochureButton size="lg" className="w-full" onClickCapture={() => setOpen(false)} />
                {tel && (
                  <Button href={tel} variant="outline" size="lg" iconLeft={Phone} className="w-full">
                    {siteConfig.contact.phone}
                  </Button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
