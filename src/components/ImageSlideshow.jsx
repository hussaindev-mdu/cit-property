import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Automatic slideshow: one large photo at a time, advancing on its own.
 * - Crossfade on desktop; instant change on phones (no-animation mode).
 * - Keeps running under the mouse; only waits while it is off-screen, the tab
 *   is hidden, or a keyboard user has focus inside it.
 * - Dots show the position (and can be used); phones can also swipe.
 *
 * slides: [{ src, alt, title, w, h }]
 */
export default function ImageSlideshow({ slides, label = 'Project photos', interval = 4500 }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const rootRef = useRef(null)
  const startX = useRef(null)
  const count = slides.length

  const go = useCallback((i) => setActive((i + count) % count), [count])
  const next = useCallback(() => setActive((a) => (a + 1) % count), [count])
  const prev = useCallback(() => setActive((a) => (a - 1 + count) % count), [count])

  // Only auto-advance while on screen.
  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !inView) return
    const t = setInterval(() => {
      if (!document.hidden) next()
    }, interval)
    return () => clearInterval(t)
  }, [paused, inView, interval, next, active])

  const onPointerDown = (e) => {
    startX.current = e.clientX
  }
  const onPointerUp = (e) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 45) (dx < 0 ? next : prev)()
  }

  const current = slides[active]
  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="container-x"
      onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="relative aspect-[16/10] touch-pan-y select-none overflow-hidden rounded-[28px] bg-navy-deep shadow-[0_40px_90px_-40px_rgba(7,26,61,0.55)] sm:aspect-[2/1] sm:rounded-[36px]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {slides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={i === active ? s.alt : ''}
            aria-hidden={i !== active || undefined}
            width={s.w}
            height={s.h}
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ease-[var(--ease-glass)] ${
              i === active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/25 to-transparent px-5 pb-5 pt-16 sm:px-10 sm:pb-8">
          <div className="flex items-end justify-between gap-4">
            <p className="font-serif text-xl text-white sm:text-3xl">
              {current.title}
            </p>
            <p className="shrink-0 text-xs font-semibold tracking-[0.2em] text-white/70 sm:text-sm">
              {pad(active + 1)} <span className="text-white/40">/ {pad(count)}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="mt-5 flex justify-center gap-2" role="group" aria-label="Choose a photo">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show photo ${i + 1}: ${s.title}`}
            aria-current={i === active || undefined}
            className="grid h-6 place-items-center px-0.5"
          >
            <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-navy' : 'w-1.5 bg-navy/25 hover:bg-navy/45'}`} />
          </button>
        ))}
      </div>
    </div>
  )
}
