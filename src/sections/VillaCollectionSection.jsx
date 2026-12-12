import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Layers, ZoomIn } from 'lucide-react'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'
import Reveal, { RevealImage } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { images, neerora } from '../data/projects'
import { blurIn, blurOut } from '../lib/motionPrefs'
import { NO_MOTION } from '../lib/motionPrefs'

export default function VillaCollectionSection() {
  const { villas } = neerora
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(null)
  const villa = villas[active]
  const planItems = villas.map((v) => ({
    src: v.plan,
    alt: `${v.name} — ${v.planLabel}`,
    caption: `${v.name} · ${v.planLabel} · ${v.details.map((d) => `${d.label}: ${d.value}`).join(' · ')}`,
  }))

  return (
    <section id="villas" className="section-y scroll-mt-24 bg-white" aria-labelledby="villas-heading">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="The Villa Collection"
              title="A Home to Call Your Own"
              description={`Distinctive elevations, thoughtful details and welcoming spaces. Explore the ${villas.length} villa types at Neerora Township.`}
            />
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            <RevealImage src={images.elevationArched} alt="Villa elevation with arched windows and carved main door" width={512} height={740} className="aspect-[4/5] rounded-[24px]" />
            <RevealImage src={images.elevationColumns} alt="Villa elevation with tall columns and lit balconies" width={432} height={728} className="aspect-[4/5] rounded-[24px]" />
          </div>
        </div>

        {/* Villa selector */}
        <Reveal className="mt-16">
          <div role="tablist" aria-label="Villa types" className="glass mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5">
            {villas.map((v, i) => (
              <button
                key={v.id}
                id={`villa-tab-${v.id}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls="villa-panel"
                onClick={() => setActive(i)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:px-7 ${
                  active === i ? 'text-white' : 'text-navy/70 hover:text-navy'
                }`}
              >
                {active === i && (
                  <motion.span layoutId="villa-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }} />
                )}
                <span className="relative">{v.name}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div id="villa-panel" role="tabpanel" aria-labelledby={`villa-tab-${villa.id}`} className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={villa.id}
              initial={NO_MOTION ? false : ({ opacity: 0, y: 16, ...blurIn(6) })}
              animate={{ opacity: 1, y: 0, ...blurOut }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightbox(active)}
                className="group relative overflow-hidden rounded-[32px] border border-navy/[0.07] bg-white p-3 text-left shadow-[var(--shadow-soft)] sm:p-5 lg:col-span-8"
                aria-label={`Open ${villa.name} floor plan in full screen viewer`}
              >
                <img
                  src={villa.plan}
                  alt={`${villa.name} ${villa.planLabel}`}
                  width={villa.planSize.w}
                  height={villa.planSize.h}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
                <span className="glass-float absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-navy transition group-hover:bg-white">
                  <ZoomIn className="size-4" aria-hidden="true" /> View & zoom
                </span>
              </button>

              <div className="flex flex-col gap-4 lg:col-span-4">
                <div className="rounded-[32px] bg-navy p-7 text-white">
                  {villa.elevation && (
                    <img
                      src={villa.elevation}
                      alt={`${villa.name} elevation`}
                      width="1400"
                      height="1400"
                      loading="lazy"
                      className="mb-6 aspect-[4/3] w-full rounded-[20px] object-cover object-top"
                    />
                  )}
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold-light">{villa.planLabel}</p>
                  <h3 className="mt-2 font-serif text-4xl">{villa.name}</h3>
                  <dl className="mt-6 divide-y divide-white/10">
                    {villa.details.map((d) => (
                      <div key={d.label} className="flex items-start justify-between gap-6 py-3">
                        <dt className="text-sm text-white/60">{d.label}</dt>
                        <dd className="text-right text-sm font-semibold">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="glass-blue rounded-[28px] p-6">
                  <p className="flex items-center gap-2 text-sm font-bold text-navy">
                    <Layers className="size-4 text-royal" aria-hidden="true" /> Plans included
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {villa.levels.map((l) => (
                      <li key={l} className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-navy">
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button to={`/contact?interest=Neerora%20Township&villa=${encodeURIComponent(villa.name)}`} icon={ArrowUpRight} className="w-full">
                  Enquire about {villa.name}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
          <p className="mt-5 text-center text-xs text-slate">
            Floor plans and details are reproduced from the Neerora Township brochure. Images are artist's impressions.
          </p>
        </div>
      </div>

      <Lightbox items={planItems} index={lightbox} onClose={() => setLightbox(null)} onIndexChange={setLightbox} />
    </section>
  )
}
