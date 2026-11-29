/** Small glass pill for labels such as location or category. */
export default function GlassBadge({ icon: IconCmp, tone = 'light', className = '', children }) {
  const cls = {
    light: 'glass text-navy',
    dark: 'glass-dark text-white',
    gold: 'glass-gold text-navy-deep',
    blue: 'glass-blue text-navy',
  }[tone]
  return (
    <span className={`${cls} inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${className}`}>
      {IconCmp && <IconCmp className="size-3.5" aria-hidden="true" />}
      {children}
    </span>
  )
}
