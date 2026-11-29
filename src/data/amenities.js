/**
 * Neerora Township amenities, as listed in the project brochure.
 * `icon` is a lucide-react icon name resolved in components/Icon.jsx.
 */
export const amenityCategories = [
  {
    id: 'outdoor',
    label: 'Outdoor',
    title: 'Outdoor Amenities',
    intro: 'Open-air spaces for gatherings, quiet moments and everyday wellbeing.',
    groups: [
      {
        title: 'Entertainment',
        icon: 'PartyPopper',
        items: [
          'Arrival Plaza',
          'Play Lawn',
          'Tree Court',
          'Senior Citizen Court',
          'Quiet Nook',
          'Party Lawn',
          'Hangout Plaza',
          'Water Feature With Bubblers',
          'Leisure Sit-Out Corner',
          'Gazebo',
          'Pets Park',
          'Birds Bath',
        ],
      },
      {
        title: 'Health & Wellness',
        icon: 'Leaf',
        items: [
          'Reflexology Pathway',
          'Meditation Lawn',
          'Aroma Garden',
          'Musical Garden',
          'Nature Trail',
          'Jogging / Walking Track',
        ],
      },
    ],
  },
  {
    id: 'kids-community',
    label: 'Kids & Community',
    title: 'Kids & Community',
    intro: 'Play, pool time, fitness and everyday facilities for the whole family.',
    groups: [
      {
        title: 'Kids Entertainment',
        icon: 'Puzzle',
        items: [
          "Children's Play Area",
          'Cognitive Play Area',
          'Hobby Pavilion',
          'Sandpit',
          'Rock Climbing Wall',
          'Swing Plaza',
          'Trampoline',
          'Interactive Floor Games',
        ],
      },
      {
        title: 'Swimming Pool Amenities',
        icon: 'Waves',
        items: ['Swimming Pool', 'Kids Pool', 'Poolside Loungers', 'Shallow Seaters', 'Water Arch'],
      },
      {
        title: 'Health & Fitness',
        icon: 'Dumbbell',
        items: ['Gym', 'Floor Workout', 'Crossfit Corner', 'Yoga / Aerobics'],
      },
      {
        title: 'Indoor Entertainment',
        icon: 'Clapperboard',
        items: ['Multipurpose Hall', 'Home Theatre'],
      },
      {
        title: 'Facilities',
        icon: 'ShieldCheck',
        items: ['Dormitory for Maids / Drivers', 'Automated Car Number Plate Scanner', 'Car Charge Bay'],
      },
    ],
  },
  {
    id: 'indoor-lifestyle',
    label: 'Indoor & Lifestyle',
    title: 'Indoor & Lifestyle',
    intro: 'Recreation and everyday conveniences, close to home.',
    groups: [
      {
        title: 'Indoor Play Area',
        icon: 'Gamepad2',
        items: ['Board Games', 'Dart Wall', 'Mini Golf', 'Soccer Pool Table', 'Game Arcade', 'Video Games Room'],
      },
      {
        title: 'Business Center Provisions',
        icon: 'BriefcaseBusiness',
        items: [
          'Learning Center',
          'Creche',
          'Convenience Store',
          'Laundry',
          'Rooftop Party Lawn',
          'Informal Seating',
          'Rooftop Meditation Lawn',
          'ATM / Bank',
          'Super Market',
          'Salon / SPA',
          'Clinic / Medical Shop',
        ],
      },
    ],
  },
]

export const amenityCount = amenityCategories.reduce(
  (n, c) => n + c.groups.reduce((m, g) => m + g.items.length, 0),
  0,
)
