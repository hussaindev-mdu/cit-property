import { ArrowUpRight, Phone, Quote } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import ImageGallery from '../components/ImageGallery'
import PageHero from '../components/PageHero'
import { Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CtaSection from '../sections/CtaSection'
import { handovers, quotes } from '../data/testimonials'
import { siteConfig, telLink } from '../data/siteConfig'

export default function Testimonials() {
  usePageMeta()
  const tel = telLink()

  return (
    <>
      <PageHero
        eyebrow="Client Testimonials"
        title={['Happy Homeowners,', 'Keys in Hand.']}
        subtitle="Moments from our Grand Key Handover ceremonies, as families receive the keys to their new CIT homes."
        image={handovers[0].src}
        imageAlt={handovers[0].alt}
        position="50% 35%"
      >
        <Button to="/contact?interest=Neerora%20Township" size="lg" variant="gold" icon={ArrowUpRight}>
          Book a Site Visit
        </Button>
        {tel && (
          <Button href={tel} size="lg" variant="outline-light" iconLeft={Phone}>
            {siteConfig.contact.phone}
          </Button>
        )}
      </PageHero>

      {quotes.length > 0 && (
        <section className="section-y bg-white" aria-labelledby="quotes-heading">
          <div className="container-x">
            <SectionHeading align="center" eyebrow="In Their Words" title="What Our Homeowners Say" as="h2" />
            <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {quotes.map((q) => (
                <StaggerItem key={q.name} as="figure" className="flex flex-col rounded-[28px] border border-navy/[0.07] bg-mist p-7">
                  <Quote className="size-7 text-gold" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 font-serif text-xl leading-snug text-navy">“{q.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="block font-semibold text-navy">{q.name}</span>
                    {q.detail && <span className="text-slate">{q.detail}</span>}
                  </figcaption>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <section className="section-y bg-mist" aria-labelledby="handover-heading">
        <div className="container-x">
          <div>
            <div className="max-w-3xl">
              <p className="eyebrow text-royal">Grand Key Handover</p>
              <h2 id="handover-heading" className="mt-4 font-serif text-[2.1rem] leading-[1.12] tracking-[-0.01em] text-navy text-balance sm:text-5xl lg:text-[3.4rem]">
                Every Handover Is a Celebration
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                We hand over every home in person, with the keys, traditional gifts and the whole family. Tap any photo to see it full screen.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <ImageGallery items={handovers} filters={false} />
          </div>
        </div>
      </section>

      <CtaSection title="Your Key Could Be Next." text="Visit Neerora Township at Guduvancherry and find the villa your family will celebrate." />
    </>
  )
}
