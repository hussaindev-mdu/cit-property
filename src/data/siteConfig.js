/**
 * Central site configuration.
 *
 * Contact details are intentionally left blank — they were not supplied and
 * must not be invented. Fill them in here and they will appear across the
 * site (navbar CTA, footer, contact page, WhatsApp button) automatically.
 * Empty values are hidden in the UI.
 */
export const siteConfig = {
  name: 'CIT Property Developer',
  shortName: 'CIT',
  tagline: 'Unlocking Your Future | Residential | Commercial',
  description:
    'CIT Property Developer creates thoughtfully designed residential and commercial spaces that combine modern architecture, quality construction and practical living.',

  // Public URL once deployed, e.g. 'https://<user>.github.io/cit-property/'
  // Used only for canonical / Open Graph URLs. Optional.
  siteUrl: '',

  contact: {
    // Display format, e.g. '+91 98765 43210'
    phone: '+91 96003 27070',
    // Digits only with country code, e.g. '919876543210'
    whatsapp: '916384500501',
    // How the WhatsApp number is shown on the page
    whatsappDisplay: '+91 63845 00501',
    // Pre-filled message for the floating WhatsApp button
    whatsappMessage: 'Hi, I am interested in this villa, could you please share more details?',
    email: '',
    // Multi-line office address — one array item per line
    address: [],
    // e.g. 'Mon – Sat, 9:30 AM – 6:30 PM'
    hours: '',
  },

  // Leave a value empty to hide that icon in the footer.
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
    youtube: '',
  },

  /**
   * Enquiry form delivery.
   * Set `endpoint` to any service that accepts a JSON POST (Formspree,
   * Web3Forms, Getform, your own API…). If empty, the form falls back to
   * WhatsApp, then email. If neither is configured the visitor is told that
   * online enquiries are not yet available — nothing is silently dropped.
   */
  form: {
    endpoint: 'https://formspree.io/f/xoeweryj',
    // Extra fields some services require, e.g. { access_key: '...' } for Web3Forms
    extraFields: {},
  },

  /**
   * Downloadable project brochure. Visitors share name / phone / email first;
   * the details are POSTed to `form.endpoint` (when configured) as a lead.
   */
  brochure: {
    file: 'brochure/neerora-township-brochure.pdf', // served from /public
    downloadName: 'Neerora-Township-Brochure-CIT-Property-Developer.pdf',
    sizeLabel: 'PDF · 8 MB · 17 pages',
  },

  map: {
    // Locality-level embed for Guduvancherry. Replace with the exact project
    // pin from Google Maps (Share → Embed a map → copy the src URL).
    embedUrl: 'https://www.google.com/maps?q=Guduvancherry,+Tamil+Nadu&output=embed',
    // Opens in Google Maps. Replace with the exact project location link.
    linkUrl: 'https://www.google.com/maps/search/?api=1&query=Guduvancherry%2C+Tamil+Nadu',
  },
}

export const enquiryOptions = [
  'Neerora Township',
  'Residential Property',
  'Commercial Property',
  'General Enquiry',
]

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
]

export const whatsappLink = (message = '') => {
  const n = siteConfig.contact.whatsapp.replace(/\D/g, '')
  if (!n) return ''
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

export const telLink = () => {
  const n = siteConfig.contact.phone.replace(/[^\d+]/g, '')
  return n ? `tel:${n}` : ''
}
