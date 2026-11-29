import { ArrowRight, BriefcaseBusiness, LayoutGrid, TrendingUp } from 'lucide-react'
import Button from '../components/Button'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const pillars = [
  { icon: BriefcaseBusiness, title: 'Business-Ready Spaces', text: 'Planned to support the way businesses operate every day.' },
  { icon: LayoutGrid, title: 'Functional Planning', text: 'Practical layouts where every square foot has a purpose.' },
  { icon: TrendingUp, title: 'Built for Growth', text: 'Spaces designed with future growth in mind.' },
]

/** Architectural line drawing used as a quiet backdrop — no project imagery implied. */
function Blueprint() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.05)" />
        </pattern>
        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#45B6F2" stopOpacity="0.55" />
          <stop offset="1" stopColor="#45B6F2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#grid)" />
      <g fill="none" stroke="url(#fade)" strokeWidth="1.2">
        <path d="M480 470V150l120-60 120 60v320" />
        <path d="M520 470V190M560 470V170M600 470V150M640 470V170M680 470V190" />
        <path d="M480 210h240M480 270h240M480 330h240M480 390h240" />
        <path d="M360 470V260h120M380 290h80M380 330h80M380 370h80M380 410h80" />
        <path d="M300 470h500" />
      </g>
    </svg>
  )
}

export default function CommercialSection() {
  return (
    <section className="relative overflow-hidden bg-navy-deep" aria-label="Commercial development">
      <Blueprint />
      <div className="pointer-events-none absolute -right-32 top-0 h-[480px] w-[480px] rounded-full bg-royal/30 max-lg:hidden blur-[140px]" aria-hidden="true" />
      <div className="container-x section-y relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionHeading
              tone="light"
              eyebrow="Commercial"
              title="Spaces That Support Growth."
              description="CIT Property Developer also focuses on commercial spaces designed to support businesses, functionality and future growth."
            />
            <Reveal delay={0.2} className="mt-9">
              <Button to="/contact?interest=Commercial%20Property" variant="gold" icon={ArrowRight}>
                Discuss Commercial Spaces
              </Button>
            </Reveal>
          </div>
          <Stagger className="grid gap-3 lg:col-span-6">
            {pillars.map(({ icon: I, title, text }) => (
              <StaggerItem key={title} className="glass-dark flex items-start gap-4 rounded-3xl p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-gold-light">
                  <I className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
