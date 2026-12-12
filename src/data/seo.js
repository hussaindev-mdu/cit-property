/**
 * SEO copy for every page, in one place.
 *
 * Used twice:
 *  - in the browser, by usePageMeta (title, description, canonical, OG tags)
 *  - at build time, by scripts/build-seo.mjs, which writes a static HTML file
 *    per route with these tags, the structured data and a short text summary
 *    already in the markup, plus sitemap.xml and robots.txt.
 *
 * Keep titles under ~60 characters and descriptions under ~155.
 * Facts here come from the brochure and the campaign material; don't add
 * claims (prices, distances, approvals) that the client hasn't supplied.
 *
 * Pure data, no imports of images or browser APIs, so Node can read it.
 */
import { siteConfig } from './siteConfig.js'
import { amenityCategories } from './amenities.js'

export const SITE = (siteConfig.siteUrl || 'https://neeroratownship.com/').replace(/\/$/, '')
export const OG_IMAGE = `${SITE}/og-image.jpg`

const phone = siteConfig.contact.phone
const { offices, googleProfile } = siteConfig.contact

const postal = (o) => ({
  '@type': 'PostalAddress',
  streetAddress: o.street,
  addressLocality: o.city,
  addressRegion: 'Tamil Nadu',
  postalCode: o.postalCode,
  addressCountry: 'IN',
})

export const pages = {
  '/': {
    title: 'Villas in Guduvancherry from ₹49 Lakhs | Neerora Township',
    description: `Independent villas in Guduvancherry from ₹49 Lakhs. 2, 3 & 4 BHK villas with club house and 25+ amenities at Neerora Township.${phone ? ` Call ${phone}.` : ''}`,
    h1: 'Neerora Township: Independent Villas in Guduvancherry',
    summary: [
      'Neerora Township is a premium villa community at Kannivakkam, Guduvancherry, Chennai, by CIT Property Developer.',
      '2 BHK independent villas start at ₹49 Lakhs. Choose from the Ultra Luxury Villa and Signature Villa (3 BHK) or the Premium Villa and Classic Villa (2 BHK), with a club house, swimming pool and 25 amenities.',
    ],
    priority: '1.0',
  },
  '/projects/neerora-township': {
    title: 'Neerora Township Guduvancherry | 2, 3 & 4 BHK Villas',
    description:
      'Neerora Township, Guduvancherry: 2 BHK villas from ₹49 Lakhs, plus 3 & 4 BHK villas. See floor plans, amenities, specifications and the brochure.',
    h1: 'Neerora Township, Guduvancherry: 2, 3 & 4 BHK Independent Villas',
    summary: [
      'Ultra Luxury Villa: 3 BHK, 2025 sq.ft. Signature Villa: 3 BHK, 1500 sq.ft. Premium Villa: 2 BHK, 1200 sq.ft. Classic Villa: 2 BHK, 654 sq.ft. All villas are east facing; 2 BHK villas start at ₹49 Lakhs.',
      'Amenities include a club house, multipurpose hall, swimming pool and kids pool, gym, sports court, walking and jogging track, children’s and elders’ parks, supermarket, pharmacy, Vinayagar temple, 24×7 security with CCTV and underground electricity.',
      'Specifications: RCC frame structure with brick walls, Vasthu-compliant architect design, 2′ × 2′ vitrified tile flooring, teak wood main door, UPVC windows and three phase power supply.',
      'Site office: 1, Dargas Nagar, Kannivakkam, Near Sri Ma CBSE School, Guduvancherry 603202.',
    ],
    crumb: 'Neerora Township',
    priority: '0.9',
  },
  '/location': {
    title: 'Neerora Township Location | Guduvancherry, Chennai',
    description:
      'Neerora Township is 15 min from Guduvancherry bus terminus and 25 min from Kilambakkam, with schools, hospitals and IT offices nearby.',
    h1: 'Neerora Township Location: Kannivakkam, Guduvancherry',
    summary: [
      'Neerora Township is at 1, Dargas Nagar, Kannivakkam, Near Sri Ma CBSE School, Guduvancherry 603202, off GST Road (NH-45).',
      'Guduvancherry Bus Terminus (GST): 15 min. Guduvancherry Railway Station: 20 min. Kilambakkam Bus Terminus / Metro: 25 min. Vandalur: 30 min.',
      'Nearby schools include SRM Public School and Velammal Vidyalaya; hospitals include Deepam Hospital and RKP Multispecialty Hospital; colleges include SRM Institute of Science & Technology; employers include Zoho and Accenture.',
    ],
    crumb: 'Location',
    priority: '0.8',
  },
  '/projects': {
    title: 'Projects by CIT Property Developer | Villas in Guduvancherry',
    description:
      'Residential and commercial projects by CIT Property Developer, including Neerora Township, a premium independent villa community at Guduvancherry, Chennai.',
    h1: 'Projects by CIT Property Developer',
    summary: [
      'Our featured project is Neerora Township, a premium independent villa community at Guduvancherry with 2, 3 and 4 BHK villas.',
    ],
    crumb: 'Projects',
    priority: '0.7',
  },
  '/about': {
    title: 'About CIT Property Developer | Builders of Neerora Township',
    description:
      'CIT Property Developer builds thoughtfully designed residential and commercial spaces in Chennai, combining quality construction with modern architecture.',
    h1: 'About CIT Property Developer',
    summary: [
      'CIT Property Developer, part of the CIT Group of Companies, creates residential and commercial spaces that combine modern architecture, quality construction and practical living. Our current project is Neerora Township at Guduvancherry.',
      'Corporate office: CIT Temple Tower, 12/6 First Street, 2nd Floor, Achuthan Nagar, Ekkathutangal, Chennai 600032.',
    ],
    crumb: 'About',
    priority: '0.6',
  },
  '/testimonials': {
    title: 'Client Testimonials | CIT Property Developer Key Handovers',
    description:
      'Families receiving the keys to their new homes from CIT Property Developer. See photos from our Grand Key Handover ceremonies, then book your site visit.',
    h1: 'Client Testimonials: Happy Homeowners, Keys in Hand',
    summary: [
      'Photos from CIT Property Developer’s Grand Key Handover ceremonies, where families receive the keys to their new homes in person, with traditional gifts.',
    ],
    crumb: 'Client Testimonials',
    priority: '0.6',
  },
  '/contact': {
    title: 'Contact CIT Property Developer | Book a Site Visit',
    description: `Enquire about villas at Neerora Township, Guduvancherry, or book a site visit with CIT Property Developer.${phone ? ` Call ${phone}` : ''} or message us on WhatsApp.`,
    h1: 'Contact CIT Property Developer',
    summary: [
      `Book a site visit or ask about villa availability and prices at Neerora Township, Guduvancherry.${phone ? ` Call ${phone}.` : ''}`,
      ...siteConfig.contact.offices.map((o) => `${o.label}: ${o.lines.join(', ')}.`),
    ],
    crumb: 'Contact',
    priority: '0.7',
  },
}

