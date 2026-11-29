import Reveal from './Reveal'

/**
 * Eyebrow + title + description. Title accepts line breaks via an array.
 * tone: 'dark' (navy text, for light backgrounds) | 'light' (white text)
 */
export default function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'dark', as: H = 'h2', className = '' }) {
  const lines = Array.isArray(title) ? title : [title]
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${tone === 'light' ? 'text-gold-light' : 'text-royal'} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
      )}
      <H
        className={`mt-4 font-serif text-[2.1rem] leading-[1.12] tracking-[-0.01em] text-balance sm:text-5xl lg:text-[3.4rem] ${
          tone === 'light' ? 'text-white' : 'text-navy'
        }`}
      >
        {lines.map((l, i) => (
          <span key={i} className="block">
            {l}
          </span>
        ))}
      </H>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${center ? 'mx-auto' : ''} max-w-2xl ${tone === 'light' ? 'text-white/75' : 'text-slate'}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
