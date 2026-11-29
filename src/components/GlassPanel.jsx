/** Larger glass container for grouped content inside a section. */
export default function GlassPanel({ tone = 'light', className = '', children, ...rest }) {
  const cls = { light: 'glass', dark: 'glass-dark', blue: 'glass-blue', gold: 'glass-gold', float: 'glass-float' }[tone]
  return (
    <div className={`${cls} rounded-[32px] p-6 sm:p-8 lg:p-10 ${className}`} {...rest}>
      {children}
    </div>
  )
}
