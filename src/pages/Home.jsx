import usePageMeta from '../hooks/usePageMeta'
import HeroSection from '../sections/HeroSection'
import AboutSection from '../sections/AboutSection'
import FeaturedProjectSection from '../sections/FeaturedProjectSection'
import WhyChooseUsSection from '../sections/WhyChooseUsSection'
import ResidentialSection from '../sections/ResidentialSection'
import CommercialSection from '../sections/CommercialSection'
import LocationHighlightsSection from '../sections/LocationHighlightsSection'
import CtaSection from '../sections/CtaSection'

export default function Home() {
  usePageMeta({
    title: '',
    description:
      'CIT Property Developer brings thoughtful design, quality construction and modern living together. Discover Neerora Township, a premium villa community at Guduvancherry.',
  })
  return (
    <>
      <HeroSection />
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
