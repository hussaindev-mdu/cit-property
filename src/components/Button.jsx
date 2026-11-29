import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const MotionLink = motion.create(Link)

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight ' +
  'transition-[background-color,color,box-shadow,border-color,transform] duration-300 ease-[var(--ease-glass)] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-royal ' +
  'disabled:cursor-not-allowed disabled:opacity-60 select-none whitespace-nowrap'

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[0.95rem]',
  lg: 'h-14 px-7 text-base',
}

const variants = {
  primary:
    'bg-royal text-white shadow-[0_10px_30px_-10px_rgba(20,121,201,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-[#0f6cb6] hover:shadow-[0_16px_36px_-12px_rgba(20,121,201,0.8),inset_0_1px_0_rgba(255,255,255,0.25)]',
  secondary:
    'bg-navy text-white shadow-[0_10px_30px_-12px_rgba(7,26,61,0.6),inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-navy-deep',
  outline:
    'border border-navy/20 text-navy bg-transparent hover:border-navy/40 hover:bg-navy/[0.04]',
  'outline-light':
    'border border-white/40 text-white bg-transparent hover:bg-white/10 hover:border-white/70',
  glass: 'glass text-navy hover:bg-white/75',
  'glass-dark': 'glass-dark text-white hover:bg-[rgba(7,26,61,0.6)]',
  gold:
    'bg-gradient-to-b from-gold-light to-gold text-navy-deep shadow-[0_10px_28px_-10px_rgba(217,163,33,0.7),inset_0_1px_0_rgba(255,255,255,0.5)] hover:brightness-105',
}

/**
 * Button that renders as a router Link (`to`), anchor (`href`) or <button>.
 * `icon` renders after the label and nudges right on hover.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: IconCmp,
  iconLeft: IconLeft,
  className = '',
  children,
  external,
  ...rest
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  const content = (
    <>
      {IconLeft && <IconLeft className="size-[1.1em] shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {IconCmp && (
        <IconCmp
          className="size-[1.1em] shrink-0 transition-transform duration-300 ease-[var(--ease-glass)] group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )
  const motionProps = { whileTap: { scale: 0.97 } }

  if (to) {
    return (
      <MotionLink to={to} className={cls} {...motionProps} {...rest}>
        {content}
      </MotionLink>
    )
  }
  if (href) {
    const ext = external ?? /^https?:/.test(href)
    return (
      <motion.a
        href={href}
        className={cls}
        {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    )
  }
  return (
    <motion.button type="button" className={cls} {...motionProps} {...rest}>
      {content}
    </motion.button>
  )
}
