import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

/** Scroll-triggered reveal: gentle rise + blur-to-clear. */
export default function Reveal({ as = 'div', delay = 0, y = 24, blur = true, className, children, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: blur ? 'blur(8px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Parent for staggered children; pair with <StaggerItem>. */
export function Stagger({ as = 'div', className, children, gap = 0.08, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      {...rest}
    >
      {children}
    </M>
  )
}

export const staggerItem = {
  hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease } },
}

export function StaggerItem({ as = 'div', className, children, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M className={className} variants={staggerItem} {...rest}>
      {children}
    </M>
  )
}

/** Image that unveils with a soft scale + clip as it scrolls into view. */
export function RevealImage({ src, alt, className = '', imgClassName = '', width, height, eager = false }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(8% 8% 8% 8% round 28px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, ease }}
    >
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease }}
      />
    </motion.div>
  )
}
