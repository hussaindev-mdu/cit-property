import { ArrowUpRight, Building2, House } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import BrochureButton from '../components/BrochureButton'
import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CtaSection from '../sections/CtaSection'
import SlideshowSection from '../sections/SlideshowSection'
import { images, slideshows, projects } from '../data/projects'

export default function Projects() {
  usePageMeta({
    title: 'Projects',
    description: 'Explore projects by CIT Property Developer, including Neerora Township — a premium villa community at Guduvancherry.',
  })
  const [featured, ...rest] = projects

  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title={['Projects Built', 'Around People.']}
        subtitle="Thoughtfully planned residential and commercial developments by CIT Property Developer."
        image={images.streetscape}
        imageAlt="Streetscape of villa facades along a wide internal road"
      />

      <SlideshowSection eyebrow="Neerora Township" title="Project Gallery" slides={slideshows.project} className="bg-mist" />

      <section className="ambient section-y bg-white" aria-label="Project list">
        <div className="container-x">
          <SectionHeading eyebrow="Featured Project" title={featured.name} description={featured.summary} />

          <Reveal className="mt-12">
            <ProjectCard project={featured} priority />
          </Reveal>

          <Reveal className="mt-4 flex justify-end">
            <BrochureButton>Download Neerora Brochure</BrochureButton>
          </Reveal>

          <Stagger className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { k: 'Location', v: featured.location },
              { k: 'Category', v: featured.category },
              { k: 'Villa Types', v: featured.highlights.join(', ') },
            ].map((d) => (
              <StaggerItem key={d.k} className="glass rounded-3xl px-6 py-5">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold">{d.k}</p>
                <p className="mt-1.5 font-semibold text-navy">{d.v}</p>
              </StaggerItem>
            ))}
          </Stagger>

          {rest.length > 0 && (
            <div className="mt-16 grid gap-6 lg:grid-cols-2">
              {rest.map((p) => (
                <Reveal key={p.slug}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          )}

          <Reveal className="mt-16 grid gap-4 rounded-[32px] bg-mist p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl text-navy sm:text-4xl">Residential & Commercial</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-slate">
                CIT Property Developer works across residential and commercial development. Get in touch to hear about current and upcoming opportunities.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Button to="/contact?interest=Residential%20Property" variant="outline" iconLeft={House}>
                Residential
              </Button>
              <Button to="/contact?interest=Commercial%20Property" variant="outline" iconLeft={Building2}>
                Commercial
              </Button>
              <Button to="/contact" icon={ArrowUpRight}>
                Enquire
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
