export const BUSINESS = {
  name: 'Harichandra Graphics',
  wordmarkPrimary: 'HARICHANDRA',
  wordmarkAccent: 'Graphics',
  eyebrow: 'Design | Printing | Branding | Solutions',
  tagline: 'Designing & printing solutions. Every business @ one place.',
  subline: 'Serving Bhosari, MIDC and Pune since 2017.',
  heroTitle: 'Every business, one print shop.',
  heroLead:
    'From ID cards and visiting cards to shop sign boards and vinyl, Harichandra Graphics designs and prints it all in Bhosari, Pune.',
  foundingYear: 2017,
  copyright: '© 2027 Harichandra Graphics. High quality printing.',
  logoUrl: 'https://harichandragraphics.com/assets/images/logo.svg',
  address: {
  line1: 'T-Block, Sr. No. 190, Opp. Bharat Gujar Gas,',
  line2: 'Near Hotel Fern, Bhosari MIDC, Pune 411026',
  region: 'Maharashtra',
  country: 'India',
  full: 'T-Block, Sr. No. 190, Opp. Bharat Gujar Gas, Near Hotel Fern, Bhosari MIDC, Pune 411026',
},
  hours: {
    label: 'Open daily',
    range: '9:00 AM - 8:00 PM',
    short: '9 AM - 8 PM',
    days: 'Monday – Sunday (7 days a week)',
  },
  contacts: [
  {
    phones: [
      {
        display: '+91 95884 20074',
        raw: '919588420074',
        whatsapp: true,
        label: 'WhatsApp / Call',
      },
      {
        display: '+91 9699610074',
        raw: '919699610074',
        whatsapp: false,
        label: 'Call',
      },
    ],
  },
],
  primaryWhatsapp: '919588420074',
  email: 'harichandragraphics@gmail.com',
  mapsDirectionsUrl:
  'https://www.google.com/maps/search/?api=1&query=T-Block+Sr+No+190+Opp+Bharat+Gujar+Gas+Near+Hotel+Fern+Bhosari+MIDC+Pune+411026',
  mapsEmbedUrl:
  'https://www.google.com/maps?q=T-Block+Sr+No+190+Opp+Bharat+Gujar+Gas+Near+Hotel+Fern+Bhosari+MIDC+Pune+411026&output=embed',
  justdial: {
    rating: '5.0',
    ratingCount: 2,
    label: 'Rated on Justdial, 2 ratings',
    url: 'https://www.justdial.com/Pune/Harichandra-Graphics-Near-Mumbai-Pun-Bhosari-Industrial-Estate/020PXX20-XX20-200818021516-T6H2_BZDET',
  },
};

export const HERO_ROTATING_SERVICES = [
  'Vinyl Printing',
  'ID Cards & Lanyards',
  'ACP & LED Sign Boards',
  'UV Printing',
  'Canvas Prints',
  'Frosted Glass Film',
  'Business Cards',
  'Safety 5S & ISO Posters',
  'Laser Engraving',
];

export const STATS = [
  { value: '2017', label: 'Printing in Bhosari since', accent: 'cyan' },
  { value: '35+', label: 'Products & services', accent: 'magenta' },
  { value: '5.0 ★', label: 'Justdial rating (2 ratings)', accent: 'brass' },
  { value: '7 days', label: 'Open 9 AM – 8 PM', accent: 'cyan' },
];

export const ABOUT = {
  heading: 'Design, print & branding under one roof in Bhosari.',
  paragraphs: [
    'We are a designing and printing shop in Bhosari Industrial Estate, Pune, serving local businesses since 2017. Every business should find its design, printing and branding in one place.',
    'Our work covers ID cards, visiting cards, brochures, bill books and stationery; vinyl, flex and UV printing; canvas and retro prints; frosted glass film; roll-up standees; wall and vehicle branding; night-glow sign boards and fabric printing. We also make rubber stamps, SS name plates, brass letters, acrylic LED boards and do laser engraving.',
  ],
  highlights: [
    { title: 'Since 2017', desc: 'Printing in Bhosari.' },
    { title: '5.0 on Justdial', desc: 'Rated by our customers.' },
    { title: 'Open daily', desc: '9:00 AM to 8:00 PM.' },
  ],
};

