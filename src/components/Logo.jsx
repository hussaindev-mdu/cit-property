import { Link } from 'react-router-dom'
import logo from '../assets/brand/cit-logo.webp'
import mark from '../assets/brand/cit-mark.webp'

/** Full CIT logo (gold mark + maroon wordmark). Use on light surfaces. */
export function FullLogo({ className = '' }) {
  return <img src={logo} alt="CIT Property Developer — Unlocking Your Future | Residential | Commercial" width="640" height="491" className={className} />
}

/** Gold house mark on its own. Works on light and dark surfaces. */
export function LogoMark({ className = '', alt = '' }) {
  return <img src={mark} alt={alt} width="240" height="221" className={className} />
}

/** Compact lockup for the navbar: gold mark + typeset name. */
export default function Logo({ tone = 'dark', onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5 rounded-xl" aria-label="CIT Property Developer — home">
      <LogoMark className="h-9 w-auto sm:h-10" />
      <span className="leading-none">
        <span className={`block text-[1.15rem] font-extrabold tracking-[0.06em] ${tone === 'light' ? 'text-white' : 'text-navy'}`}>CIT</span>
        <span className={`mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.2em] ${tone === 'light' ? 'text-white/75' : 'text-navy/70'}`}>
          Property Developer
        </span>
      </span>
    </Link>
  )
}
