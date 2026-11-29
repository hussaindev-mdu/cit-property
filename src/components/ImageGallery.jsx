import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import Lightbox from './Lightbox'
import { NO_MOTION } from '../lib/motionPrefs'

/**
 * Responsive masonry gallery with optional category filter and lightbox.
 * items: [{ src, alt, category?, w, h }]
 */
export default function ImageGallery({ items, filters = true }) {
  const categories = useMemo(() => ['All', ...new Set(items.map((i) => i.category).filter(Boolean))], [items])
  const [active, setActive] = useState('All')
  const [index, setIndex] = useState(null)
  const visible = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <div>
      {filters && categories.length > 2 && (
        <div role="tablist" aria-label="Filter gallery" className="glass mx-auto mb-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              type="button"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${
                active === c ? 'text-white' : 'text-navy/70 hover:text-navy'
              }`}
            >
              {active === c && (
                <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }} />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      )}

      <motion.ul layout className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <motion.li
              layout
              key={item.src}
              className="break-inside-avoid"
              initial={NO_MOTION ? false : ({ opacity: 0, scale: 0.96 })}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-3xl bg-mist text-left shadow-[var(--shadow-soft)]"
                aria-label={`View larger: ${item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.w}
                  height={item.h}
                  loading="lazy"
                  decoding="async"
                  className={`h-auto w-full transition-transform duration-700 ease-[var(--ease-glass)] group-hover:scale-[1.04] ${
                    item.category === 'Floor Plans' ? 'bg-white object-contain p-2' : 'object-cover'
                  }`}
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {item.category && (
                  <span className="glass-dark pointer-events-none absolute bottom-3 left-3 rounded-full px-3 py-1 text-[0.7rem] font-semibold text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {item.category}
                  </span>
                )}
                <span className="glass-float pointer-events-none absolute right-3 top-3 grid size-9 place-items-center rounded-full text-navy opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <Expand className="size-4" aria-hidden="true" />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox items={visible} index={index} onClose={() => setIndex(null)} onIndexChange={setIndex} />
    </div>
  )
}