export const FEATURED_ID_CARD = {
  eyebrow: 'Most asked',
  heading: 'ID card printing',
  description:
    'Staff, student and visitor ID cards printed on PVC with photo, logo and barcode or QR, plus lanyards, card holders and magnetic badges.',
  bullets: [
    'Single card or bulk orders',
    'Lanyards and holders in the same job',
    'Design help if you only have a photo and a logo',
  ],
  whatsappUrl: 'https://wa.me/919588420074?text=Hi%2C%20I%20need%20ID%20cards',
};

export const SERVICE_CATEGORIES = [
  'All',
  'Printing & Branding',
  'Signage & Fabrication',
  'Industrial & Safety',
  'Stationery & Identity',
  'Apparel & Merchandise',
];

export const SERVICES = [
  {
    slug: 'id-cards',
    title: 'ID Cards',
    description:
      'PVC and corporate ID cards with lanyards, holders and magnetic badges, single piece or bulk for factories, schools and offices.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: true,
    imageKey: 'idCards',
    startingRate: '₹80 / piece',
  },
  {
    slug: 'business-cards',
    title: 'Business Cards',
    description:
      'Visiting cards in standard, matte, 3D and premium finishes, from a single box to bulk runs.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: true,
    imageKey: 'businessCards',
    startingRate: 'from ₹2 / piece',
  },
  {
    slug: 'vinyl-print',
    title: 'Vinyl Print',
    description: 'Sharp, durable vinyl prints for shop fronts, banners and promotions.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: true,
    imageKey: 'canvasVinyl',
  },
  {
    slug: 'flex-printing',
    title: 'Flex Printing',
    description: 'Flex banners and hoardings, indoor and outdoor, in any size.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: true,
    imageKey: 'flexPrinting',
  },
  {
    slug: 'uv-printing',
    title: 'UV Printing',
    description: 'UV printing on hard surfaces with vivid, lasting colour.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: true,
    imageKey: 'hero',
  },
  {
    slug: 'sign-board',
    title: 'Sign Board',
    description: 'Night-glow, LED and ACP sign boards that make your shop easy to find.',
    category: 'Signage & Fabrication',
    originalGroup: 'Printing and branding',
    featured: true,
    imageKey: 'signage',
  },
  {
    slug: 'rollup-standee',
    title: 'Rollup Standee',
    description: 'Portable standees for events, exhibitions and showrooms.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: true,
    imageKey: 'rollupStandee',
  },
  {
    slug: 'safety-5s-iso-posters',
    title: 'Safety 5S & ISO Posters',
    description:
      'Safety 5S & ISO Posters: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Industrial & Safety',
    originalGroup: 'Signs, stationery and more',
    featured: true,
    imageKey: 'industrial',
  },
  {
    slug: 'lanyards-magnetic-badges',
    title: 'Lanyards & Magnetic Badges',
    description: 'Printed lanyards and round magnetic badges for staff, events and exhibitions.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: true,
    imageKey: 'lanyardsBadges',
    startingRate: 'from ₹13 / piece',
  },
  {
    slug: 'canvas-print',
    title: 'Canvas Print',
    description: 'Photos and artwork printed on canvas, ready to hang.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: true,
    imageKey: 'canvasVinyl',
  },
  {
    slug: 'one-way-vision-printing',
    title: 'One Way Vision Printing',
    description:
      'Printed film for glass: your branding shows outside, the view stays clear inside.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: true,
   imageKey: 'oneWayVision',
  },
  {
    slug: 'self-ink-rubber-stamps',
    title: 'Self-ink & Rubber Stamps',
    description:
      'Self-ink & Rubber Stamps: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: true,
    imageKey: 'rubberStamps',
  },
  {
    slug: 'retro-print',
    title: 'Retro Print',
    description: 'Vintage-style posters and wall art in bold colour.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: false,
    imageKey: 'retroPrint',
  },
  {
    slug: 'frosted-glass-film-printing',
    title: 'Frosted Glass Film Printing',
    description: 'Frosted film with your design for offices, cabins and glass doors.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: false,
    imageKey: 'glassFilm',
  },
  {
    slug: 'wall-branding-vinyl',
    title: 'Wall Branding Vinyl',
    description: 'Vinyl branding for walls and vehicles.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: false,
    imageKey: 'wallBranding',
  },
  {
    slug: 'fabric-print',
    title: 'Fabric Print',
    description: 'Custom printing on fabric and T-shirts.',
    category: 'Apparel & Merchandise',
    originalGroup: 'Printing and branding',
    featured: false,
    imageKey: 'canvasVinyl',
  },
  {
    slug: 'industrial-sign-boards',
    title: 'Industrial Sign Boards',
    description:
      'Industrial Sign Boards: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Industrial & Safety',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'industrial',
  },
  {
    slug: 'highway-signs',
    title: 'Highway Signs',
    description:
      'Highway Signs: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Industrial & Safety',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'highwaySigns',
  },
  {
    slug: 'brochures',
    title: 'Brochures',
    description: 'Single-sheet and folded brochures on art paper, printed digital or offset.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'brochures',
    startingRate: '₹11 / piece',
  },
  {
    slug: 'creative-ads',
    title: 'Creative Ads',
    description:
      'Creative Ads: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Printing & Branding',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'creativeAds',
  },
  {
    slug: 'certificates',
    title: 'Certificates',
    description:
      'Certificates: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'certificates',
  },
  {
    slug: 'invitation-leaflets',
    title: 'Invitation Leaflets',
    description:
      'Invitation Leaflets: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'invitationLeaflets',
  },
  {
    slug: 'letterheads',
    title: 'Letterheads',
    description:
      'Letterheads, envelopes, bill books and challan books printed on good paper to match your brand.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'stationery',
    startingRate: '₹8 / envelope',
  },
  {
    slug: 'logo-design',
    title: 'Logo Design',
    description:
      'Logo Design: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'logoDesign',
  },
  {
    slug: 'ss-name-plate-etching-embossing',
    title: 'SS Name Plate Etching & Embossing',
    description:
      'SS Name Plate Etching & Embossing: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Signage & Fabrication',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'ssNamePlates',
  },
  {
    slug: 'bungalow-ms-ss-letters',
    title: 'Bungalow MS & SS Letters',
    description:
      'Bungalow MS & SS Letters: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Signage & Fabrication',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'bungalowLetters',
  },
  {
    slug: 'brass-letters',
    title: 'Brass Letters',
    description:
      'Brass Letters: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Signage & Fabrication',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'brassLetters',
  },
  {
    slug: 'acrylic-led-boards',
    title: 'Acrylic LED Boards',
    description:
      'Acrylic LED Boards: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Signage & Fabrication',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'acrylicLedBoards',
  },
  {
    slug: 'laser-engraving',
    title: 'Laser Engraving',
    description:
      'Laser Engraving: designed, printed and finished to your requirement at our Bhosari shop.',
    category: 'Signage & Fabrication',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'laserEngraving',
  },
  {
    slug: 'label-sticker-printing',
    title: 'Label & Sticker Printing',
    description: 'Product labels and stickers, die-cut or plain, for packaging and branding.',
    category: 'Printing & Branding',
    originalGroup: 'Printing and branding',
    featured: false,
    imageKey: 'labelStickerPrinting',
  },
  {
    slug: 'bill-book-printing',
    title: 'Bill Book & Challan Book Printing',
    description: 'Bill books, challan books and invoice books, numbered and carbon-copied.',
    category: 'Stationery & Identity',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'billChallanBooks',
  },
  {
    slug: 'diary-printing',
    title: 'Diary Printing',
    description: 'Corporate diaries and notebooks with your logo and cover design.',
    category: 'Apparel & Merchandise',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'diaryPrinting',
  },
  {
    slug: 't-shirt-logo-printing',
    title: 'T-Shirt & Logo Printing',
    description: 'Logo and design printing on T-shirts, caps and uniforms.',
    category: 'Apparel & Merchandise',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'tshirtLogoPrinting',
  },
  {
    slug: 'mug-printing',
    title: 'Coffee Mug Printing',
    description: 'Photo and logo printed coffee mugs for gifts and corporate branding.',
    category: 'Apparel & Merchandise',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'coffeeMugPrinting',
    startingRate: '₹80 / piece',
  },
  {
    slug: 'acp-panel-work',
    title: 'ACP Panel Work',
    description: 'ACP cladding and fascia panels for shop fronts and office branding.',
    category: 'Signage & Fabrication',
    originalGroup: 'Signs, stationery and more',
    featured: false,
    imageKey: 'acpPanelWork',
    startingRate: '₹160 / sq ft',
  },
];

