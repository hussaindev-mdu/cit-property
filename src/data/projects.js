/**
 * Projects data. To add a project, append an object to `projects` with the
 * same shape. Every Neerora detail below is taken from the project brochure.
 */
import villaRowFront from '../assets/projects/neerora/gallery/villa-row-front.webp'
import villaRowClassic from '../assets/projects/neerora/gallery/villa-row-classic.webp'
import villaRowDay from '../assets/projects/neerora/gallery/villa-row-day.webp'
import communityLane from '../assets/projects/neerora/gallery/community-lane.webp'
import villaStreetFamily from '../assets/projects/neerora/gallery/villa-street-family.webp'
import villaFacadeTall from '../assets/projects/neerora/gallery/villa-facade-tall.webp'
import elevationArched from '../assets/projects/neerora/gallery/villa-elevation-arched.webp'
import elevationColumns from '../assets/projects/neerora/gallery/villa-elevation-columns.webp'
import streetscape from '../assets/projects/neerora/gallery/villa-streetscape.webp'
import clubHouse from '../assets/projects/neerora/amenities/club-house.webp'
import planUltra from '../assets/projects/neerora/floor-plans/ultra-luxury-villa.webp'
import planSignature from '../assets/projects/neerora/floor-plans/signature-villa.webp'
import planPremium from '../assets/projects/neerora/floor-plans/premium-villa.webp'
import planClassic from '../assets/projects/neerora/floor-plans/classic-villa.webp'
import elUltra from '../assets/projects/neerora/gallery/ultra-luxury-villa.webp'
import elSignature from '../assets/projects/neerora/gallery/signature-villa-row.webp'
import elSignatureColumns from '../assets/projects/neerora/gallery/signature-villa-columns.webp'
import elPremium from '../assets/projects/neerora/gallery/premium-villa.webp'
import elClassic from '../assets/projects/neerora/gallery/classic-villa.webp'
import elPalace from '../assets/projects/neerora/gallery/special-palace.webp'
import keyplan from '../assets/projects/neerora/keyplan.webp'
import villaRowHd from '../assets/projects/neerora/gallery/villa-row-hd.webp'
import villaFamilyHd from '../assets/projects/neerora/gallery/villa-family-hd.webp'
import villaColumnsHd from '../assets/projects/neerora/gallery/villa-columns-hd.webp'
import villaModernHd from '../assets/projects/neerora/gallery/villa-modern-hd.webp'
import heroVillaPool from '../assets/home/hero-villa-pool.webp'
import slRow from '../assets/projects/neerora/slides/villa-row.webp'
import slFamily from '../assets/projects/neerora/slides/villa-family.webp'
import slColumns from '../assets/projects/neerora/slides/villa-columns.webp'
import slModern from '../assets/projects/neerora/slides/villa-modern.webp'
import slPool from '../assets/projects/neerora/slides/villa-pool.webp'
import slClub from '../assets/projects/neerora/slides/club-house.webp'
import slAerial from '../assets/projects/neerora/slides/aerial-sunset.webp'
import aerialSunset from '../assets/projects/neerora/aerial-sunset.webp'
import aerialNight from '../assets/projects/neerora/aerial-night.webp'
import amenitiesCollage from '../assets/projects/neerora/amenities/amenities-collage.webp'

export const images = {
  villaRowFront,
  villaRowClassic,
  villaRowDay,
  communityLane,
  villaStreetFamily,
  villaFacadeTall,
  elevationArched,
  elevationColumns,
  streetscape,
  clubHouse,
  keyplan,
  villaRowHd,
  villaFamilyHd,
  villaColumnsHd,
  villaModernHd,
  aerialSunset,
  aerialNight,
  amenitiesCollage,
}

