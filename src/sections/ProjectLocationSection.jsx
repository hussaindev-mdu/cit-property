import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import Button from '../components/Button'
import Icon from '../components/Icon'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { images } from '../data/projects'
import { localities, locationBenefits, nearby, whyGuduvancherry } from '../data/location'
import { siteConfig } from '../data/siteConfig'

/** Complete location details for the project page — brochure pages 4, 5, 15 and 16. */
export default function ProjectLocationSection() {
  return (
    <>
      {/* Why Guduvancherry — brochure p.4 */}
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

      {/* A Perfect Address — brochure p.5 */}
      <section className="ambient section-y bg-mist" aria-label="A perfect address for happy living">
        <div className="container-x">
          <SectionHeading
            eyebrow="Location"
            title="A Perfect Address for Happy Living"
            description="Welcome to a community that offers not just a home, but a lifestyle designed for comfort, convenience and growth. Neerora Township is strategically located at Guduvancherry to ensure you stay connected to every aspect of modern living while enjoying a peaceful neighbourhood."
          />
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

      {/* Location highlights + keyplan — brochure p.15–16 */}
      <section id="location" className="section-y scroll-mt-24 bg-white" aria-label="Location highlights">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Location Highlights" title="Well Connected to What Matters" description="Everyday destinations around Guduvancherry." />
            <Reveal className="shrink-0">
              <Button href={siteConfig.map.linkUrl} variant="secondary" icon={ArrowUpRight}>
                Open in Google Maps
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <Reveal className="relative overflow-hidden rounded-[32px] border border-navy/[0.06] bg-white lg:col-span-7">
              <img
                src={images.keyplan}
                alt="Neerora Township keyplan with GST Road, OMR and nearby landmarks (not to scale)"
                width="1300"
                height="1015"
                loading="lazy"
                className="h-full w-full object-contain p-4 sm:p-6"
              />
              <span className="glass-float absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-navy">
                Keyplan · Not to scale
              </span>
            </Reveal>

            <Reveal className="glass rounded-[32px] p-6 sm:p-8 lg:col-span-5">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">Localities</p>
              <ul className="mt-4 divide-y divide-navy/[0.07]">
                {localities.map((l) => (
                  <li key={l.name} className="flex items-center justify-between gap-4 py-4">
                    <span className="flex items-center gap-3 text-[0.95rem] font-medium text-ink">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-navy text-gold-light">
                        <Icon name={l.icon} className="size-4" />
                      </span>
                      {l.name}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">
                      <Clock className="size-3" aria-hidden="true" />
                      {l.time}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Stagger className="mt-4 grid gap-4 md:grid-cols-2">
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
    </>
  )
}