export const POPULAR_RATES = [
  { item: 'Visiting cards', price: 'from ₹2 / piece' },
  { item: '3D business card', price: '₹2 / piece' },
  { item: 'Envelope printing', price: '₹8 / piece' },
  { item: 'Brochure printing', price: '₹11 / piece' },
  { item: 'Round magnetic badge', price: '₹13 / piece' },
  { item: 'Lanyard printing', price: '₹25 / piece' },
  { item: 'ID card printing', price: '₹80 / piece' },
  { item: 'Coffee mug printing', price: '₹80 / piece' },
  { item: 'Digital printing', price: '₹150 / sq ft' },
  { item: 'ACP panel work', price: '₹160 / sq ft' },
];

export const RATES_NOTE =
  'Indicative rates from our IndiaMart listing. Final price depends on quantity, size, paper and material. Call or WhatsApp to confirm.';

export const WHY_CHOOSE_US = [
  {
    code: 'Q',
    title: 'Quality printing',
    desc: 'Sharp colour and clean finishing on every job, checked before it leaves the shop.',
  },
  {
    code: 'D',
    title: 'In-house design',
    desc: 'Tell us the idea and we design the artwork too: logos, cards, boards and posters.',
  },
  {
    code: 'R',
    title: 'Ready rates',
    desc: 'Clear per-piece and per-sq-ft rates for common jobs, no surprise at billing.',
  },
  {
    code: 'B',
    title: 'Bulk or single piece',
    desc: 'From one ID card to hundreds for a factory, school or office.',
  },
  {
    code: 'M',
    title: 'Wide range',
    desc: 'Paper, vinyl, flex, acrylic, steel, brass and fabric under one roof.',
  },
  {
    code: 'L',
    title: 'Local and open daily',
    desc: 'Shop in Bhosari, open 9 AM to 8 PM, seven days a week.',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Tell us what you need',
    desc: 'Share size, quantity and idea on WhatsApp, by call, or walk in.',
  },
  {
    step: '02',
    title: 'Design and approval',
    desc: 'We prepare the artwork or use yours, and confirm price and time.',
  },
  {
    step: '03',
    title: 'Print and finish',
    desc: 'Printing, cutting, fixing or fabrication in our own shop.',
  },
  {
    step: '04',
    title: 'Pickup or delivery',
    desc: 'Collect from Bhosari, or we arrange delivery for larger jobs.',
  },
];

