import { motion } from 'framer-motion'
import { NO_MOTION, blurIn, blurOut, richMotion } from '../lib/motionPrefs'

export const ease = [0.22, 1, 0.36, 1]

/** Scroll-triggered reveal: gentle rise (+ blur-to-clear on desktop). */
export default function Reveal({ as = 'div', delay = 0, y = 24, blur = true, className, children, ...rest }) {
  if (NO_MOTION) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }
  const M = motion[as] || motion.div
  const dy = richMotion ? y : Math.min(y, 14)
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: dy, ...(blur ? blurIn(8) : {}) }}
      whileInView={{ opacity: 1, y: 0, ...(blur ? blurOut : {}) }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: richMotion ? 0.9 : 0.6, ease, delay: richMotion ? delay : Math.min(delay, 0.1) }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Parent for staggered children; pair with <StaggerItem>. */
export function Stagger({ as = 'div', className, children, gap = 0.08, ...rest }) {
  if (NO_MOTION) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: richMotion ? gap : Math.min(gap, 0.05) } } }}
      {...rest}
    >
      {children}
    </M>
  )
}

export const staggerItem = {
  hidden: { opacity: 0, y: richMotion ? 22 : 12, ...blurIn(6) },
  show: { opacity: 1, y: 0, ...blurOut, transition: { duration: richMotion ? 0.75 : 0.5, ease } },
}

export function StaggerItem({ as = 'div', className, children, ...rest }) {
  if (NO_MOTION) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }
  const M = motion[as] || motion.div
  return (
    <M className={className} variants={staggerItem} {...rest}>
      {children}
    </M>
  )
}

/**
 * Image reveal. Desktop: clip-path unveil + slow scale.
 * Mobile: a simple fade, which stays smooth while scrolling.
 */
export function RevealImage({ src, alt, className = '', imgClassName = '', width, height, eager = false }) {
  const img = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-full w-full object-cover ${imgClassName}`}
    />
  )
  if (NO_MOTION) {
    return <div className={`overflow-hidden ${className}`}>{img}</div>
  }
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(8% 8% 8% 8% round 28px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1, transitionEnd: { clipPath: 'none' } }}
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
