import { motion } from 'framer-motion'
import { ease } from './Reveal'
import { blurIn, blurOut, richMotion } from '../lib/motionPrefs'
import { NO_MOTION } from '../lib/motionPrefs'

/**
 * Inner-page hero: full-bleed image, navy gradient, serif headline.
 * `children` renders below the subheading (buttons, badges).
 * `aside` renders floating cards on the right (desktop) / below (mobile).
 */
export default function PageHero({ eyebrow, title, subtitle, image, imageAlt = '', children, aside, tall = false, position = 'center' }) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <section className={`relative isolate flex overflow-hidden bg-navy-deep ${tall ? 'min-h-[100svh]' : 'min-h-[78svh] lg:min-h-[84svh]'}`}>
      <motion.img
        src={image}
        alt={imageAlt}
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ objectPosition: position }}
        initial={NO_MOTION ? false : (richMotion ? { scale: 1.08, opacity: 0 } : { opacity: 0 })}
        animate={richMotion ? { scale: 1, opacity: 1 } : { opacity: 1 }}
        transition={{ duration: richMotion ? 2.2 : 0.8, ease }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/55 to-navy-deep/25" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/70 via-navy-deep/20 to-transparent" aria-hidden="true" />

      <div className="container-x flex w-full flex-col justify-end gap-10 pb-14 pt-32 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
        <div className="max-w-3xl">
          {eyebrow && (
            <motion.p
              className="eyebrow text-gold-light"
              initial={NO_MOTION ? false : ({ opacity: 0, y: 12 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.2 }}
            >
              {eyebrow}
            </motion.p>
          )}
          <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.04] tracking-[-0.015em] text-white sm:text-6xl lg:text-[4.6rem]">
            {lines.map((l, i) => (
              <motion.span
                key={i}
                className="block"
                initial={NO_MOTION ? false : ({ opacity: 0, y: richMotion ? 28 : 16, ...blurIn(12) })}
                animate={{ opacity: 1, y: 0, ...blurOut }}
                transition={{ duration: 1.1, ease, delay: 0.3 + i * 0.12 }}
              >
                {l}
              </motion.span>
            ))}
          </h1>
          {subtitle && (
            <motion.p
              className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
              initial={NO_MOTION ? false : ({ opacity: 0, y: 16 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.55 }}
            >
              {subtitle}
            </motion.p>
          )}
          {children && (
            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={NO_MOTION ? false : ({ opacity: 0, y: 16 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.7 }}
            >
              {children}
            </motion.div>
          )}
        </div>
        {aside && (
          <motion.div
            className="flex flex-wrap gap-3 lg:flex-col lg:items-end"
            initial={NO_MOTION ? false : ({ opacity: 0, y: 20 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.85 }}
          >
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  )
}