export const notFound = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  noindex: true,
}

/** Full <title>. Every title above already carries a brand name, so nothing is appended. */
// eslint-disable-next-line no-unused-vars
export const fullTitle = (path, title) => title

/** Canonical URL. GitHub Pages serves folders, so inner pages end in "/". */
export const canonical = (path) => (path === '/' ? `${SITE}/` : `${SITE}${path}/`)

const org = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: siteConfig.name,
  url: `${SITE}/`,
  logo: `${SITE}/apple-touch-icon.png`,
  slogan: siteConfig.tagline,
  parentOrganization: { '@type': 'Organization', name: 'CIT Group of Companies' },
  ...(offices[0] && { address: postal(offices[0]) }),
  ...(phone && {
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: phone.replace(/\s/g, ''),
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil'],
    },
  }),
  sameAs: [googleProfile, ...Object.values(siteConfig.social)].filter(Boolean),
}

const community = {
  '@type': 'GatedResidenceCommunity',
  '@id': `${SITE}/projects/neerora-township/#community`,
  name: 'Neerora Township',
  url: canonical('/projects/neerora-township'),
  image: OG_IMAGE,
  description: pages['/projects/neerora-township'].description,
  address: offices[1]
    ? postal(offices[1])
    : { '@type': 'PostalAddress', addressLocality: 'Guduvancherry', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
  ...(phone && { telephone: phone.replace(/\s/g, '') }),
  amenityFeature: amenityCategories.flatMap((c) => c.groups.flatMap((g) => g.items)).map(
    (name) => ({ '@type': 'LocationFeatureSpecification', name, value: true }),
  ),
  containedInPlace: { '@type': 'City', name: 'Chennai' },
  provider: { '@id': `${SITE}/#organization` },
}

/** JSON-LD graph for a page. */
export function structuredData(path) {
  const graph = [
    org,
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Neerora Township',
      alternateName: siteConfig.name,
      publisher: { '@id': `${SITE}/#organization` },
      inLanguage: 'en-IN',
    },
  ]
  if (path === '/' || path === '/projects/neerora-township' || path === '/location') graph.push(community)
  if (path !== '/') {
    const items = [{ name: 'Home', url: `${SITE}/` }]
    if (path.startsWith('/projects/')) items.push({ name: pages['/projects'].crumb, url: canonical('/projects') })
    items.push({ name: pages[path].crumb, url: canonical(path) })
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
