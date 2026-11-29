import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import GlassBadge from './GlassBadge'

/** Large portfolio card: image, overlay, glass info panel and CTA. */
export default function ProjectCard({ project, priority = false }) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-[32px] bg-navy-deep shadow-[0_30px_80px_-30px_rgba(7,26,61,0.45)]"
      whileHover="hover"
    >
      <Link to={project.path} className="block focus-visible:outline-offset-4" aria-label={`${project.name} — view project`}>
        <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[16/9]">
          <motion.img
            src={project.cover}
            alt={project.coverAlt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            variants={{ hover: { scale: 1.04 } }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" aria-hidden="true" />

          <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-7 sm:top-7">
            <GlassBadge tone="gold">{project.status}</GlassBadge>
            <GlassBadge tone="dark" icon={MapPin}>
              {project.location}
            </GlassBadge>
          </div>

          <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
            <div className="glass-dark flex flex-col gap-5 rounded-[26px] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
              <div className="max-w-xl">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-light">
                  {project.segment} · {project.category}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-white sm:text-4xl">{project.name}</h3>
                <p className="mt-2 hidden text-sm leading-relaxed text-white/75 sm:block">{project.summary}</p>
              </div>
              <span className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 text-sm font-semibold text-navy transition group-hover:bg-gold-light sm:self-auto">
                View Project
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
