import { motion } from 'framer-motion'

const tones = {
  light: 'glass',
  dark: 'glass-dark',
  blue: 'glass-blue',
  gold: 'glass-gold',
  float: 'glass-float',
}

/** Rounded glass surface. `hover` adds a subtle lift. */
export default function GlassCard({ as = 'div', tone = 'light', hover = false, className = '', children, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={`${tones[tone]} rounded-[28px] ${className}`}
      whileHover={hover ? { y: -4, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } } : undefined}
      {...rest}
    >
      {children}
    </M>
  )
}
