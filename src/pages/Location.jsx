import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import GlassInfoCard from '../components/GlassInfoCard'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CtaSection from '../sections/CtaSection'
import { images } from '../data/projects'
import { localities, locationBenefits, nearby, whyGuduvancherry } from '../data/location'
import { siteConfig } from '../data/siteConfig'

export default function Location() {
  usePageMeta({
    title: 'Location — Guduvancherry',
    description:
      'Neerora Township at Guduvancherry: minutes from Guduvancherry bus terminus and railway station, Kilambakkam and Vandalur, with schools, hospitals, colleges and IT companies nearby.',
  })

  return (
    <>
      <PageHero
        eyebrow="Location Highlights"
        title={['Well Connected to', 'What Matters.']}
        subtitle="Everyday destinations around Guduvancherry."
        image={images.villaRowFront}
        imageAlt="Neerora Township villas at Guduvancherry"
        aside={<GlassInfoCard icon={MapPin} eyebrow="Neerora Township" title="Guduvancherry, Tamil Nadu" />}
      />

      {/* Connectivity */}
      <section className="ambient section-y bg-white" aria-label="Connectivity">
        <div className="container-x">
          <SectionHeading eyebrow="Localities" title="Connectivity at a Glance" description="Approximate travel times as listed in the Neerora Township brochure." />
          <Stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {localities.map((l) => (
              <StaggerItem key={l.name} className="glass group relative overflow-hidden rounded-[28px] p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-navy text-gold-light">
                    <Icon name={l.icon} className="size-5" />
                  </span>
                  <Clock className="size-4 text-slate/60" aria-hidden="true" />
                </div>
                <p className="mt-8 font-serif text-5xl text-navy">
                  {l.time.replace(' min', '')}
                  <span className="ml-1.5 font-sans text-base font-semibold text-slate">min</span>
                </p>
                <p className="mt-2 text-sm font-semibold leading-snug text-ink/85">{l.name}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Map */}
      <section className="section-y bg-mist" aria-label="Map">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Map" title="Find Neerora Township" description="The project keyplan alongside a live map of Guduvancherry." />
            <Reveal delay={0.1} className="shrink-0">
              <Button href={siteConfig.map.linkUrl} variant="secondary" icon={ArrowUpRight}>
                Open in Google Maps
              </Button>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <Reveal className="relative overflow-hidden rounded-[32px] border border-navy/[0.06] bg-white">
              <img src={images.keyplan} alt="Neerora Township keyplan with GST Road, OMR and nearby landmarks (not to scale)" width="1300" height="1015" loading="lazy" className="h-full w-full object-contain p-4 sm:p-6" />
              <span className="glass-float absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-navy">Keyplan · Not to scale</span>
            </Reveal>
            <Reveal delay={0.1} className="relative min-h-[360px] overflow-hidden rounded-[32px] border border-navy/[0.06] bg-white">
              {siteConfig.map.embedUrl ? (
                <iframe
                  title="Map of Guduvancherry, Tamil Nadu"
                  src={siteConfig.map.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
                />
              ) : (
                <div className="grid h-full place-items-center p-10 text-center text-slate">Map coming soon.</div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Nearby */}
      <section className="section-y bg-white" aria-label="Nearby places">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Around Guduvancherry" title="Everything Close to Home" />
          <Stagger className="mt-14 grid gap-4 md:grid-cols-2">
            {nearby.map((n, i) => (
              <StaggerItem key={n.id} className={`rounded-[30px] p-7 sm:p-8 ${i === 0 ? 'glass-blue' : 'border border-navy/[0.07] bg-white'}`}>
                <div className="flex items-center gap-3.5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-navy text-gold-light">
                    <Icon name={n.icon} className="size-5" />
                  </span>
                  <h3 className="font-serif text-2xl text-navy">{n.title}</h3>
                </div>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {n.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.95rem] leading-snug text-ink/85">
                      <MapPin className="mt-0.5 size-3.5 shrink-0 text-royal" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why Guduvancherry */}
      <section className="relative overflow-hidden bg-navy-deep" aria-label="Why Guduvancherry">
        <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-royal/30 max-lg:hidden blur-[140px]" aria-hidden="true" />
        <div className="container-x section-y relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading tone="light" eyebrow="Why Guduvancherry?" title="A Growing Destination" description={whyGuduvancherry.intro} />
          </div>
          <Stagger className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {whyGuduvancherry.points.map((p) => (
              <StaggerItem key={p.title} className="glass-dark rounded-[26px] p-6">
                <Icon name={p.icon} className="size-5 text-gold-light" />
                <h3 className="mt-5 font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Benefits */}
      <section className="ambient section-y bg-mist" aria-label="Location benefits">
        <div className="container-x">
          <SectionHeading eyebrow="Location Benefits" title="A Perfect Address for Happy Living" description="A connected neighbourhood with room to grow." />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {locationBenefits.map((b) => (
              <StaggerItem key={b.title} className="glass rounded-[28px] p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-royal to-navy text-white">
                  <Icon name={b.icon} className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-navy">{b.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{b.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
