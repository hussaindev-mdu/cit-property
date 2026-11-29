import { ArrowRight } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import GlassInfoCard from '../components/GlassInfoCard'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import AmenitiesTabs from '../sections/AmenitiesTabs'
import CtaSection from '../sections/CtaSection'
import { images } from '../data/projects'
import { amenityCategories, amenityCount } from '../data/amenities'
import { Sparkles, Users } from 'lucide-react'

export default function Amenities() {
  usePageMeta({
    title: 'Amenities at Neerora Township',
    description:
      'Outdoor, indoor and lifestyle amenities at Neerora Township, Guduvancherry — swimming pool, gym, club house, play areas, gardens and more.',
    image: images.clubHouse,
  })

  return (
    <>
      <PageHero
        eyebrow="Neerora Township · Amenities"
        title={['Spaces That Bring', 'Neighbours Together.']}
        subtitle="Outdoor, indoor and lifestyle facilities at Neerora Township."
        image={images.communityLane}
        imageAlt="Neighbourhood lane with gardens, play area and villas"
        position="50% 60%"
        aside={
          <>
            <GlassInfoCard icon={Sparkles} eyebrow="Amenities" title={`${amenityCount} listed`} />
            <GlassInfoCard icon={Users} eyebrow="Categories" title={`${amenityCategories.length} lifestyle zones`} tone="dark" />
          </>
        }
      />

      <section className="ambient section-y bg-mist" aria-label="Amenity categories">
        <div className="container-x">
          <AmenitiesTabs />
        </div>
      </section>

      <section className="section-y bg-white" aria-label="Club house">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <img src={images.clubHouse} alt="The Neerora Township Club House" width="1260" height="738" loading="lazy" className="aspect-[16/10] w-full rounded-[32px] object-cover" />
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="eyebrow text-royal">Community Living</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-navy sm:text-5xl">The Neerora Township Club House</h2>
            <p className="mt-5 leading-relaxed text-slate">Where elegance meets lifestyle — a shared space at the heart of the community.</p>
            <div className="mt-8">
              <Button to="/projects/neerora-township" variant="secondary" icon={ArrowRight}>
                Explore the Project
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