const neeroraGallery = [
  { src: elUltra, alt: 'Ultra Luxury Villa elevation with columns, arched stained-glass window and wrought-iron balconies', category: 'Elevations', w: 1400, h: 1400 },
  { src: elSignature, alt: 'Signature Villa row with Corinthian columns and black wrought-iron balconies', category: 'Elevations', w: 1400, h: 1400 },
  { src: elPremium, alt: 'Premium Villa elevation with a columned porch, arched window and paved driveway', category: 'Elevations', w: 1400, h: 1400 },
  { src: elClassic, alt: 'Classic Villa elevation with a glass-railed balcony, stone-clad wall and car porch', category: 'Elevations', w: 1400, h: 1400 },
  { src: elPalace, alt: 'Special Palace, a three-storey classical mansion with a central arched entrance and balustrades', category: 'Elevations', w: 1400, h: 1400 },
  { src: elSignatureColumns, alt: 'Signature Villa facades with paired columns and lit balconies', category: 'Elevations', w: 1400, h: 1400 },
  { src: aerialSunset, alt: 'Aerial view of Neerora Township at sunset, between two lakes beside the main road', category: 'Community', w: 1220, h: 676 },
  { src: villaRowHd, alt: 'Row of three Neerora Township villas with classical cream facades and arched windows', category: 'Elevations', w: 2077, h: 1400 },
  { src: elevationArched, alt: 'Villa elevation with arched windows, balconies and a carved double main door', category: 'Elevations', w: 512, h: 740 },
  { src: villaColumnsHd, alt: 'Villa elevation with tall columns, warm lighting and wrought-iron balconies', category: 'Elevations', w: 770, h: 1400 },
  { src: villaModernHd, alt: 'Contemporary villa with a glass-railed balcony, stone-clad feature wall and car porch', category: 'Elevations', w: 1211, h: 1400 },
  { src: villaFacadeTall, alt: 'Three-storey villa facade with a tall arched window and black ornamental doors', category: 'Elevations', w: 512, h: 768 },
  { src: villaRowClassic, alt: 'Front elevation of a villa block with symmetrical facades', category: 'Elevations', w: 1076, h: 717 },
  { src: villaFamilyHd, alt: 'Family walking along the driveway of a Neerora Township villa', category: 'Community', w: 903, h: 1400 },
  { src: communityLane, alt: 'Neighbourhood lane with villas, gardens and children playing', category: 'Community', w: 636, h: 800 },
  { src: streetscape, alt: 'Streetscape of continuous villa facades along a wide internal road', category: 'Community', w: 675, h: 373 },
  { src: clubHouse, alt: 'The Neerora Township Club House with a brick facade and planters', category: 'Community', w: 1260, h: 738 },
  { src: villaRowDay, alt: 'Villa row in daylight with landscaped frontage', category: 'Community', w: 1076, h: 717 },
  { src: planUltra, alt: 'Ultra Luxury Villa floor plans, Type 1 and Type 2: ground, first and second floors. 3 BHK, 2025 sq.ft, east facing', category: 'Floor Plans', w: 1400, h: 1400 },
  { src: planSignature, alt: 'Signature Villa floor plan, Type 1: ground, first and second floors and head room. 3 BHK, 1500 sq.ft, east facing', category: 'Floor Plans', w: 1400, h: 1400 },
  { src: planPremium, alt: 'Premium Villa floor plan, Type 1: ground and first floors. 2 BHK, 1200 sq.ft, east facing', category: 'Floor Plans', w: 1400, h: 1400 },
  { src: planClassic, alt: 'Classic Villa floor plan, Type 1, with staircase to the head room. 2 BHK, 654 sq.ft, east facing', category: 'Floor Plans', w: 1400, h: 1400 },
  { src: keyplan, alt: 'Neerora Township keyplan showing GST Road, OMR, Kilambakkam and nearby landmarks (not to scale)', category: 'Floor Plans', w: 1400, h: 1400 },
]

/** Villa types and data exactly as printed in the brochure tables (Final Brochure, Dec 2026). */
const detail = (type, area) => [
  { label: 'Type', value: type },
  { label: 'Build Up Area', value: area },
  { label: 'Facing', value: 'East Facing' },
]
const villas = [
  {
    id: 'ultra-luxury-villa',
    name: 'Ultra Luxury Villa',
    planLabel: 'Floor Plans — Type 1 & Type 2',
    plan: planUltra,
    planSize: { w: 1400, h: 1400 },
    elevation: elUltra,
    levels: ['Ground Floor', 'First Floor', 'Second Floor'],
    details: detail('3 BHK', '2025 Sq.Ft'),
  },
  {
    id: 'signature-villa',
    name: 'Signature Villa',
    planLabel: 'Floor Plan — Type 1',
    plan: planSignature,
    planSize: { w: 1400, h: 1400 },
    elevation: elSignature,
    levels: ['Ground Floor', 'First Floor', 'Second Floor', 'Head Room'],
    details: detail('3 BHK', '1500 Sq.Ft'),
  },
  {
    id: 'premium-villa',
    name: 'Premium Villa',
    planLabel: 'Floor Plan — Type 1',
    plan: planPremium,
    planSize: { w: 1400, h: 1400 },
    elevation: elPremium,
    levels: ['Ground Floor', 'First Floor'],
    details: detail('2 BHK', '1200 Sq.Ft'),
  },
  {
    id: 'classic-villa',
    name: 'Classic Villa',
    planLabel: 'Floor Plan — Type 1',
    plan: planClassic,
    planSize: { w: 1400, h: 1400 },
    elevation: elClassic,
    levels: ['Floor Plan', 'Head Room'],
    details: detail('2 BHK', '654 Sq.Ft'),
  },
]

