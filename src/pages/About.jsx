import { Eye, Gem, Target } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import { FullLogo } from '../components/Logo'
import Reveal, { RevealImage, Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CtaSection from '../sections/CtaSection'
import SlideshowSection from '../sections/SlideshowSection'
import { images, slideshows } from '../data/projects'

const approach = [
  { title: 'Thoughtful planning', text: 'Layouts, circulation and community spaces considered from the very first sketch.' },
  { title: 'Modern architecture', text: 'Contemporary design with distinctive elevations and a timeless presence.' },
  { title: 'Functional spaces', text: 'Rooms planned for how families and businesses actually use them.' },
  { title: 'Quality-focused development', text: 'Careful attention to materials, workmanship and finishes.' },
  { title: 'Customer commitment', text: 'Clear communication and support for every customer.' },
]

const quality = [
  { title: 'Design', text: 'Good design shapes how a space feels every day — the light, the flow and the sense of comfort it offers.' },
  { title: 'Materials', text: 'The right materials determine how a building performs and ages. We choose them with care.' },
  { title: 'Planning', text: 'Thoughtful planning connects homes to green spaces, amenities and the wider neighbourhood.' },
  { title: 'Quality', text: 'Attention to detail at every stage creates properties that offer lasting value.' },
]

export default function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'CIT Property Developer develops thoughtfully designed residential and commercial spaces that combine quality, functionality and modern architectural design.',
  })

  return (
    <>
      <PageHero
        eyebrow="About CIT Property Developer"
        title={['Building Trust.', 'Shaping Tomorrow.']}
        image={images.villaRowClassic}
        imageAlt="Classical villa facades by CIT Property Developer"
      />

      <section className="ambient section-y bg-white" aria-label="Who we are">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Who We Are" title="Spaces with Lasting Value" />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-lg leading-relaxed text-slate">
              <p>
                CIT Property Developer is committed to developing thoughtfully designed residential and commercial spaces that combine quality, functionality and modern architectural design.
              </p>
              <p>
                Our approach focuses on creating properties that offer lasting value, comfortable living environments and thoughtfully planned communities.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="glass relative mx-auto max-w-sm rounded-[36px] p-8 sm:p-10">
              <div className="rounded-[26px] bg-white p-6 shadow-[0_20px_50px_-25px_rgba(7,26,61,0.35)]">
                <FullLogo className="mx-auto h-auto w-full" />
              </div>
              <p className="mt-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-navy/70">
                Unlocking Your Future
                <span className="mx-2 text-gold">|</span>Residential
                <span className="mx-2 text-gold">|</span>Commercial
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <SlideshowSection eyebrow="Our Work" title="Spaces We Create" slides={slideshows.about} className="bg-white pt-0 lg:pt-0" />

      <section className="section-y bg-mist" aria-label="Vision and mission">
        <div className="container-x grid gap-4 md:grid-cols-2">
          {[
            { icon: Eye, label: 'Our Vision', text: 'To create thoughtfully designed spaces that contribute to better living and meaningful communities.', dark: true },
            { icon: Target, label: 'Our Mission', text: 'To develop quality residential and commercial properties through thoughtful planning, modern design and a customer-focused approach.' },
          ].map(({ icon: I, label, text, dark }, i) => (
            <Reveal key={label} delay={i * 0.12} className={`relative overflow-hidden rounded-[32px] p-8 sm:p-12 ${dark ? 'bg-navy text-white' : 'glass'}`}>
              {dark && <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-royal/40 max-lg:hidden blur-[80px]" aria-hidden="true" />}
              <span className={`relative grid size-12 place-items-center rounded-2xl ${dark ? 'bg-white/10 text-gold-light' : 'bg-navy text-gold-light'}`}>
                <I className="size-5" aria-hidden="true" />
              </span>
              <h2 className={`relative mt-8 text-xs font-bold uppercase tracking-[0.22em] ${dark ? 'text-gold-light' : 'text-royal'}`}>{label}</h2>
              <p className={`relative mt-4 font-serif text-2xl leading-snug sm:text-3xl ${dark ? 'text-white' : 'text-navy'}`}>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-y bg-white" aria-label="Our approach">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Our Approach" title="How We Build" description="Five commitments that guide every CIT Property Developer project." />
              <RevealImage
                src={images.elevationArched}
                alt="Villa elevation with arched windows and carved double doors"
                width={512}
                height={740}
                className="mt-10 hidden aspect-[4/3] rounded-[28px] lg:block"
              />
            </div>
          </div>
          <Stagger as="ol" className="lg:col-span-7">
            {approach.map((a, i) => (
              <StaggerItem as="li" key={a.title} className="group flex gap-6 border-b border-navy/[0.08] py-8 first:pt-0 last:border-0">
                <span className="font-serif text-4xl italic text-gold/80 transition-colors group-hover:text-gold">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold text-navy sm:text-2xl">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{a.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="ambient section-y bg-gradient-to-b from-mist to-white" aria-label="Quality">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Quality"
                title="Quality Is in the Details"
                description="A property is lived in for decades. That is why we treat design, materials, planning and workmanship as one connected discipline."
              />
            </div>
            <Reveal delay={0.15} className="glass-gold flex items-center gap-4 rounded-3xl p-5 lg:col-span-5">
              <Gem className="size-6 shrink-0 text-gold" aria-hidden="true" />
              <p className="text-sm font-medium leading-relaxed text-navy">
                Every detail — from structure to finishes — is chosen to support comfort and lasting value.
              </p>
            </Reveal>
          </div>
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quality.map((q, i) => (
              <StaggerItem key={q.title} className="glass rounded-[28px] p-7">
                <span className="text-xs font-bold text-royal">0{i + 1}</span>
                <h3 className="mt-6 font-serif text-2xl text-navy">{q.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">{q.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
