import { ArrowRight, Home, MapPin } from 'lucide-react'
import Button from '../components/Button'
import BrochureButton from '../components/BrochureButton'
import GlassBadge from '../components/GlassBadge'
import Reveal, { RevealImage, Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { images, neerora } from '../data/projects'

export default function FeaturedProjectSection() {
  return (
    <section className="section-y relative overflow-hidden bg-mist" aria-labelledby="featured-heading">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy/10 to-transparent" aria-hidden="true" />
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Featured Project" title="Neerora Township" description="Discover a thoughtfully planned villa community designed for modern living, comfort and convenience." />
          <Reveal delay={0.15} className="flex shrink-0 flex-wrap gap-3">
            <BrochureButton />
            <Button to={neerora.path} icon={ArrowRight}>
              View Project
            </Button>
          </Reveal>
        </div>

        <div className="relative mt-12 lg:mt-16">
          <RevealImage
            src={images.aerialNight}
            alt="Aerial view of Neerora Township at dusk, with lit villa rows, the club house and sports court"
            width={1220}
            height={400}
            className="aspect-[4/3] rounded-[32px] sm:aspect-[16/9] lg:aspect-[21/9]"
            imgClassName="object-[60%_50%]"
          />
          <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
            <GlassBadge icon={MapPin} tone="light" className="!bg-white/70 !py-2 !text-sm">
              Guduvancherry, Tamil Nadu
            </GlassBadge>
          </div>

          <Stagger className="relative z-10 mx-3 -mt-14 grid gap-3 sm:mx-6 sm:-mt-20 sm:grid-cols-3 lg:absolute lg:inset-x-6 lg:bottom-6 lg:mx-0 lg:mt-0">
            {[
              { k: 'Project', v: 'Neerora Township', icon: Home },
              { k: 'Category', v: neerora.category },
              { k: 'Villa Collection', v: neerora.highlights.join(' · ') },
            ].map((d) => (
              <StaggerItem key={d.k} className="glass-float rounded-3xl px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold">{d.k}</p>
                <p className="mt-1.5 font-semibold leading-snug text-navy">{d.v}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