export const CLIENT_SECTORS = [
  'Factories & MIDC units',
  'Schools & colleges',
  'Hospitals & clinics',
  'Shops & showrooms',
  'Restaurants & cafes',
  'Offices & IT firms',
  'Events & exhibitions',
  'Housing societies',
];

export const REVIEWS = [
  {
    quote: 'Our shop sign board came out sharp and on time. The team understood what we wanted.',
    author: 'Rahul Patil',
    role: 'Shop owner, Bhosari',
  },
  {
    quote: 'The frosted glass film made our cabins look professional. Clean work.',
    author: 'Sneha Kulkarni',
    role: 'Office manager',
  },
  {
    quote: 'Roll-up standees were ready quickly and the print quality was great.',
    author: 'Amit Deshmukh',
    role: 'Event organiser',
  },
  {
    quote: 'Fabric printing and our business cards matched the colours we picked.',
    author: 'Priya Joshi',
    role: 'Boutique owner',
  },
  {
    quote: 'Safety posters and industrial sign boards, delivered as we asked.',
    author: 'Vikram Shinde',
    role: 'Factory supervisor',
  },
  {
    quote: 'Our night-glow board gets noticed from the road. Good finish.',
    author: 'Neha Jadhav',
    role: 'Restaurant owner',
  },
];

