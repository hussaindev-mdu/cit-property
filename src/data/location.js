/**
 * Location information for Neerora Township, taken from the project brochure.
 * Travel times are reproduced exactly as printed — update only if the source changes.
 */
export const localities = [
  { name: 'Guduvancherry Bus Terminus (GST)', time: '15 min', icon: 'Bus' },
  { name: 'Guduvancherry Railway Station', time: '20 min', icon: 'Train' },
  { name: 'Kilambakkam Bus Terminus / Metro', time: '25 min', icon: 'TramFront' },
  { name: 'Station Vandalur', time: '30 min', icon: 'Train' },
]

export const nearby = [
  {
    id: 'schools',
    title: 'Schools',
    icon: 'School',
    items: [
      'SRM Public School',
      'Velammal Vidyalaya',
      'Sri MAA CBSE Vidyalaya School',
      'Sri Sankara Vidyalaya',
      'Bharathiyar Matric School',
      'St. Johns Matric School',
    ],
  },
  {
    id: 'hospitals',
    title: 'Hospitals',
    icon: 'Hospital',
    items: [
      'Deepam Hospital',
      'RKP Multispecialty Hospital',
      'One Health Speciality Hospital',
      'Nandhivaram PHC Govt Hospital',
      'Thangam Hospital',
    ],
  },
  {
    id: 'colleges',
    title: 'Colleges',
    icon: 'GraduationCap',
    items: [
      'Apollo Arts & Science College',
      'SRM Institute of Science & Technology',
      'Government Law College',
      'Vidhya Sagar Group of Education',
    ],
  },
  {
    id: 'companies',
    title: 'Companies',
    icon: 'Briefcase',
    items: ['Zoho', 'Accenture', 'Sutherland', 'IT Hub'],
  },
]

/** "Why Guduvancherry?" — brochure page 4 */
export const whyGuduvancherry = {
  intro:
    'Guduvancherry is fast emerging as one of the most sought-after real estate destinations in Chennai. Known for its strategic location, rapid infrastructure growth and strong connectivity, it offers the perfect blend of urban convenience and peaceful living.',
  points: [
    {
      icon: 'Compass',
      title: 'Strategic Location',
      text: 'Positioned along GST Road (NH-45), with access to Chennai city, Tambaram, Chengalpattu and the OMR IT corridor.',
    },
    {
      icon: 'Landmark',
      title: 'Infrastructure Growth',
      text: 'Educational institutions, reputed schools, colleges, hospitals and shopping zones nearby.',
    },
    {
      icon: 'Navigation',
      title: 'Excellent Connectivity',
      text: 'Suburban railway station, frequent bus services and proximity to the proposed Metro extension.',
    },
    {
      icon: 'House',
      title: 'Affordable Housing Options',
      text: 'Modern apartments, villas and plots at budget-friendly prices compared with Chennai city limits.',
    },
  ],
}

/** "A Perfect Address for Happy Living" — brochure page 5 */
export const locationBenefits = [
  {
    icon: 'Route',
    title: 'Seamless Connectivity',
    text: 'Situated along a well-developed main road network, ensuring smooth access to Chennai city, GST Road and key highways. Railway connectivity with suburban train services linking you to Tambaram, Chengalpattu and beyond.',
  },
  {
    icon: 'Briefcase',
    title: 'Workplace Convenience',
    text: 'Close to IT hubs, industrial corridors and corporate offices, reducing travel time and giving you more hours with your loved ones.',
  },
  {
    icon: 'BookOpen',
    title: 'Education & Knowledge Hub',
    text: 'Surrounded by schools, colleges and educational institutions, ensuring your children have access to quality education close to home.',
  },
]