/** Specifications — listed in the brochure under "Classic Villa". */
const specifications = [
  { key: 'structure', title: 'Structure', text: 'RCC frame structure with 9" brick external walls and 4-1/2" brick partition walls.' },
  { key: 'design', title: 'Design', text: 'Architect design as per Vasthu.' },
  { key: 'plastering', title: 'Plastering', text: 'Ceiling, inner and outer walls plastered in cement with a neat finish.' },
  { key: 'flooring', title: 'Flooring', text: '2\' × 2\' vitrified tiles in all rooms with 4" skirting.' },
  { key: 'main-door', title: 'Main Door', text: 'Quality teak wood frame with panelled door, varnish finish and brass fittings.' },
  { key: 'other-doors', title: 'Other Doors', text: 'Quality country wood frame with flush door, enamel paint and powder-coated fittings.' },
  { key: 'windows', title: 'Windows', text: 'UPVC frame with glazed shutters, openable windows with M.S. grills.' },
  { key: 'plumbing', title: 'Plumbing', text: 'Concealed CPVC pipelines in bathrooms; PVC pipes for rain water and sanitary waste.' },
  { key: 'sanitary', title: 'Sanitary', text: 'Line and underground drainage. Bathrooms with bore well water.' },
  { key: 'kitchen', title: 'Kitchen', text: '20mm black granite counter with stainless steel sink and drain board.' },
  { key: 'toilet', title: 'Toilet', text: 'EWC / IWC white sanitary ware (Parryware or equivalent).' },
  { key: 'painting', title: 'Painting', text: 'Grills: zinc chromate non-corrosive primer with enamel paint.' },
  { key: 'electrical', title: 'Electrical', text: 'Three phase power supply with concealed wiring and ISI switches or equivalent. Earth leak circuit breaker. Electrical points as per architect’s drawing.' },
  { key: 'finishes', title: 'Finishes', text: 'Internal surfaces finished with two coats of putty and acrylic emulsion paint. Exterior surfaces finished with ACE acrylic emulsion paint.' },
  { key: 'staircase', title: 'Staircase', text: 'Railing: glass with SS work.' },
  { key: 'pest-control', title: 'Pest Control', text: 'Pre-construction anti-termite treatment.' },
]

const features = [
  { icon: 'Building2', title: 'Contemporary Architecture', text: 'Sleek architectural design with distinctive elevations and thoughtful details.' },
  { icon: 'Ruler', title: 'Spacious Layouts', text: 'Generous, well-planned layouts across every floor.' },
  { icon: 'Trees', title: 'Private Outdoor Spaces', text: 'Balconies, lawns and private outdoor areas for every villa.' },
  { icon: 'Flower2', title: 'Landscaped Surroundings', text: 'Green, landscaped streets and an elegant community ambiance.' },
  { icon: 'Sparkles', title: 'Modern Design', text: 'Modern design elements and premium finishes throughout.' },
  { icon: 'Sun', title: 'Natural Light', text: 'Thoughtfully planned interiors that welcome abundant natural light.' },
  { icon: 'Users', title: 'Community Living', text: 'A cohesive streetscape and club house that bring neighbours together.' },
]

export const projects = [
  {
    slug: 'neerora-township',
    path: '/projects/neerora-township',
    name: 'Neerora Township',
    location: 'Guduvancherry',
    region: 'Guduvancherry, Tamil Nadu',
    category: 'Premium Villa Community',
    segment: 'Residential',
    status: 'Featured Project',
    summary:
      'Neerora Township is a thoughtfully planned villa community at Guduvancherry, combining contemporary architecture, generous spaces and a peaceful neighbourhood environment.',
    cover: villaRowFront,
    coverAlt: 'Neerora Township villas with classical cream facades at Guduvancherry',
    highlights: ['Ultra Luxury Villa', 'Signature Villa', 'Premium Villa', 'Classic Villa'],
    villas,
    features,
    specifications,
    gallery: neeroraGallery,
  },
]

/**
 * Slideshows (Home, About, Projects, Neerora). 2:1 slide images for the frame,
 * full-resolution originals (`full`) for the full-screen viewer.
 */
const slide = {
  row: { src: slRow, full: villaRowHd, title: 'Classical Villa Row', alt: 'Row of Neerora Township villas with classical cream facades and arched windows', w: 1600, h: 800 },
  family: { src: slFamily, full: villaFamilyHd, title: 'Welcome Home', alt: 'Family walking along the driveway of a Neerora Township villa', w: 1600, h: 800 },
  columns: { src: slColumns, full: villaColumnsHd, title: 'Columned Elevation', alt: 'Villa elevation with tall columns, warm lighting and ornamental balconies', w: 1600, h: 800 },
  modern: { src: slModern, full: villaModernHd, title: 'Contemporary Villa', alt: 'Contemporary villa with a glass-railed balcony, stone-clad feature wall and car porch', w: 1600, h: 800 },
  pool: { src: slPool, full: heroVillaPool, title: 'Contemporary Living', alt: 'Contemporary villa with glass facades and an infinity pool at sunset', w: 1142, h: 571 },
  aerial: { src: slAerial, full: aerialSunset, title: 'Neerora Township from Above', alt: 'Aerial view of Neerora Township at sunset, between two lakes beside the main road', w: 1220, h: 610 },
  club: { src: slClub, full: clubHouse, title: 'The Neerora Township Club House', alt: 'The Neerora Township Club House', w: 1260, h: 630 },
}

export const slideshows = {
  home: [slide.aerial, slide.row, slide.family, slide.columns, slide.pool, slide.modern, slide.club],
  about: [slide.columns, slide.aerial, slide.row, slide.modern, slide.club, slide.family, slide.pool],
  project: [slide.aerial, slide.row, slide.modern, slide.family, slide.club, slide.columns, slide.pool],
}

export const getProject = (slug) => projects.find((p) => p.slug === slug)
export const neerora = projects[0]
