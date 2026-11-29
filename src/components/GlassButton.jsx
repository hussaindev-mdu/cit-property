import Button from './Button'

/** Convenience wrapper: a Button using the light or dark glass variant. */
export default function GlassButton({ tone = 'light', ...props }) {
  return <Button variant={tone === 'dark' ? 'glass-dark' : 'glass'} {...props} />
}
