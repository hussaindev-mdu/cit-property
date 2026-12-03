/**
 * Layout wrappers that used to animate content in on scroll.
 * Scroll animations are switched off site-wide (client preference), so these
 * now render plain, static elements. The component names are kept so pages
 * don't need to change; motion props passed by callers are ignored.
 */

export const ease = [0.22, 1, 0.36, 1]

// Strip animation-only props so they never reach the DOM.
// eslint-disable-next-line no-unused-vars
const clean = ({ delay, y, blur, gap, initial, animate, whileInView, viewport, transition, variants, ...rest }) => rest

export default function Reveal({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={className} {...clean(rest)}>
      {children}
    </Tag>
  )
}

export function Stagger({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={className} {...clean(rest)}>
      {children}
    </Tag>
  )
}

export function StaggerItem({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={className} {...clean(rest)}>
      {children}
    </Tag>
  )
}

export function RevealImage({ src, alt, className = '', imgClassName = '', width, height, eager = false }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
