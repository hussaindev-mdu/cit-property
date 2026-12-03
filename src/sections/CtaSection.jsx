import { ArrowUpRight } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import Button from '../components/Button'
import BrochureButton from '../components/BrochureButton'
import { LogoMark } from '../components/Logo'
import Reveal from '../components/Reveal'
import { whatsappLink } from '../data/siteConfig'

export default function CtaSection({
  title = "Let's Build Your Future Together.",
  text = 'Get in touch with CIT Property Developer to explore our residential and commercial developments.',
}) {
  const wa = whatsappLink('Hello CIT Property Developer, I would like to know more.')
  return (
    <section className="bg-white px-3 py-3 sm:px-5 sm:py-5" aria-label="Get in touch">
      <div className="relative isolate overflow-hidden rounded-[36px] bg-navy px-6 py-20 sm:px-12 lg:py-28">
        <div className="absolute -left-24 -top-24 -z-10 h-96 w-96 rounded-full bg-sky/25 max-lg:hidden blur-[120px]" aria-hidden="true" />
        <div className="absolute -bottom-32 right-0 -z-10 h-96 w-[34rem] rounded-full bg-royal/40 max-lg:hidden blur-[120px]" aria-hidden="true" />
        <div className="absolute right-10 top-10 -z-10 hidden size-56 rotate-12 rounded-[48px] glass-dark opacity-60 lg:block" aria-hidden="true" />
        <div className="absolute bottom-12 left-12 -z-10 hidden size-32 -rotate-6 rounded-[32px] glass-dark opacity-50 lg:block" aria-hidden="true" />

        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="glass-dark mx-auto grid size-20 place-items-center rounded-[26px]">
            <LogoMark className="h-11 w-auto" />
          </div>
          <h2 className="mt-8 font-serif text-4xl leading-[1.08] text-white text-balance sm:text-6xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button to="/contact?interest=Neerora%20Township" variant="gold" size="lg" icon={ArrowUpRight}>
              Enquire Now
            </Button>
            <Button to="/contact" variant="glass-dark" size="lg">
              Contact Us
            </Button>
            <BrochureButton variant="outline-light" size="lg" />
            {wa && (
              <Button href={wa} variant="outline-light" size="lg" iconLeft={WhatsAppIcon}>
                WhatsApp
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
