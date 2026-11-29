import { ArrowRight, Building2, House } from 'lucide-react'
import Button from '../components/Button'
import Reveal, { RevealImage } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { images } from '../data/projects'

export default function AboutSection() {
  return (
    <section className="ambient section-y bg-white" aria-labelledby="about-intro">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Image composition */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <RevealImage
            src={images.villaFacadeTall}
            alt="Three-storey villa elevation with arched windows and ornamental balconies"
            width={512}
            height={768}
            className="aspect-[4/5] w-[82%] rounded-[28px] shadow-[0_40px_80px_-30px_rgba(7,26,61,0.4)]"
          />
          <Reveal delay={0.25} className="absolute -bottom-8 right-0 w-[48%]">
            <div className="glass-float rounded-[26px] p-2">
              <img
                src={images.elevationColumns}
                alt="Villa entrance with tall columns and warm lighting"
                width="432"
                height="728"
                loading="lazy"
                className="aspect-[3/4] w-full rounded-[20px] object-cover"
              />
            </div>
          </Reveal>
          <div className="pointer-events-none absolute -left-4 top-10 h-28 w-px bg-gradient-to-b from-gold to-transparent" aria-hidden="true" />
        </div>

        <div>
          <SectionHeading
            eyebrow="About CIT"
            title={['More Than Buildings.', 'A Better Way to Live.']}
          />
          <Reveal delay={0.1} className="mt-6 space-y-4 text-base leading-relaxed text-slate sm:text-lg" >
            <p id="about-intro">
              At CIT Property Developer, we believe that a property is more than just a structure. It is the foundation for a better future.
            </p>
            <p>
              We focus on creating thoughtfully designed residential and commercial spaces that combine modern architecture, quality construction and practical living.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="glass mt-9 grid gap-px overflow-hidden rounded-[26px] sm:grid-cols-2">
            {[
              { icon: House, title: 'Residential', text: 'Homes planned around comfort, light and everyday ease.' },
              { icon: Building2, title: 'Commercial', text: 'Spaces designed to support businesses and future growth.' },
            ].map(({ icon: I, title, text }) => (
              <div key={title} className="flex gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-navy text-gold-light">
                  <I className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold text-navy">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate">{text}</p>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.3} className="mt-9">
            <Button to="/about" variant="secondary" icon={ArrowRight}>
              More About Us
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
