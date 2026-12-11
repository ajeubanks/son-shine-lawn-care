export const BUSINESS = {
  name: 'Son Shine Lawn Care',
  phoneDisplay: '(912) 657-1129',
  phoneHref: 'tel:+19126571129',
  tagline: 'Dependable lawn care. Honest service. A difference you can see.',
  hours: [
    'Mon-Fri: 7am–6pm',
    'Saturday: 8am–2pm',
  ],
  mission:
    'Our mission is to provide dependable, high-quality lawn care and landscaping services that enhance the beauty, health, and value of every property we serve. We are committed to delivering exceptional workmanship, honest communication, and reliable service while building lasting relationships with our customers. Through hard work, attention to detail, and a passion for what we do, we strive to exceed expectations, treat every property with care and respect, and create outdoor spaces our customers can be proud of. We believe in doing every job with integrity, serving others with excellence, and honoring God through our work.',
};

export interface NavLink {
  label: string;
  path: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About Us', path: '/about' },
];

export interface Contact {
  name: string;
  phoneDisplay: string;
  phoneHref: string;
}

export const CONTACTS: Contact[] = [
  { name: 'Hal', phoneDisplay: '(912) 657-1129', phoneHref: 'tel:+19126571129' },
  { name: 'Brian', phoneDisplay: '(912) 481-4537', phoneHref: 'tel:+19124814537' },
];

export interface ServiceItem {
  number: string;
  title: string;
  points: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Lawn Maintenance',
    points: [
      'Lawn mowing, edging, and trimming',
      'Weed control and routine yard upkeep',
      'Leaf removal and seasonal cleanup',
    ],
  },
  {
    number: '02',
    title: 'Landscaping',
    points: [
      'Landscape design and installation',
      'Flower beds, shrubs, and mulch installation',
      'Yard improvements and property beautification',
    ],
  },
  {
    number: '03',
    title: 'Sprinkler Installation',
    points: [
      'New irrigation system installation',
      'Sprinkler head replacement and adjustments',
      'Irrigation system repairs and maintenance',
    ],
  },
  {
    number: '04',
    title: 'Tree Work',
    points: ['Tree removal', 'Tree trimming', 'Tree pruning', 'Tree disposal'],
  },
  {
    number: '05',
    title: 'Pressure Wash',
    points: ['Soft washing', 'Hard washing', 'Roof cleaning'],
  },
  {
    number: '06',
    title: 'Hardscaping',
    points: ['Border rock', 'Flagstone walkways'],
  },
];

export interface ValueItem {
  number: string;
  title: string;
  description: string;
}

export const CORE_VALUES: ValueItem[] = [
  {
    number: '01',
    title: 'Attention to detail',
    description: 'Sharp edges, clean lines, and a finished look—every visit.',
  },
  {
    number: '02',
    title: 'Honest communication',
    description: 'Clear expectations, responsive service, and no surprises.',
  },
  {
    number: '03',
    title: 'Respect for your property',
    description: 'We work carefully, clean thoroughly, and treat every home with care.',
  },
];

export const NEIGHBORHOODS = [
  'Rincon, GA',
  'Guyton, GA',
  'Screven County, GA',
  'Savannah, GA',
  'Brooklet, GA',
  'Pooler, GA',
  'Statesboro, GA',
];

export const SERVICE_AREA_GROUPS = [
  'Rincon, Guyton & Brooklet',
  'Savannah, Pooler & Statesboro',
  'Screven County & surrounding areas',
];

export interface WorkPhoto {
  src: string;
  alt: string;
}

export const WORK_PHOTOS: WorkPhoto[] = [
  {
    src: '/images/B9D7D9B4-4EB7-47AC-BAF8-86E7D7366C12.jpeg',
    alt: 'Finished front yard with a curved paver driveway, fresh lawn, and mulched beds',
  },
  {
    src: '/images/B364EB0E-5537-4882-A525-EDAB7EFF6258.jpeg',
    alt: 'Curved lawn island edged with stone and a planted center bed',
  },
  {
    src: '/images/262E2F22-8747-4BEB-97B3-94F894F7CE19.jpeg',
    alt: 'Paver driveway leading to a landscaped home entrance',
  },
  {
    src: '/images/98743CBC-9145-4124-9E3E-2CEB8573B5D0.jpeg',
    alt: 'Mulched planting bed with shrubs along a curved driveway',
  },
  {
    src: '/images/06220CCC-26BB-433C-A20E-60F9F8323AEE.jpeg',
    alt: 'Flagstone-style walkway and fresh beds beside a paver driveway',
  },
];
