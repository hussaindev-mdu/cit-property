import Icon from './Icon'
import { StaggerItem } from './Reveal'

/** Amenity group: icon, title and a clean list of items. */
export default function AmenityCard({ group, featured = false }) {
  return (
    <StaggerItem
      className={`rounded-[28px] border p-6 sm:p-7 transition-shadow duration-500 hover:shadow-[var(--shadow-soft)] ${
        featured ? 'glass-blue border-white/40' : 'border-navy/[0.07] bg-white'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
          <Icon name={group.icon} className="size-5" />
        </span>
        <div>
          <h3 className="text-lg font-bold text-navy">{group.title}</h3>
          <p className="text-xs font-semibold text-slate">{group.items.length} amenities</p>
        </div>
      </div>
      <ul className="mt-6 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
        {group.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[0.94rem] leading-snug text-ink/85">
            <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-gradient-to-br from-sky to-royal" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </StaggerItem>
  )
}
