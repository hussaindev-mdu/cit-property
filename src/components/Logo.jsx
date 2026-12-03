import { Link } from 'react-router-dom'
import logo from '../assets/brand/cit-logo.webp'
import mark from '../assets/brand/cit-mark.webp'
import neerora from '../assets/brand/neerora-logo.webp'
import neeroraWhite from '../assets/brand/neerora-logo-white.webp'

/** Full CIT logo (gold mark + maroon wordmark). Use on light surfaces. */
export function FullLogo({ className = '' }) {
  return <img src={logo} alt="CIT Property Developer — Unlocking Your Future | Residential | Commercial" width="640" height="491" className={className} />
}

/** Gold house mark on its own. Works on light and dark surfaces. */
export function LogoMark({ className = '', alt = '' }) {
  return <img src={mark} alt={alt} width="240" height="221" className={className} />
}

/** Neerora Township wordmark from the project brochure. `tone="light"` for dark backgrounds. */
export function NeeroraLogo({ className = '', tone = 'dark' }) {
  return (
    <img
      src={tone === 'light' ? neeroraWhite : neerora}
      alt="Neerora Township — A Premium Villa Community, Guduvancherry"
      width="1200"
      height="312"
      className={className}
    />
  )
}

/** Navbar CIT logo — links home. */
export default function Logo({ onClick, className = 'h-12 sm:h-14 lg:h-16 xl:h-[76px]' }) {
  return (
    <Link to="/" onClick={onClick} className="block shrink-0 rounded-xl" aria-label="CIT Property Developer — home">
      <FullLogo className={`w-auto ${className}`} />
    </Link>
  )
}

/** Navbar Neerora Township logo — links to the project page. */
export function NeeroraLink({ onClick, className = 'h-10 sm:h-14 lg:h-16 xl:h-[76px]' }) {
  return (
    <Link to="/projects/neerora-township" onClick={onClick} className="block shrink-0 rounded-xl" aria-label="Neerora Township — view project">
      <NeeroraLogo className={`w-auto ${className}`} />
    </Link>
  )
}
