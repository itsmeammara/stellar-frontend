export interface SubwayLine {
  line: string;
  color: string;
  textColor?: string;
  station: string;
}

export interface PropertyUnit {
  id: string;
  unitNumber: string;
  beds: number;
  bedsLabel: string;
  baths: number;
  price: number;
  priceLabel: string;
  sqft: number;
  availableDate: string;
  leaseTerm: string;
  gallery: string[];
  floorPlanImage: string;
  description: string;
  has3DTour?: boolean;
}

export interface PropertyFAQ {
  question: string;
  answer: string;
}

export interface PropertyDetail {
  slug: string;
  title: string;
  address: string;
  neighborhood: string;
  specialOffer?: string;
  about: string;
  aboutExtended: string;
  neighborhoodAbout: string;
  leasingAgent: {
    name: string;
    title: string;
    phone: string;
    email: string;
    avatar: string;
  };
  officeHours: { day: string; hours: string }[];
  subways: SubwayLine[];
  amenities: string[];
  apartmentFeatures: string[];
  faqs: PropertyFAQ[];
  photos: string[];
  availableUnits: PropertyUnit[];
  similarSlugs: string[];
}

const DEFAULT_AGENT = {
  name: 'Ria Hutson',
  title: 'Senior Leasing Specialist',
  phone: '(212) 595-1666',
  email: 'leasing@stellarmanagement.com',
  avatar:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=85',
};

const DEFAULT_OFFICE_HOURS = [
  { day: 'Monday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Tuesday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Wednesday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Thursday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Friday', hours: '9:00 AM – 5:00 PM' },
  { day: 'Saturday', hours: '10:00 AM – 5:00 PM' },
  { day: 'Sunday', hours: '11:00 AM – 4:00 PM' },
];

const DEFAULT_FAQS: PropertyFAQ[] = [
  {
    question: 'What is included in the monthly rent?',
    answer:
      'Monthly rent includes heat, hot water, cooking gas in select residences, and full access to building amenities unless otherwise noted in your lease.',
  },
  {
    question: 'Are pets allowed in the building?',
    answer:
      'Yes, our residences are pet-friendly. Breed and weight guidelines apply—please contact our leasing office for specific details.',
  },
  {
    question: 'What is required to submit a rental application?',
    answer:
      'Applicants typically provide photo ID, recent pay stubs or an offer letter, bank statements, and complete our online credit and background screening.',
  },
  {
    question: 'Do you offer virtual or 3D tours?',
    answer:
      'Yes, select apartments feature interactive 3D tours and live virtual walk-throughs with our leasing team.',
  },
];

const SHARED_GALLERY_SET = [
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1400&q=85',
];

const FLOOR_PLAN_IMAGE =
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1400&q=85';

