import {
  AppWindow, Bath, Bug, Building, ChefHat, DoorClosed, DoorOpen, DraftingCompass, Footprints,
  Grid2x2, Layers, Paintbrush, PaintRoller, Wrench, Droplets, Zap,
} from 'lucide-react'
import { Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { neerora } from '../data/projects'

const icons = {
  structure: Building,
  design: DraftingCompass,
  plastering: Layers,
  flooring: Grid2x2,
  'main-door': DoorClosed,
  'other-doors': DoorOpen,
  windows: AppWindow,
  plumbing: Wrench,
  sanitary: Droplets,
  kitchen: ChefHat,
  toilet: Bath,
  painting: Paintbrush,
  electrical: Zap,
  finishes: PaintRoller,
  staircase: Footprints,
  'pest-control': Bug,
}

export default function SpecificationsSection() {
  return (
    <section id="specifications" className="ambient section-y scroll-mt-24 bg-mist" aria-label="Specifications">
      <div className="container-x">
        <SectionHeading
          eyebrow="Specifications · Classic Villa"
          title="Quality Materials, Considered Finishes"
          description="The specifications listed in the Neerora Township brochure for the Classic Villa."
        />
        <Stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
          {neerora.specifications.map((s) => {
            const I = icons[s.key] || Layers
            return (
              <StaggerItem key={s.key} className="flex gap-4 rounded-[24px] border border-navy/[0.06] bg-white p-6 transition-shadow duration-500 hover:shadow-[var(--shadow-soft)]">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-mist text-royal">
                  <I className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-navy">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/80">{s.text}</p>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
