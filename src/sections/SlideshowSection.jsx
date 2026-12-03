import ImageSlideshow from '../components/ImageSlideshow'
import SectionHeading from '../components/SectionHeading'

/** Heading + one-at-a-time photo slideshow. */
export default function SlideshowSection({ eyebrow, title, description, slides, label, className = 'bg-white' }) {
  return (
    <section className={`py-16 lg:py-24 ${className}`} aria-label={label || title}>
      {(eyebrow || title) && (
        <div className="container-x mb-10 lg:mb-14">
          <SectionHeading align="center" eyebrow={eyebrow} title={title} description={description} />
        </div>
      )}
      <ImageSlideshow slides={slides} label={label || title} />
    </section>
  )
}