export const PROPERTIES_DATA: PropertyDetail[] = [
  {
    slug: '1795-riverside-drive',
    title: '1795 Riverside Drive',
    address: '1795 Riverside Drive, New York, NY 10034',
    neighborhood: 'Upper Manhattan',
    specialOffer: 'Up to 1 Month Free on select 2- to 4-bedroom residences.',
    about:
      'Overlooking Fort Tryon Park and the Hudson River, 1795 Riverside Drive blends classic pre-war proportions with thoughtfully renovated modern interiors.',
    aboutExtended:
      'Residences feature high ceilings, restored hardwood floors, windowed eat-in kitchens with stainless steel appliances, and abundant natural light. Enjoy effortless access to scenic park trails, local cafes, and express subway lines.',
    neighborhoodAbout:
      'Washington Heights and Inwood offer lush parkland, historic architecture, and vibrant neighborhood dining along Broadway and Dyckman Street—just minutes from Midtown via the A express.',
    leasingAgent: DEFAULT_AGENT,
    officeHours: DEFAULT_OFFICE_HOURS,
    subways: [
      { line: 'A', color: '#0039A6', station: 'Dyckman St (3 min walk)' },
      { line: '1', color: '#EE352E', station: 'Dyckman St (5 min walk)' },
      { line: 'C', color: '#0039A6', station: '168th St (10 min)' },
    ],
    amenities: [
      'Live-in Superintendent',
      'Elevator',
      'Laundry Room',
      'Package Room',
      'Bike Storage',
      'Pet Friendly',
      '24/7 Emergency Maintenance',
      'Online Resident Portal',
    ],
    apartmentFeatures: [
      'Hardwood Floors',
      'Stainless Steel Appliances',
      'Quartz Countertops',
      'Dishwasher',
      'High Ceilings',
      'Generous Closet Space',
      'Oversized Windows',
      'In-Unit Washer/Dryer (Select Units)',
    ],
    faqs: DEFAULT_FAQS,
    photos: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1500&q=85',
      ...SHARED_GALLERY_SET,
    ],
    availableUnits: [
      {
        id: '09NR',
        unitNumber: '09NR',
        beds: 3,
        bedsLabel: '3 beds',
        baths: 2,
        price: 3850,
        priceLabel: '$3,850',
        sqft: 1240,
        availableDate: 'Available now',
        leaseTerm: '12 or 24 months • 1 month free on 13-month lease',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description:
          'Expansive three-bedroom corner home featuring western exposures, a windowed chef’s kitchen, and generous living and dining areas.',
      },
      {
        id: '4B',
        unitNumber: '4B',
        beds: 2,
        bedsLabel: '2 beds',
        baths: 1,
        price: 3239,
        priceLabel: '$3,239',
        sqft: 960,
        availableDate: 'Available now',
        leaseTerm: '12 months',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description:
          'Bright two-bedroom residence with refinished oak flooring, stainless steel appliances, and serene courtyard views.',
      },
      {
        id: '12A',
        unitNumber: '12A',
        beds: 4,
        bedsLabel: '4 beds',
        baths: 2,
        price: 4895,
        priceLabel: '$4,895',
        sqft: 1520,
        availableDate: 'May 1',
        leaseTerm: '12 or 24 months',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description:
          'Rare four-bedroom residence with panoramic park views, dual full baths, and in-unit laundry.',
      },
    ],
    similarSlugs: ['windermere-west-end', 'the-paris', '167-175-west-81st-street', '50-west-97th-street'],
  },
  {
    slug: 'ip-collection',
    title: 'IP Collection',
    address: '310 Greenwich Street, New York, NY 10013',
    neighborhood: 'Lower Manhattan',
    specialOffer: 'Complimentary 3-Month Fitness Club Membership for new leases.',
    about:
      'Set in the heart of Tribeca, IP Collection delivers contemporary downtown living with private balconies, sweeping river views, and curated resident lounges.',
    aboutExtended:
      'Every apartment is outfitted with custom Italian cabinetry, wide-plank oak floors, and sleek marble bathrooms. Residents enjoy a 24-hour attended lobby, landscaped courtyard, and immediate proximity to Hudson River Park.',
    neighborhoodAbout:
      'Tribeca combines cobblestone charm, acclaimed restaurants, boutique galleries, and waterfront greenways with unmatched transit connectivity.',
    leasingAgent: DEFAULT_AGENT,
    officeHours: DEFAULT_OFFICE_HOURS,
    subways: [
      { line: '1', color: '#EE352E', station: 'Franklin St (2 min walk)' },
      { line: '2', color: '#EE352E', station: 'Chambers St (4 min walk)' },
      { line: '3', color: '#EE352E', station: 'Chambers St (4 min walk)' },
      { line: 'A', color: '#0039A6', station: 'Chambers St (5 min walk)' },
      { line: 'C', color: '#0039A6', station: 'Chambers St (5 min walk)' },
    ],
    amenities: [
      '24-Hour Attended Lobby',
      'Fitness Center',
      'Landscaped Courtyard',
      'Resident Lounge',
      'Package Concierge',
      'Bike Room',
      'Laundry Facility',
      'Pet Friendly',
    ],
    apartmentFeatures: [
      'Private Balcony (Select Units)',
      'Wide-Plank Oak Floors',
      'Stainless Steel Appliances',
      'Dishwasher',
      'Central Air',
      'Marble Bath',
      'Custom Closets',
      'River Views',
    ],
    faqs: DEFAULT_FAQS,
    photos: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1500&q=85',
      ...SHARED_GALLERY_SET,
    ],
    availableUnits: [
      {
        id: '14C',
        unitNumber: '14C',
        beds: 1,
        bedsLabel: '1 bed',
        baths: 1,
        price: 6095,
        priceLabel: '$6,095',
        sqft: 785,
        availableDate: 'Available now',
        leaseTerm: '12 or 24 months',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description:
          'Sun-drenched high-floor one-bedroom with open Tribeca skyline views, private balcony, and modern chef’s kitchen.',
      },
    ],
    similarSlugs: ['embassy-house', 'windermere-west-end', 'the-paris', '1795-riverside-drive'],
  },
  {
    slug: 'embassy-house',
    title: 'Embassy House',
    address: '301 East 47th Street, New York, NY 10017',
    neighborhood: 'Midtown Manhattan',
    about:
      'Positioned steps from the United Nations and Grand Central, Embassy House offers serene full-service residences in Turtle Bay.',
    aboutExtended:
      'Apartments feature generous layouts, updated kitchens, ample storage, and quiet double-pane windows. A 24-hour doorman, landscaped roof deck, and on-site parking make daily Midtown life effortless.',
    neighborhoodAbout:
      'Midtown East and Turtle Bay blend tree-lined residential blocks, pocket parks, and classic steakhouses with quick access to every major Midtown transit hub.',
    leasingAgent: DEFAULT_AGENT,
    officeHours: DEFAULT_OFFICE_HOURS,
    subways: [
      { line: 'E', color: '#0039A6', station: 'Lexington Ave / 53rd St (5 min)' },
      { line: 'M', color: '#FF6319', station: 'Lexington Ave / 53rd St (5 min)' },
      { line: '6', color: '#00933C', station: '51st St (6 min)' },
      { line: '4', color: '#00933C', station: 'Grand Central (7 min)' },
    ],
    amenities: [
      '24-Hour Doorman',
      'Landscaped Roof Deck',
      'On-Site Garage',
      'Elevator',
      'Laundry Room',
      'Live-in Super',
      'Package Room',
      'Pet Friendly',
    ],
    apartmentFeatures: [
      'Hardwood Flooring',
      'Renovated Kitchen',
      'Dishwasher',
      'Ample Closets',
      'Through-Wall A/C',
      'Double-Pane Windows',
    ],
    faqs: DEFAULT_FAQS,
    photos: [
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1500&q=85',
      ...SHARED_GALLERY_SET,
    ],
    availableUnits: [
      {
        id: '6D',
        unitNumber: '6D',
        beds: 0,
        bedsLabel: 'Studio',
        baths: 1,
        price: 3800,
        priceLabel: '$3,800',
        sqft: 520,
        availableDate: 'Available now',
        leaseTerm: '12 months',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description:
          'Efficiently designed alcove studio with separate sleeping area, updated kitchen, and bright southern exposure.',
      },
      {
        id: '11A',
        unitNumber: '11A',
        beds: 2,
        bedsLabel: '2 beds',
        baths: 2,
        price: 5950,
        priceLabel: '$5,950',
        sqft: 1120,
        availableDate: 'Available now',
        leaseTerm: '12 or 24 months',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description:
          'Corner two-bedroom, two-bath residence with expansive living room and windowed dining nook.',
      },
    ],
    similarSlugs: ['ip-collection', 'windermere-west-end', 'the-paris', '1795-riverside-drive'],
  },
  {
    slug: 'windermere-west-end',
    title: 'Windermere West End',
    address: '666 West End Avenue, New York, NY 10025',
    neighborhood: 'Upper West Side',
    specialOffer: 'Special offer: Up to 1 Month Free + Reduced Security Deposit.',
    about:
      'A landmark pre-war address on West End Avenue, Windermere West End pairs timeless Beaux-Arts craftsmanship with bespoke modern residences.',
    aboutExtended:
      'Just one block from Riverside Park, every residence showcases soaring ceilings, custom millwork, Sub-Zero and Bosch appliances, and spa-inspired marble baths. Full-time concierge and curated amenities elevate everyday living.',
    neighborhoodAbout:
      'The Upper West Side is celebrated for Riverside and Central Parks, gourmet markets, cultural institutions, and quiet tree-lined residential avenues.',
    leasingAgent: DEFAULT_AGENT,
    officeHours: DEFAULT_OFFICE_HOURS,
    subways: [
      { line: '1', color: '#EE352E', station: '96th St (2 min walk)' },
      { line: '2', color: '#EE352E', station: '96th St (2 min walk)' },
      { line: '3', color: '#EE352E', station: '96th St (2 min walk)' },
      { line: 'B', color: '#FF6319', station: '96th St (6 min walk)' },
      { line: 'C', color: '#0039A6', station: '96th St (6 min walk)' },
    ],
    amenities: [
      '24-Hour Concierge',
      'Fitness Studio',
      'Children’s Playroom',
      'Landscaped Roof Terrace',
      'Bike Storage',
      'Cold Storage',
      'Live-in Resident Manager',
      'Pet Spa',
    ],
    apartmentFeatures: [
      'In-Unit Washer & Dryer',
      'Bosch & Sub-Zero Appliances',
      'Herringbone Oak Floors',
      'Central Air Conditioning',
      'Marble Bathrooms',
      'Soaring 10ft Ceilings',
      'Custom Walk-In Closets',
      '3D Virtual Tour Available',
    ],
    faqs: DEFAULT_FAQS,
    photos: [
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1500&q=85',
      ...SHARED_GALLERY_SET,
    ],
    availableUnits: [
      {
        id: '09NR',
        unitNumber: '09NR',
        beds: 3,
        bedsLabel: '3 beds',
        baths: 3,
        price: 10995,
        priceLabel: '$10,995',
        sqft: 1840,
        availableDate: 'Available now',
        leaseTerm: '12 or 24 months • 1 month free on 14-month lease',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        has3DTour: true,
        description:
          'Gracious three-bedroom, three-bath Upper West Side residence featuring a sunlit corner living room, chef’s kitchen with island seating, and primary suite with walk-in closet.',
      },
    ],
    similarSlugs: ['the-paris', '167-175-west-81st-street', '50-west-97th-street', '1795-riverside-drive'],
  },
  {
    slug: 'the-paris',
    title: 'The Paris',
    address: '752 West End Avenue, New York, NY 10025',
    neighborhood: 'Upper West Side',
    about:
      'Built in 1925 and thoughtfully restored, The Paris offers classic Upper West Side elegance with modern conveniences and park views.',
    aboutExtended:
      'Residences feature classic pre-war layouts, eat-in kitchens, and abundant natural light. Enjoy a full-time doorman, fitness center, and landscaped roof deck.',
    neighborhoodAbout:
      'Moments from Riverside Park and Broadway’s favorite neighborhood markets, cafes, and express subway stops.',
    leasingAgent: DEFAULT_AGENT,
    officeHours: DEFAULT_OFFICE_HOURS,
    subways: [
      { line: '1', color: '#EE352E', station: '96th St (1 min walk)' },
      { line: '2', color: '#EE352E', station: '96th St (1 min walk)' },
      { line: '3', color: '#EE352E', station: '96th St (1 min walk)' },
    ],
    amenities: ['24-Hour Doorman', 'Fitness Center', 'Roof Deck', 'Laundry Room', 'Bike Room'],
    apartmentFeatures: ['Hardwood Floors', 'Stainless Steel Appliances', 'High Ceilings', 'Dishwasher'],
    faqs: DEFAULT_FAQS,
    photos: [
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1500&q=85',
      ...SHARED_GALLERY_SET,
    ],
    availableUnits: [
      {
        id: '7E',
        unitNumber: '7E',
        beds: 2,
        bedsLabel: '2 beds',
        baths: 2,
        price: 6850,
        priceLabel: '$6,850',
        sqft: 1180,
        availableDate: 'Available now',
        leaseTerm: '12 months',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description: 'Classic two-bedroom, two-bath residence with pre-war proportions and open West End Avenue views.',
      },
    ],
    similarSlugs: ['windermere-west-end', '167-175-west-81st-street', '50-west-97th-street', '1795-riverside-drive'],
  },
  {
    slug: '167-175-west-81st-street',
    title: '167-175 West 81st Street',
    address: '167 West 81st Street, New York, NY 10024',
    neighborhood: 'Upper West Side',
    about:
      'Intimate brownstone-inspired residences nestled on a quiet, tree-lined block just steps from the American Museum of Natural History.',
    aboutExtended:
      'Each apartment has been renovated with contemporary finishes while preserving original townhouse charm.',
    neighborhoodAbout:
      'Prime Upper West Side living between Amsterdam and Columbus Avenues with Central Park two blocks east.',
    leasingAgent: DEFAULT_AGENT,
    officeHours: DEFAULT_OFFICE_HOURS,
    subways: [
      { line: 'B', color: '#FF6319', station: '81st St – Museum of Natural History (2 min)' },
      { line: 'C', color: '#0039A6', station: '81st St – Museum of Natural History (2 min)' },
      { line: '1', color: '#EE352E', station: '79th St (4 min)' },
    ],
    amenities: ['Virtual Doorman', 'Laundry Room', 'Live-in Super', 'Pet Friendly'],
    apartmentFeatures: ['Exposed Brick', 'Hardwood Floors', 'Quartz Kitchen', 'Dishwasher'],
    faqs: DEFAULT_FAQS,
    photos: [
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1500&q=85',
      ...SHARED_GALLERY_SET,
    ],
    availableUnits: [
      {
        id: '3A',
        unitNumber: '3A',
        beds: 1,
        bedsLabel: '1 bed',
        baths: 1,
        price: 4450,
        priceLabel: '$4,450',
        sqft: 710,
        availableDate: 'Available now',
        leaseTerm: '12 months',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description: 'Charming one-bedroom overlooking tree-lined West 81st Street with decorative fireplace and modern kitchen.',
      },
    ],
    similarSlugs: ['windermere-west-end', 'the-paris', '50-west-97th-street', 'embassy-house'],
  },
  {
    slug: '50-west-97th-street',
    title: '50 West 97th Street',
    address: '50 West 97th Street, New York, NY 10025',
    neighborhood: 'Upper West Side',
    about:
      'Modern high-rise residences near Central Park West offering expansive floor plans, private terraces, and full-service amenities.',
    aboutExtended:
      'Designed for contemporary comfort with newly renovated lobbies, fitness facilities, and serene landscaped gardens.',
    neighborhoodAbout:
      'Conveniently situated near Central Park, Columbus Square shopping, and B/C/1/2/3 subway lines.',
    leasingAgent: DEFAULT_AGENT,
    officeHours: DEFAULT_OFFICE_HOURS,
    subways: [
      { line: 'B', color: '#FF6319', station: '96th St (2 min walk)' },
      { line: 'C', color: '#0039A6', station: '96th St (2 min walk)' },
      { line: '1', color: '#EE352E', station: '96th St (4 min walk)' },
      { line: '2', color: '#EE352E', station: '96th St (4 min walk)' },
      { line: '3', color: '#EE352E', station: '96th St (4 min walk)' },
    ],
    amenities: ['24-Hour Doorman', 'Fitness Room', 'Courtyard Garden', 'On-Site Parking', 'Laundry'],
    apartmentFeatures: ['Private Terrace (Select Units)', 'Stainless Steel Appliances', 'Abundant Closets', 'Central A/C'],
    faqs: DEFAULT_FAQS,
    photos: [
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1500&q=85',
      ...SHARED_GALLERY_SET,
    ],
    availableUnits: [
      {
        id: '15D',
        unitNumber: '15D',
        beds: 2,
        bedsLabel: '2 beds',
        baths: 2,
        price: 5800,
        priceLabel: '$5,800',
        sqft: 1090,
        availableDate: 'Available now',
        leaseTerm: '12 months',
        gallery: SHARED_GALLERY_SET,
        floorPlanImage: FLOOR_PLAN_IMAGE,
        description: 'High-floor two-bedroom with open Central Park glimpses, split-bedroom layout, and modern finishes.',
      },
    ],
    similarSlugs: ['windermere-west-end', 'the-paris', '167-175-west-81st-street', '1795-riverside-drive'],
  },
];

export function getPropertyBySlug(slug: string): PropertyDetail {
  return (
    PROPERTIES_DATA.find((item) => item.slug === slug) ?? PROPERTIES_DATA[0]
  );
}

export function getSimilarProperties(property: PropertyDetail): PropertyDetail[] {
  return property.similarSlugs
    .map((slug) => PROPERTIES_DATA.find((item) => item.slug === slug))
    .filter((item): item is PropertyDetail => Boolean(item));
}