export const SHOWCASE_ITEMS = [
  {
    id: 'showcase-uv',
    title: 'Large-Format UV & Vinyl Print Studio',
    category: 'Printing & Branding',
    imageKey: 'hero',
    caption: 'Vivid, durable prints for shop fronts, hard surfaces, banners, and promotional displays.',
  },
  {
    id: 'showcase-signage',
    title: 'ACP Panels, Acrylic LED & Metal Letters',
    category: 'Signage & Fabrication',
    imageKey: 'signage',
    caption: 'Illuminated LED boards, night-glow fascia, brushed SS and brass dimensional lettering.',
  },
  {
    id: 'showcase-id',
    title: 'PVC ID Cards, Lanyards & Badges',
    category: 'Stationery & Identity',
    imageKey: 'idCards',
    caption: 'Single piece or bulk staff, student, and visitor ID runs with lanyards and holders.',
  },
  {
    id: 'showcase-glass',
    title: 'Frosted Glass Film & Roll-up Standees',
    category: 'Printing & Branding',
    imageKey: 'glassFilm',
    caption: 'Cabin privacy films, one-way vision glass prints, wall vinyl, and exhibition standees.',
  },
  {
    id: 'showcase-stationery',
    title: 'Business Cards, Brochures & Stamps',
    category: 'Stationery & Identity',
    imageKey: 'stationery',
    caption: 'Standard, matte, and 3D visiting cards, brochures, letterheads, bill books, and rubber stamps.',
  },
  {
    id: 'showcase-industrial',
    title: 'Safety 5S, ISO Posters & Road Signs',
    category: 'Industrial & Safety',
    imageKey: 'industrial',
    caption: 'Industrial sign boards, MIDC factory safety displays, and highway directional signage.',
  },
  {
    id: 'showcase-canvas',
    title: 'Canvas Prints, Retro Art & Colour Proofs',
    category: 'Printing & Branding',
    imageKey: 'canvasVinyl',
    caption: 'Gallery-ready canvas prints, retro wall posters, vinyl rolls, and custom branding colour work.',
  },
];

const existingShowcaseImages = new Set(
  SHOWCASE_ITEMS.map((item) => item.imageKey)
);

SERVICES.forEach((service) => {
  if (!existingShowcaseImages.has(service.imageKey)) {
    SHOWCASE_ITEMS.push({
      id: `showcase-${service.slug}`,
      title: service.title,
      category: service.category,
      imageKey: service.imageKey,
      caption: service.description,
    });

    existingShowcaseImages.add(service.imageKey);
  }
});


export const FOOTER_POPULAR_SLUGS = [
  'id-cards',
  'business-cards',
  'vinyl-print',
  'flex-printing',
  'uv-printing',
  'sign-board',
  'rollup-standee',
  'safety-5s-iso-posters',
  'laser-engraving',
];
