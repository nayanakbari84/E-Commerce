export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Marcus Vance',
    role: 'Track Day Instructor · Austin, TX',
    bike: 'TORQ Apex RR 1000',
    rating: 5,
    quote:
      'Delivery arrived inside an enclosed climate crate with every bolt torqued to factory spec. The Apex RR holds a line through tight switchbacks like a full-blown race bike.',
    date: 'Nov 2026',
  },
  {
    id: 'rev-2',
    name: 'Elena Rostova',
    role: 'Long-Distance Rider · Denver, CO',
    bike: 'Nordic Ridge 900 ADV',
    rating: 5,
    quote:
      'Compared three adventure bikes side by side on the site, dialed in my suspension setup before shipping, and rode 2,400 miles across the Rockies without a single hiccup.',
    date: 'Oct 2026',
  },
  {
    id: 'rev-3',
    name: 'Devon Takahashi',
    role: 'Industrial Designer · Seattle, WA',
    bike: 'Voltara SR-1 & Carbon Aero Helmet',
    rating: 5,
    quote:
      'From the spec sheets to the checkout experience, everything feels built by people who genuinely ride. The helmet fits true to size and cuts wind noise dramatically on the highway.',
    date: 'Dec 2026',
  },
];

export const PILLARS = [
  {
    num: '01',
    title: 'Enclosed White-Glove Delivery',
    desc: 'Every motorcycle ships fully assembled, fluid-checked, and strapped in a GPS-tracked enclosed carrier directly to your garage.',
  },
  {
    num: '02',
    title: 'Track-Ready Inspection',
    desc: 'Master technicians complete a 62-point torque, ECU diagnostic, and suspension baseline check before your bike leaves the floor.',
  },
  {
    num: '03',
    title: '3-Year Factory Warranty',
    desc: 'Ride with confidence backed by unlimited-mileage powertrain protection and 24/7 roadside recovery nationwide.',
  },
  {
    num: '04',
    title: 'Flexible 0% APR Financing',
    desc: 'Split your motorcycle or gear build into transparent monthly plans with instant digital pre-approval and zero hidden fees.',
  },
];

export const PROMO_CODES = {
  TORQ10: {
    code: 'TORQ10',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    label: '10% off your entire order',
  },
  RIDE500: {
    code: 'RIDE500',
    type: 'fixed',
    value: 500,
    minSubtotal: 10000,
    label: '$500 off motorcycle orders over $10,000',
  },
};

export const DELIVERY_OPTIONS = [
  {
    id: 'enclosed',
    title: 'White-Glove Enclosed Crate',
    desc: 'Fully assembled, GPS-tracked delivery with doorstep walkaround (3–5 business days)',
    price: 299,
    freeOver: 20000,
    days: 4,
  },
  {
    id: 'standard',
    title: 'Standard Insured Carrier',
    desc: 'Insured freight or express parcel shipping for motorcycles and gear (5–8 business days)',
    price: 49,
    freeOver: 500,
    days: 6,
  },
  {
    id: 'pickup',
    title: 'TORQ Showroom Pickup',
    desc: 'Collect at our flagship Austin, Los Angeles, or Seattle performance hub (Ready in 48h)',
    price: 0,
    freeOver: 0,
    days: 2,
  },
];

export const ABOUT_STATS = [
  { value: '14K+', label: 'Motorcycles Delivered Nationwide' },
  { value: '62-PT', label: 'Pre-Delivery Technical Inspection' },
  { value: '4.9/5', label: 'Verified Rider Satisfaction' },
  { value: '38', label: 'Certified Service Partner Hubs' },
];

export const ABOUT_MILESTONES = [
  {
    year: '2019',
    title: 'Founded in Austin',
    desc: 'Started as a boutique garage specializing in track-prepped superbikes and carbon aerodynamics.',
  },
  {
    year: '2021',
    title: 'Direct-to-Rider Logistics',
    desc: 'Launched our enclosed white-glove carrier fleet so riders nationwide receive showroom-ready bikes.',
  },
  {
    year: '2024',
    title: 'Riding Gear Division',
    desc: 'Introduced ECE 22.06 forged carbon helmets, CE Level 2 leather armor, and titanium exhaust systems.',
  },
  {
    year: '2026',
    title: 'Next-Gen Performance Fleet',
    desc: 'Curating flagship European, Japanese, and bespoke custom machines under one seamless digital showroom.',
  },
];

export const FAQS = [
  {
    q: 'How does motorcycle shipping work when I order online?',
    a: 'All motorcycles are crated or rolled into air-ride enclosed trailers, fully insured for the full purchase price. Before dispatch, a master technician runs a 62-point inspection and emails you the signed checklist.',
  },
  {
    q: 'Can I return a motorcycle or gear if it is not the right fit?',
    a: 'Riding gear and parts qualify for free 30-day returns in unused condition. Motorcycles are covered by our 14-day or 100-mile rider satisfaction exchange guarantee.',
  },
  {
    q: 'Do you handle title, registration, and temporary plates?',
    a: 'Yes. After checkout, our concierge team contacts you within 24 hours with a digital packet to finalize state registration, tax documentation, and a 30-day temporary tag.',
  },
  {
    q: 'Are promo codes valid on both motorcycles and gear?',
    a: 'Use code TORQ10 for 10% off any order, or RIDE500 for $500 off orders exceeding $10,000. Only one promo code can be applied per order.',
  },
  {
    q: 'Can I book a test ride before buying?',
    a: 'Absolutely. Use the contact form on this page to request a private test ride at our Austin, Los Angeles, or Seattle performance hubs.',
  },
];

export const SHOWROOMS = [
  {
    city: 'Austin Flagship',
    address: '412 Congress Garage Blvd, Austin, TX 78701',
    phone: '+1 (512) 555-0194',
    hours: 'Mon–Sat: 9:00 AM – 7:00 PM · Sun: 11:00 AM – 5:00 PM',
  },
  {
    city: 'Los Angeles Hub',
    address: '1890 Abbot Kinney Way, Venice, CA 90291',
    phone: '+1 (310) 555-0148',
    hours: 'Mon–Sat: 10:00 AM – 7:00 PM · Sun: Closed',
  },
  {
    city: 'Seattle Studio',
    address: '724 Elliott Ave W, Seattle, WA 98119',
    phone: '+1 (206) 555-0172',
    hours: 'Tue–Sun: 10:00 AM – 6:00 PM · Mon: Closed',
  },
];
