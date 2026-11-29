import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import AmenityCard from '../components/AmenityCard'
import { Stagger } from '../components/Reveal'
import { amenityCategories } from '../data/amenities'
import { NO_MOTION } from '../lib/motionPrefs'

/** Category tabs + grouped amenity cards. */
export default function AmenitiesTabs() {
  const [active, setActive] = useState(amenityCategories[0].id)
  const cat = amenityCategories.find((c) => c.id === active)

  return (
    <div>
      <div role="tablist" aria-label="Amenity categories" className="glass mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5">
        {amenityCategories.map((c) => (
          <button
            key={c.id}
            id={`tab-${c.id}`}
            role="tab"
            type="button"
            aria-selected={active === c.id}
            aria-controls={`panel-${c.id}`}
            onClick={() => setActive(c.id)}
            className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 ${
              active === c.id ? 'text-white' : 'text-navy/70 hover:text-navy'
            }`}
          >
            {active === c.id && (
              <motion.span layoutId="amenity-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }} />
            )}
            <span className="relative">{c.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={cat.id}
          id={`panel-${cat.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${cat.id}`}
          initial={NO_MOTION ? false : ({ opacity: 0, y: 12 })}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <div className="mb-8 text-center">
            <h2 className="font-serif text-3xl text-navy sm:text-4xl">{cat.title}</h2>
            <p className="mt-2 text-slate">{cat.intro}</p>
          </div>
          <Stagger key={cat.id} className="grid gap-4 md:grid-cols-2" gap={0.07}>
            {cat.groups.map((g, i) => (
              <AmenityCard key={g.title} group={g} featured={i === 0} />
            ))}
          </Stagger>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
