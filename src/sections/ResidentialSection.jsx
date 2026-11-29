import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import Reveal, { RevealImage } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { images } from '../data/projects'

export default function ResidentialSection() {
  return (
    <section className="section-y bg-white" aria-label="Residential development">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Residential"
            title="Designed Around the Way You Live."
            description="Discover thoughtfully planned residential spaces designed to bring comfort, functionality and modern living together."
          />
          <Reveal delay={0.15} as="ul" className="mt-8 space-y-3">
            {['Spacious, well-planned layouts', 'Private outdoor spaces and landscaped streets', 'Interiors that welcome natural light'].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[0.98rem] text-ink/85">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                {t}
              </li>
            ))}
          </Reveal>
          <Reveal delay={0.25} className="mt-9">
            <Button to="/projects/neerora-township" variant="outline" icon={ArrowRight}>
              Explore Neerora Township
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-5 gap-3 sm:gap-4 lg:col-span-7">
          <RevealImage
            src={images.villaStreetFamily}
            alt="Family walking along a landscaped street lined with villas"
            width={512}
            height={768}
            className="col-span-3 aspect-[3/4] rounded-[28px]"
          />
          <div className="col-span-2 flex flex-col gap-3 sm:gap-4">
            <RevealImage
              src={images.communityLane}
              alt="Villa lane with gardens and children playing"
              width={636}
              height={800}
              className="aspect-[4/5] rounded-[24px]"
            />
            <Reveal delay={0.2} className="glass-blue flex flex-1 flex-col justify-end rounded-[24px] p-4 sm:p-6">
              <p className="font-serif text-xl leading-tight text-navy sm:text-2xl">A home to call your own.</p>
              <p className="mt-1.5 hidden text-sm text-navy/70 sm:block">Distinctive elevations, thoughtful details and welcoming spaces.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
