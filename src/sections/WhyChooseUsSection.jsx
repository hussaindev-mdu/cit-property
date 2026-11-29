import { Building2, Compass, DraftingCompass, HardHat, HeartHandshake, MapPinned } from 'lucide-react'
import { Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const reasons = [
  { icon: DraftingCompass, title: 'Thoughtfully Planned Developments', text: 'Every layout begins with how people will live, move and gather within it.' },
  { icon: Building2, title: 'Modern Architecture', text: 'Contemporary design with distinctive elevations and considered details.' },
  { icon: HardHat, title: 'Quality-Focused Construction', text: 'Quality materials and considered finishes in every detail.' },
  { icon: Compass, title: 'Residential & Commercial Development', text: 'Homes for families and spaces that help businesses grow.' },
  { icon: HeartHandshake, title: 'Customer-Centric Approach', text: 'Clear communication and care for every buyer, from enquiry onwards.' },
  { icon: MapPinned, title: 'Strategic Locations', text: 'Developments in well-connected, growing neighbourhoods.' },
]

export default function WhyChooseUsSection() {
  return (
    <section className="ambient section-y bg-gradient-to-b from-white to-mist" aria-label="Why choose CIT">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Why CIT"
          title="Built on Thoughtful Choices"
          description="The principles that shape every CIT Property Developer project."
        />
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: I, title, text }, i) => (
            <StaggerItem
              key={title}
              className="glass group rounded-[28px] p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(7,26,61,0.25),inset_0_1px_0_rgba(255,255,255,0.7)]"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-royal to-navy text-white shadow-[0_10px_24px_-10px_rgba(20,121,201,0.8)]">
                  <I className="size-5" aria-hidden="true" />
                </span>
                <span className="font-serif text-sm italic text-navy/25" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold leading-snug text-navy">{title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
