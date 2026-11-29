import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import Button from '../components/Button'
import BrochureButton from '../components/BrochureButton'
import { LogoMark } from '../components/Logo'
import { ease } from '../components/Reveal'
import { blurIn, blurOut, richMotion } from '../lib/motionPrefs'
import { images, neerora } from '../data/projects'
import heroImage from '../assets/home/hero-villa-pool.webp'
import { NO_MOTION } from '../lib/motionPrefs'

const lineAnim = (i) => ({
  initial: NO_MOTION ? false : { opacity: 0, y: richMotion ? 36 : 18, ...blurIn(14) },
  animate: { opacity: 1, y: 0, ...blurOut },
  transition: { duration: 1.2, ease, delay: 0.35 + i * 0.14 },
})

export default function HeroSection() {
  const { scrollY } = useScroll()
  // Parallax only on desktop — scroll-linked transforms flicker on mobile.
  const imgY = useTransform(scrollY, [0, 800], [0, richMotion ? 120 : 0])

  return (
    <section className="relative isolate flex min-h-[100svh] overflow-hidden bg-navy-deep" aria-label="Introduction">
      <motion.div className="absolute inset-0 -z-10" style={richMotion ? { y: imgY } : undefined}>
        <motion.img
          src={heroImage}
          alt="Contemporary villa with glass facades and an infinity pool at sunset, Neerora Township"
          fetchPriority="high"
          className={`${richMotion ? 'h-[110%]' : 'h-full'} w-full object-cover object-[55%_45%]`}
          initial={NO_MOTION ? false : (richMotion ? { scale: 1.12, opacity: 0 } : { opacity: 0 })}
          animate={richMotion ? { scale: 1, opacity: 1 } : { opacity: 1 }}
          transition={{ duration: richMotion ? 2.6 : 0.8, ease }}
        />
      </motion.div>
      {/* Cinematic grade */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-navy-deep/10" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/85 via-navy-deep/35 to-transparent" aria-hidden="true" />
      <div className="absolute -left-40 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-royal/30 max-lg:hidden blur-[120px]" aria-hidden="true" />

      <div className="container-x flex w-full flex-col justify-end pb-10 pt-32 sm:pb-14 lg:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              className="eyebrow text-gold-light"
              initial={NO_MOTION ? false : ({ opacity: 0, y: 12 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.2 }}
            >
              Residential · Commercial
            </motion.p>
            <h1 className="mt-5 font-serif text-[2.9rem] leading-[1.02] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.6rem]">
              <motion.span className="block" {...lineAnim(0)}>
                Building Spaces.
              </motion.span>
              <motion.span className="block italic text-white/95" {...lineAnim(1)}>
                Creating Better{' '}
                <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text not-italic text-transparent">Futures.</span>
              </motion.span>
            </h1>
            <motion.p
              className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
              initial={NO_MOTION ? false : ({ opacity: 0, y: 16 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.7 }}
            >
              CIT Property Developer brings thoughtful design, quality construction and modern living together to create spaces where families and businesses can thrive.
            </motion.p>
            <motion.div
              className="mt-9 flex flex-wrap gap-3"
              initial={NO_MOTION ? false : ({ opacity: 0, y: 16 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.85 }}
            >
              <Button to="/projects" size="lg" icon={ArrowRight}>
                Explore Our Projects
              </Button>
              <Button to="/contact" size="lg" variant="glass-dark">
                Contact Us
              </Button>
              <BrochureButton size="lg" variant="outline-light">
                Brochure
              </BrochureButton>
            </motion.div>
          </div>

          {/* Floating glass cards */}
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <motion.div
              className="glass-float flex items-center gap-4 rounded-3xl py-3.5 pl-3.5 pr-6"
              initial={NO_MOTION ? false : ({ opacity: 0, y: 24, scale: 0.96 })}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease, delay: 1.05 }}
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white shadow-[inset_0_0_0_1px_rgba(11,44,102,0.06)]">
                <LogoMark className="h-9 w-auto" />
              </span>
              <span>
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.2em] text-navy">CIT Property Developer</span>
                <span className="mt-1 block text-sm font-medium text-slate">Residential | Commercial</span>
              </span>
            </motion.div>

            <motion.div
              initial={NO_MOTION ? false : ({ opacity: 0, y: 24, scale: 0.96 })}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease, delay: 1.2 }}
            >
              <Link
                to={neerora.path}
                className="glass-dark group flex items-center gap-4 rounded-3xl p-3.5 pr-5 transition hover:bg-[rgba(7,26,61,0.6)]"
              >
                <img src={images.elevationArched} alt="" className="size-16 shrink-0 rounded-2xl object-cover" width="64" height="64" />
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold-light">Featured Project</span>
                  <span className="mt-0.5 block font-serif text-xl text-white">Neerora Township</span>
                  <span className="mt-0.5 flex items-center gap-1 text-xs text-white/70">
                    <MapPin className="size-3" aria-hidden="true" /> Guduvancherry
                  </span>
                </span>
                <ArrowUpRight className="ml-auto size-5 shrink-0 text-white/70 transition group-hover:text-white" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="mt-12 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/50 lg:flex"
          initial={NO_MOTION ? false : ({ opacity: 0 })}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          aria-hidden="true"
        >
          <span className="h-px w-10 bg-white/30" />
          Scroll to explore
          <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 2.4, repeat: 2, ease: 'easeInOut' }}>
            <ChevronDown className="size-4" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
