import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'
import { siteConfig, telLink } from '../data/siteConfig'
import host from '../assets/home/campaign/host-villa-49-lakhs.webp'
import budget from '../assets/home/campaign/budget-fit-49-lakhs.webp'
import neeroraStill from '../assets/home/campaign/neerora-guduvancherry.webp'
import family from '../assets/home/campaign/villa-plus-car-family.webp'
import offer from '../assets/home/campaign/villa-plus-car-offer.webp'

const stills = [
  { src: host, w: 1220, h: 671, caption: '2 BHK Independent Villa · ₹49 Lakhs', alt: 'Campaign still: presenter introducing the 2 BHK Independent Villa at 49 Lakhs, Neerora Township, Guduvancherry' },
  { src: budget, w: 1220, h: 687, caption: 'Budget fit. Family set. Lifestyle upgrade.', alt: 'Campaign still: "Your budget fits, your family is set, your lifestyle upgrades" — 2 BHK Independent Villa at 49 Lakhs' },
  { src: neeroraStill, w: 1220, h: 694, caption: 'Neerora Township · Guduvancherry', alt: 'Campaign still at Neerora Township, Guduvancherry — 2 BHK Independent Villa at 49 Lakhs' },
  { src: family, w: 1220, h: 686, caption: '₹5 Lakhs · Independent Villa + Car', alt: 'Campaign still: three presenters announcing an independent villa plus a car for 5 Lakhs, bookings on 96 003 270 70' },
  { src: offer, w: 1220, h: 687, caption: 'Villa + Car offer · Coming soon', alt: 'Campaign still: independent villa plus car for 5 Lakhs, coming soon, T&C apply' },
]

const SPEED = 42 // px per second
const RESUME_AFTER = 2500 // ms after a touch / arrow press

/**
 * Horizontally scrolling strip of campaign stills.
 * Auto-scrolls by moving `scrollLeft` (not a CSS animation), so it runs on
 * phones too, where the site switches CSS animations off, and visitors
 * can still swipe or scroll it by hand. It pauses on hover, focus, touch,
 * while the viewer is open and while off screen.
 */
export default function CampaignMarqueeSection() {
  const trackRef = useRef(null)
  const pos = useRef(0)
  const holds = useRef(new Set())
  const resumeTimer = useRef(0)
  const [viewer, setViewer] = useState(null)

  const hold = useCallback((k) => holds.current.add(k), [])
  const release = useCallback((k) => holds.current.delete(k), [])
  const holdFor = useCallback((ms) => {
    holds.current.add('timed')
    clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => holds.current.delete('timed'), ms)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? release('offscreen') : hold('offscreen')))
    io.observe(el)

    let raf = 0
    let last = performance.now()
    const tick = (now) => {
      const dt = Math.min(now - last, 64)
      last = now
      const half = el.scrollWidth / 2
      if (holds.current.size === 0 && half > el.clientWidth) {
        pos.current += (SPEED * dt) / 1000
        if (pos.current >= half) pos.current -= half
        el.scrollLeft = pos.current
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      clearTimeout(resumeTimer.current)
    }
  }, [hold, release])

  // Pick up from wherever the visitor scrolled to.
  const onScroll = () => {
    if (holds.current.size) pos.current = trackRef.current.scrollLeft
  }

  const step = (dir) => {
    const el = trackRef.current
    const card = el.querySelector('figure')
    holdFor(RESUME_AFTER)
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 20 : 400), behavior: 'smooth' })
  }

  const openViewer = (i) => {
    hold('viewer')
    setViewer(i)
  }
  const closeViewer = () => {
    release('viewer')
    setViewer(null)
  }

  const tel = telLink()

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep py-20 lg:py-28" aria-labelledby="campaign-heading">
      <div className="absolute -right-32 top-0 -z-10 h-96 w-96 rounded-full bg-royal/30 max-lg:hidden blur-[120px]" aria-hidden="true" />

      <div className="container-x flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-light">Now Booking · Neerora Township</p>
          <h2 id="campaign-heading" className="mt-4 font-serif text-[2.1rem] leading-[1.1] tracking-[-0.01em] text-white text-balance sm:text-5xl lg:text-[3.2rem]">
            2 BHK Independent Villas <span className="text-gold-light">at ₹49 Lakhs.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Our new campaign is on air. An independent villa plus a car for ₹5 Lakhs is coming soon (T&amp;C apply).
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button to="/contact?interest=Neerora%20Township" variant="gold" icon={ArrowUpRight}>
            Enquire Now
          </Button>
          {tel && (
            <Button href={tel} variant="outline-light" iconLeft={Phone}>
              {siteConfig.contact.phone}
            </Button>
          )}
        </div>
      </div>

      <div
        className="relative mt-12 lg:mt-14"
        onPointerEnter={(e) => e.pointerType === 'mouse' && hold('hover')}
        onPointerLeave={(e) => e.pointerType === 'mouse' && release('hover')}
        onTouchStart={() => hold('touch')}
        onTouchEnd={() => {
          release('touch')
          holdFor(RESUME_AFTER)
        }}
        onFocus={() => hold('focus')}
        onBlur={() => release('focus')}
      >
        <div
          ref={trackRef}
          onScroll={onScroll}
          onWheel={() => holdFor(RESUME_AFTER)}
          className="no-scrollbar flex gap-5 overflow-x-auto overscroll-x-contain px-4 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] sm:px-6"
          role="region"
          aria-label="Campaign stills, scrolls horizontally"
        >
          {[0, 1].map((copy) =>
            stills.map((s, i) => (
              <figure key={`${copy}-${i}`} className="shrink-0" aria-hidden={copy === 1 || undefined}>
                <button
                  type="button"
                  onClick={() => openViewer(i)}
                  tabIndex={copy === 1 ? -1 : 0}
                  className="group block overflow-hidden rounded-[24px] ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                  aria-label={`View full screen: ${s.caption}`}
                >
                  <img
                    src={s.src}
                    alt={copy === 1 ? '' : s.alt}
                    width={s.w}
                    height={s.h}
                    loading={i < 2 && copy === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable="false"
                    className="h-[210px] w-auto max-w-none object-cover transition duration-500 group-hover:scale-[1.03] sm:h-[300px] lg:h-[380px]"
                  />
                </button>
                <figcaption className="mt-3 px-1 text-sm font-semibold text-white/75">{s.caption}</figcaption>
              </figure>
            )),
          )}
        </div>

        <div className="container-x mt-6 hidden justify-end gap-2 lg:flex">
          <button type="button" onClick={() => step(-1)} aria-label="Previous stills" className="glass-dark grid size-11 place-items-center rounded-full text-white transition hover:bg-white/20">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next stills" className="glass-dark grid size-11 place-items-center rounded-full text-white transition hover:bg-white/20">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Lightbox items={stills} index={viewer} onClose={closeViewer} onIndexChange={setViewer} />
    </section>
  )
}
