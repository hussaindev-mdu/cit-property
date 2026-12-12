import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Home, MapPin } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import BrochureButton from '../components/BrochureButton'
import brochureCover from '../assets/projects/neerora/brochure-cover.webp'
import { FileText } from 'lucide-react'
import GlassInfoCard from '../components/GlassInfoCard'
import Icon from '../components/Icon'
import ImageGallery from '../components/ImageGallery'
import PageHero from '../components/PageHero'
import Reveal, { RevealImage, Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import VillaCollectionSection from '../sections/VillaCollectionSection'
import SpecificationsSection from '../sections/SpecificationsSection'
import CtaSection from '../sections/CtaSection'
import SlideshowSection from '../sections/SlideshowSection'
import AmenitiesTabs from '../sections/AmenitiesTabs'
import ProjectLocationSection from '../sections/ProjectLocationSection'
import { images, slideshows, neerora } from '../data/projects'
import { amenityCount } from '../data/amenities'
import { localities } from '../data/location'
import { amenityCategories } from '../data/amenities'

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export default function NeeroraTownship() {
  usePageMeta({
    title: 'Neerora Township, Guduvancherry — Premium Villa Community',
    description:
      'Neerora Township by CIT Property Developer: a premium villa community at Guduvancherry with Classic Villa, Model IV and Premium Villa floor plans, amenities and specifications.',
    image: images.villaRowDay,
  })

  // Deep links such as ?section=amenities jump to that part of the page
  // (runs after the layout's scroll-to-top).
  const [params] = useSearchParams()
  const section = params.get('section')
  useEffect(() => {
    if (!section) return
    const t = setTimeout(() => {
      const el = document.getElementById(section)
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: 'auto' })
    }, 80)
    return () => clearTimeout(t)
  }, [section])

  return (
    <>
      <PageHero
        tall
        eyebrow="Neerora Township · Guduvancherry"
        title={['Your New Chapter', 'Begins Here.']}
        subtitle="A premium villa community at Guduvancherry designed for contemporary living, comfort and convenience."
        image={images.aerialSunset}
        imageAlt="Aerial view of Neerora Township at sunset, set between two lakes beside the main road"
        aside={
          <>
            <GlassInfoCard icon={Home} eyebrow="Project Type" title="Premium Villa Community" />
            <GlassInfoCard icon={MapPin} eyebrow="Location" title="Guduvancherry" tone="dark" />
          </>
        }
      >
        <Button size="lg" onClick={() => scrollToId('villas')} icon={ArrowDown}>
          Explore Villas
        </Button>
        <Button to="/contact?interest=Neerora%20Township" size="lg" variant="glass-dark" icon={ArrowUpRight}>
          Enquire Now
        </Button>
        <BrochureButton size="lg" variant="outline-light">
          Brochure
        </BrochureButton>
      </PageHero>

      <SlideshowSection
        eyebrow="Project Gallery"
        title="Neerora Township in Pictures"
        description="Villa elevations, streetscapes and community spaces. Tap any image to view it full screen."
        slides={slideshows.project}
        className="bg-mist"
      />

      {/* Introduction */}
      <section className="ambient section-y bg-white" aria-label="Introduction">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="A thoughtfully planned villa community" title="A New Level of Fine Living" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-slate">
                Welcome to Neerora Township, where contemporary architecture meets the comfort of a thoughtfully planned neighbourhood. Discover elegant villas, generous spaces and a setting designed around the everyday needs of modern families.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-2">
              {neerora.highlights.map((h) => (
                <span key={h} className="rounded-full border border-navy/10 px-4 py-2 text-sm font-semibold text-navy">
                  {h}
                </span>
              ))}
            </Reveal>
          </div>
          <div className="relative lg:col-span-7">
            <RevealImage
              src={images.villaRowHd}
              alt="Three Neerora Township villas with arched windows and wrought-iron balconies"
              width={2077}
              height={1400}
              className="aspect-[4/3] rounded-[32px] shadow-[0_40px_90px_-40px_rgba(7,26,61,0.5)]"
            />
            <Reveal delay={0.3} className="absolute -bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-72">
              <div className="glass-float rounded-3xl p-5">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold">At a glance</p>
                <ul className="mt-3 space-y-1.5 text-sm text-navy">
                  <li>3 villa types</li>
                  <li>{amenityCount} listed amenities</li>
                  <li>Club House & community spaces</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Project details at a glance */}
      <section className="section-y bg-white pt-8 lg:pt-12" aria-label="Project details">
        <div className="container-x">
          <SectionHeading eyebrow="Project Details" title="Neerora Township at a Glance" />
          <Reveal className="mt-10 overflow-hidden rounded-[32px] border border-navy/[0.07]">
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {[
                ['Project', 'Neerora Township'],
                ['Developer', 'CIT Property Developer'],
                ['Location', 'Guduvancherry, Tamil Nadu'],
                ['Project Type', 'Premium Villa Community'],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-r border-navy/[0.07] bg-white p-4 sm:p-6">
                  <dt className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">{k}</dt>
                  <dd className="mt-2 text-sm font-semibold text-navy sm:text-base">{v}</dd>
                </div>
              ))}
            </dl>
            {/* Phones: one card per villa */}
            <ul className="divide-y divide-navy/[0.07] bg-mist/60 sm:hidden">
              {neerora.villas.map((v) => (
                <li key={v.id} className="p-4">
                  <p className="font-serif text-xl text-navy">{v.name}</p>
                  <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                    {v.details.map((d) => (
                      <div key={d.label}>
                        <dt className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-slate">{d.label === 'Buildup Area' ? 'Build Up Area' : d.label}</dt>
                        <dd className="text-ink/85">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
            <div className="hidden overflow-x-auto bg-mist/60 sm:block">
              <table className="w-full min-w-[560px] text-left text-sm">
                <caption className="sr-only">Villa types at Neerora Township, as listed in the brochure</caption>
                <thead>
                  <tr className="text-[0.68rem] uppercase tracking-[0.18em] text-slate">
                    <th scope="col" className="px-6 py-4 font-bold">Villa</th>
                    {neerora.villas[0].details.map((d) => (
                      <th key={d.label} scope="col" className="px-6 py-4 font-bold">{d.label === 'Buildup Area' ? 'Build Up Area' : d.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/[0.07]">
                  {neerora.villas.map((v) => (
                    <tr key={v.id} className="bg-white/70">
                      <th scope="row" className="px-6 py-4 font-serif text-lg font-medium text-navy">{v.name}</th>
                      {v.details.map((d) => (
                        <td key={d.label} className="px-6 py-4 text-ink/85">{d.value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-4 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate">
                {amenityCount} amenities across {amenityCategories.length} categories · Club House · Specifications as per the brochure
              </p>
              <BrochureButton size="sm">Download Full Brochure</BrochureButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contemporary living */}
      <section className="section-y bg-mist" aria-label="Contemporary living">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="order-2 grid grid-cols-2 gap-3 sm:gap-4 lg:order-1 lg:col-span-6">
            <RevealImage src={images.communityLane} alt="Villas lining a landscaped residential lane" width={636} height={800} className="aspect-[3/4] rounded-[28px]" />
            <RevealImage src={images.villaStreetFamily} alt="Family strolling past modern villas" width={512} height={768} className="mt-10 aspect-[3/4] rounded-[28px]" />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading eyebrow="Modern villas for comfort, light and everyday ease" title="Experience Contemporary Living" />
            <Reveal delay={0.1} className="mt-6 space-y-4 leading-relaxed text-slate sm:text-lg">
              <p>Discover a perfect blend of style, comfort and convenience with beautifully designed modern villas at Guduvancherry.</p>
              <p>Each villa is crafted with sleek architectural design, spacious layouts and premium finishes.</p>
              <p>Set in a serene environment, these villas offer private outdoor spaces, landscaped surroundings and an elegant community ambiance.</p>
              <p>With thoughtfully planned interiors, abundant natural light and modern design elements, every villa ensures a comfortable lifestyle experience.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-y bg-white" aria-label="Project features">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Project Features" title="Designed for Everyday Living" />
          <Stagger className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
            {neerora.features.map((f, i) => (
              <StaggerItem
                key={f.title}
                className={`rounded-[26px] p-6 ${i === 0 ? 'bg-navy text-white sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:flex lg:flex-col lg:justify-end' : 'border border-navy/[0.07] bg-white'}`}
              >
                <span className={`grid size-11 place-items-center rounded-2xl ${i === 0 ? 'bg-white/10 text-gold-light' : 'bg-mist text-royal'}`}>
                  <Icon name={f.icon} className="size-5" />
                </span>
                <h3 className={`mt-5 font-bold ${i === 0 ? 'font-serif text-2xl font-medium lg:text-3xl' : 'text-navy'}`}>{f.title}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${i === 0 ? 'text-white/70' : 'text-slate'}`}>{f.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <VillaCollectionSection />

      {/* Community / club house */}
      <section className="relative isolate overflow-hidden bg-navy-deep" aria-label="Community living">
        <img src={images.clubHouse} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/80 to-navy-deep/30" aria-hidden="true" />
        <div className="container-x section-y grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              tone="light"
              eyebrow="Community Living"
              title="Where Elegance Meets Lifestyle"
              description="Spaces that bring neighbours together — anchored by The Neerora Township Club House, with outdoor, indoor and lifestyle amenities across the community."
            />
            <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
              <Button onClick={() => scrollToId('amenities')} variant="gold" icon={ArrowDown}>
                View All Amenities
              </Button>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-6">
            <figure className="glass-dark rounded-[30px] p-2.5">
              <img src={images.clubHouse} alt="The Neerora Township Club House" width="1260" height="738" loading="lazy" className="aspect-[16/10] w-full rounded-[22px] object-cover" />
              <figcaption className="px-3 pb-1.5 pt-3 font-serif text-lg italic text-white/85">The Neerora Township Club House</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Complete amenities list — brochure p.7 */}
      <section id="amenities" className="ambient section-y scroll-mt-24 bg-mist" aria-label="Amenities">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Amenities"
            title="Spaces That Bring Neighbours Together"
            description="Outdoor, indoor and lifestyle facilities at Neerora Township."
            className="mb-12"
          />
          <Reveal className="mb-12">
            <img
              src={images.amenitiesCollage}
              alt="25+ world class amenities at Neerora Township: gym, lawns, pickleball and tennis courts, children's play area, meditation deck, gardens and cricket nets"
              width="1220"
              height="687"
              loading="lazy"
              decoding="async"
              className="w-full rounded-[32px] shadow-[0_40px_90px_-40px_rgba(7,26,61,0.45)]"
            />
          </Reveal>
          <AmenitiesTabs />
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="section-y scroll-mt-24 bg-white" aria-label="Villa elevations and gallery">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Villa Elevations & Gallery"
            title="Designed for Modern Living"
            description="A closer look at the villa architecture, the community streetscape and the plans."
          />
          <div className="mt-12">
            <ImageGallery items={neerora.gallery} />
          </div>
        </div>
      </section>

      <SpecificationsSection />

      <ProjectLocationSection />

      {/* Brochure download */}
      <section className="bg-white pb-20 lg:pb-28" aria-label="Project brochure">
        <div className="container-x">
          <Reveal className="relative grid overflow-hidden rounded-[36px] bg-navy-deep md:grid-cols-12">
            <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-royal/35 max-lg:hidden blur-[100px]" aria-hidden="true" />
            <div className="relative p-8 sm:p-12 md:col-span-7 lg:p-16">
              <p className="eyebrow text-gold-light">Project Brochure</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">Take Neerora Township With You</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-white/70">
                The complete brochure — villa collection, floor plans, amenities, specifications, keyplan and location highlights — in one PDF.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {['3 villa types', 'Floor plans', 'Amenities', 'Specifications', 'Keyplan'].map((t) => (
                  <li key={t} className="glass-dark rounded-full px-3.5 py-1.5 text-xs font-semibold text-white/85">{t}</li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <BrochureButton variant="gold" size="lg" />
                <span className="flex items-center gap-2 text-sm text-white/55">
                  <FileText className="size-4" aria-hidden="true" /> PDF · 17 pages
                </span>
              </div>
            </div>
            <div className="relative hidden items-center justify-center p-10 md:col-span-5 md:flex">
              <motion.img
                src={brochureCover}
                alt="Cover of the Neerora Township brochure"
                width="1226"
                height="1226"
                loading="lazy"
                className="w-full max-w-xs rotate-3 rounded-2xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
                whileHover={{ rotate: 0, scale: 1.02 }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection title="Your New Chapter Begins Here." text="Speak to CIT Property Developer about villas at Neerora Township, Guduvancherry." />
    </>
  )
}
