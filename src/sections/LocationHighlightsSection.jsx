import { ArrowRight, Clock, MapPin } from 'lucide-react'
import Button from '../components/Button'
import Icon from '../components/Icon'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { images } from '../data/projects'
import { localities, nearby } from '../data/location'

export default function LocationHighlightsSection() {
  return (
    <section className="ambient section-y bg-mist" aria-label="Location highlights">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Location Highlights"
            title="Guduvancherry, Well Connected."
            description="Everyday destinations around Guduvancherry — schools, hospitals, colleges, workplaces and transit, close to home."
          />
          <Reveal delay={0.15} className="shrink-0">
            <Button to="/location" variant="secondary" icon={ArrowRight}>
              Explore Location
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Map-style panel using the brochure keyplan */}
          <Reveal className="relative overflow-hidden rounded-[32px] border border-navy/[0.06] bg-white lg:col-span-7">
            <img
              src={images.keyplan}
              alt="Keyplan of Neerora Township near GST Road and Guduvancherry (not to scale)"
              width="1300"
              height="1015"
              loading="lazy"
              className="h-full w-full object-contain p-4 sm:p-6"
            />
            <div className="glass-float absolute left-4 top-4 flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 sm:left-6 sm:top-6">
              <span className="grid size-8 place-items-center rounded-full bg-navy text-gold-light">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-navy">Neerora Township</span>
            </div>
            <p className="absolute bottom-4 right-5 text-[0.7rem] font-medium text-slate">Keyplan — not to scale</p>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            <Reveal delay={0.1} className="glass rounded-[28px] p-6">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">Connectivity</p>
              <ul className="mt-4 divide-y divide-navy/[0.06]">
                {localities.map((l) => (
                  <li key={l.name} className="flex items-center justify-between gap-4 py-3">
                    <span className="flex items-center gap-3 text-sm font-medium text-ink">
                      <Icon name={l.icon} className="size-4 shrink-0 text-royal" />
                      {l.name}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-xs font-bold text-white">
                      <Clock className="size-3" aria-hidden="true" />
                      {l.time}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Stagger className="grid grid-cols-2 gap-3">
              {nearby.map((n) => (
                <StaggerItem key={n.id} className="rounded-3xl border border-navy/[0.06] bg-white p-5">
                  <Icon name={n.icon} className="size-5 text-royal" />
                  <p className="mt-3 font-bold text-navy">{n.title}</p>
                  <p className="mt-0.5 text-xs text-slate">{n.items.slice(0, 2).join(', ')}…</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  )
}
