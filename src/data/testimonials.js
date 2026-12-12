/**
 * Client Testimonials page content.
 *
 * `handovers`: photos from CIT's Grand Key Handover ceremonies, supplied by
 * the client. Alt text describes the moment without naming anyone.
 *
 * `quotes`: written testimonials. Add only real quotes the homeowner has
 * agreed to publish — the section stays hidden while this list is empty.
 *   { quote: '…', name: 'Mr. & Mrs. …', detail: 'Villa owner, Neerora Township' }
 */
import h01 from '../assets/testimonials/key-handover-01.webp'
import h02 from '../assets/testimonials/key-handover-02.webp'
import h03 from '../assets/testimonials/key-handover-03.webp'
import h04 from '../assets/testimonials/key-handover-04.webp'
import h05 from '../assets/testimonials/key-handover-05.webp'
import h06 from '../assets/testimonials/key-handover-06.webp'
import h07 from '../assets/testimonials/key-handover-07.webp'
import h08 from '../assets/testimonials/key-handover-08.webp'
import h09 from '../assets/testimonials/key-handover-09.webp'
import h10 from '../assets/testimonials/key-handover-10.webp'
import h11 from '../assets/testimonials/key-handover-11.webp'

const wide = { w: 1280, h: 960 }
const photo = { w: 1280, h: 853 }

export const handovers = [
  { src: h08, ...photo, alt: 'Family holding the CIT Properties Grand Key at their new home, with the CIT team beside them' },
  { src: h05, ...wide, alt: 'A family and the CIT team holding the Grand Key Hand Over board outside a newly completed villa' },
  { src: h01, ...wide, alt: 'CIT team presenting a family with a traditional plate of fruit and gifts at the key handover' },
  { src: h07, ...photo, alt: 'Homeowners receiving the CIT Properties Grand Key and handover gifts at their front door' },
  { src: h02, ...wide, alt: 'A father and son accepting handover gifts from the CIT team as neighbours look on' },
  { src: h09, ...photo, alt: 'New homeowners with their villa nameplate, holding the Grand Key with the CIT team' },
  { src: h03, ...wide, alt: 'Homeowners receiving a plate of fruit and gifts from the CIT team at the handover' },
  { src: h11, ...photo, alt: 'A family receiving the Grand Key Hand Over board outside their new home' },
  { src: h06, ...wide, alt: 'A young family accepting handover gifts from the CIT team at their new villa' },
  { src: h04, ...wide, alt: 'The CIT team shaking hands with a new homeowner during the handover ceremony' },
  { src: h10, ...photo, alt: 'The CIT team handing a gift to a homeowner at the front door of his new home' },
]

export const quotes = []
