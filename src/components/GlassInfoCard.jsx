import { motion } from 'framer-motion'

/**
 * Floating information card used over photography (hero cards, location chips).
 * `float` enables a slow, subtle drift.
 */
export default function GlassInfoCard({ eyebrow, title, subtitle, icon: IconCmp, tone = 'float', float = false, className = '', ...rest }) {
  const cls = tone === 'dark' ? 'glass-dark text-white' : 'glass-float text-navy'
  return (
    <motion.div
      className={`${cls} rounded-3xl px-5 py-4 ${className}`}
      animate={float ? { y: [0, -6, 0] } : undefined}
      transition={float ? { duration: 7, repeat: Infinity, ease: 'easeInOut' } : undefined}
      {...rest}
    >
      <div className="flex items-start gap-3.5">
        {IconCmp && (
          <span className={`mt-0.5 grid size-10 shrink-0 place-items-center rounded-2xl ${tone === 'dark' ? 'bg-white/10 text-gold-light' : 'bg-navy text-gold-light'}`}>
            <IconCmp className="size-[18px]" aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0">
          {eyebrow && (
            <p className={`text-[0.65rem] font-bold uppercase tracking-[0.2em] ${tone === 'dark' ? 'text-gold-light' : 'text-gold'}`}>{eyebrow}</p>
          )}
          {title && <p className="mt-0.5 font-serif text-lg leading-snug">{title}</p>}
          {subtitle && <p className={`text-sm ${tone === 'dark' ? 'text-white/70' : 'text-slate'}`}>{subtitle}</p>}
        </div>
      </div>
    </motion.div>
  )
}
