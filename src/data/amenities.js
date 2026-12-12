/**
 * Neerora Township amenities, exactly the 25 listed in the Final Brochure
 * (page 7), grouped for the tabs on the project page.
 * `icon` is a lucide-react icon name resolved in components/Icon.jsx.
 */
export const amenityCategories = [
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    title: 'Lifestyle & Recreation',
    intro: 'A club house, pools, parks and sports for every age.',
    groups: [
      {
        title: 'Club & Fitness',
        icon: 'Dumbbell',
        items: ['Club House', 'Multipurpose Hall', 'Gym', 'Indoor Games'],
      },
      {
        title: 'Pools, Parks & Sports',
        icon: 'Waves',
        items: ['Swimming Pool', 'Kids Swimming Pool', "Children's Park Area", 'Elder Park Area', 'Sports Court', 'Walking & Jogging Track'],
      },
    ],
  },
  {
    id: 'conveniences',
    label: 'Conveniences',
    title: 'Everyday Conveniences',
    intro: 'Shopping, health care and a temple inside the community.',
    groups: [
      {
        title: 'Shopping & Services',
        icon: 'ShoppingBag',
        items: ['Super Market', 'Commercial Shops', 'ATM', 'Unisex Salon'],
      },
      {
        title: 'Health Care',
        icon: 'Hospital',
        items: ['Health Care', 'Pharmacy'],
      },
      {
        title: 'Spiritual',
        icon: 'Landmark',
        items: ['Vinayagar Temple'],
      },
    ],
  },
  {
    id: 'infrastructure',
    label: 'Safety & Infrastructure',
    title: 'Safety & Infrastructure',
    intro: 'Secure, well-lit streets with modern utilities.',
    groups: [
      {
        title: 'Safety & Security',
        icon: 'ShieldCheck',
        items: ['24×7 Security & Access', 'Surveillance CCTV Cameras', 'Overall Compound Wall'],
      },
      {
        title: 'Infrastructure',
        icon: 'Route',
        items: ['Underground Electricity', 'Sewage Treatment Plant (STP)', 'Street Lights', 'Concrete Paver Block Roads'],
      },
      {
        title: 'Green Spaces',
        icon: 'Trees',
        items: ['Avenue Trees'],
      },
    ],
  },
]

export const amenityCount = amenityCategories.reduce(
  (n, c) => n + c.groups.reduce((m, g) => m + g.items.length, 0),
  0,
)
