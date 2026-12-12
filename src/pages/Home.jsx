import usePageMeta from '../hooks/usePageMeta'
import HeroSection from '../sections/HeroSection'
import CampaignMarqueeSection from '../sections/CampaignMarqueeSection'
import AboutSection from '../sections/AboutSection'
import FeaturedProjectSection from '../sections/FeaturedProjectSection'
import WhyChooseUsSection from '../sections/WhyChooseUsSection'
import ResidentialSection from '../sections/ResidentialSection'
import CommercialSection from '../sections/CommercialSection'
import LocationHighlightsSection from '../sections/LocationHighlightsSection'
import CtaSection from '../sections/CtaSection'
import SlideshowSection from '../sections/SlideshowSection'
import { slideshows } from '../data/projects'

export default function Home() {
  usePageMeta({
    title: '',
    description:
      'CIT Property Developer brings thoughtful design, quality construction and modern living together. Discover Neerora Township, a premium villa community at Guduvancherry.',
  })
  return (
    <>
      <HeroSection />
      <CampaignMarqueeSection />
      <SlideshowSection
        eyebrow="Neerora Township"
        title="A Glimpse of the Villas"
        description="Elevations, streetscapes and community spaces at Guduvancherry."
        slides={slideshows.home}
      />
      <AboutSection />
      <FeaturedProjectSection />
      <WhyChooseUsSection />
      <ResidentialSection />
      <CommercialSection />
      <LocationHighlightsSection />
      <CtaSection />
    </>
  )
}
