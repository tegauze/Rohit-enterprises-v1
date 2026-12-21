export const BRAND = {
  name: 'Rohit Enterprises',
  domain: 'rohitenterprises.co',
  founded: 2014,
  location: 'Rajapalayam, Tamil Nadu, India',
  hsn: '3005',
  positioning:
    'International-grade medical textile manufacturing from Rajapalayam, Tamil Nadu.',
};

export const PHONE_NUMBER = '[UPDATE_PHONE_NUMBER]';
export const WHATSAPP_NUMBER = '[UPDATE_WHATSAPP_NUMBER]';

export const CONTACT = {
  addressLines: [
    '37, Ashok Talkies Road',
    'Rajapalayam, Virudhunagar',
    'Tamil Nadu 626117, India',
  ],
  address:
    '37, Ashok Talkies Road, Rajapalayam, Virudhunagar, Tamil Nadu 626117, India',
  emails: {
    info: 'info@rohitenterprises.co',
    work: 'work@rohitenterprises.co',
    hr: 'hr@rohitenterprises.co',
  },
  phone: PHONE_NUMBER,
  whatsapp: WHATSAPP_NUMBER,
  mailRoutingNote:
    'Enquiries are routed through Zoho Mail for rohitenterprises.co. Quote requests go to work@rohitenterprises.co, general enquiries to info@rohitenterprises.co, and careers to hr@rohitenterprises.co.',
};

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'gauze-dressings', label: 'Gauze & Dressings' },
  { id: 'bandages-ortho', label: 'Bandages & Ortho' },
  { id: 'cotton-bulk', label: 'Cotton & Bulk' },
  { id: 'procedure-kits', label: 'Procedure Kits' },
];

export const PRODUCTS = [
  {
    slug: 'gauze-pads',
    name: 'Gauze Pads',
    category: 'gauze-dressings',
    categoryLabel: 'Gauze & Dressings',
    image: '/images/product-gauze-pads.jpg',
    keySpec: 'IS 758 / BP / EN 14079 spec-aligned · X-ray detectable option',
    summary:
      'Multi-ply absorbent gauze pads cut and folded to clean edges for wound dressing, theatre packs, and private-label lines.',
    description:
      'Manufactured from bleached absorbent cotton gauze with consistent ply, thread count, and finish. Available sterile or non-sterile, with an X-ray detectable option for theatre and post-procedure visibility.',
    highlights: [
      '8, 12, and 16 ply constructions',
      'Sterile and non-sterile packing formats',
      'X-ray detectable option on selected sizes',
      'Private-label pouch and carton artwork supported',
    ],
    standards: ['IS 758', 'BP', 'EN 14079'],
    skus: [
      {
        code: 'RG-GP-1010-08',
        variant: '10 × 10 cm · 8 ply · sterile',
        packing: '1 pc per peel pouch, 100 pouches per box',
        unit: 'Box of 100 pouches',
        moqNote: 'Export cartons available',
      },
      {
        code: 'RG-GP-075075-12',
        variant: '7.5 × 7.5 cm · 12 ply · non-sterile',
        packing: '50 pads per pack, 20 packs per case',
        unit: 'Case of 20 packs',
        moqNote: 'Bulk pack format',
      },
      {
        code: 'RG-GP-1010-08-XR',
        variant: '10 × 10 cm · 8 ply · X-ray detectable',
        packing: '1 pc per peel pouch, 50 pouches per box',
        unit: 'Box of 50 pouches',
        moqNote: 'X-ray detectable option',
      },
    ],
  },
  {
    slug: 'gauze-swabs',
    name: 'Gauze Swabs',
    category: 'gauze-dressings',
    categoryLabel: 'Gauze & Dressings',
    image: '/images/product-gauze-swabs.jpg',
    keySpec: '8 / 12 / 16 ply · X-ray detectable option',
    summary:
      'Folded gauze swabs with tucked edges for wound cleaning, preparation, and procedural trays in hospitals and clinics.',
    description:
      'Available in 8, 12, and 16 ply with folded-in edges to reduce loose threads while in use. Supplied sterile or non-sterile with an X-ray detectable option for high-dependency and theatre use.',
    highlights: [
      '8 / 12 / 16 ply range',
      'Folded edges for cleaner handling',
      'Sterile and non-sterile formats',
      'X-ray detectable option available',
    ],
    standards: ['IS 758', 'BP', 'EN 14079'],
    skus: [
      {
        code: 'RG-GS-0505-08',
        variant: '5 × 5 cm · 8 ply · non-sterile',
        packing: '100 swabs per pack, 50 packs per case',
        unit: 'Case of 50 packs',
        moqNote: 'Bulk pack format',
      },
      {
        code: 'RG-GS-075075-12',
        variant: '7.5 × 7.5 cm · 12 ply · non-sterile',
        packing: '50 swabs per pack, 40 packs per case',
        unit: 'Case of 40 packs',
        moqNote: 'Bulk pack format',
      },
      {
        code: 'RG-GS-1010-16',
        variant: '10 × 10 cm · 16 ply · sterile',
        packing: '2 swabs per peel pouch, 50 pouches per box',
        unit: 'Box of 50 pouches',
        moqNote: 'Export cartons available',
      },
    ],
  },
  {
    slug: 'gamjee-pads',
    name: 'Gamjee Pads',
    category: 'gauze-dressings',
    categoryLabel: 'Gauze & Dressings',
    image: '/images/product-gamjee-pads.jpg',
    keySpec: 'High-absorbency cotton core + gauze sleeve',
    summary:
      'Cushioned absorbent pads with a soft cotton core enclosed in a gauze sleeve for exudate management and dressing support.',
    description:
      'Built with a high-absorbency cotton core wrapped in a gauze sleeve. Designed for dependable absorbency and cushioning in hospitals, clinics, and distributor assortments.',
    highlights: [
      'High-absorbency cotton core',
      'Soft gauze sleeve with enclosed edges',
      'Multiple square and rectangular sizes',
      'Bulk or private-label cartons',
    ],
    standards: ['Buyer specification aligned', 'Cotton core + gauze sleeve'],
    skus: [
      {
        code: 'RG-GJ-1010',
        variant: '10 × 10 cm · non-sterile',
        packing: '20 pads per pack, 25 packs per case',
        unit: 'Case of 25 packs',
        moqNote: 'Bulk pack format',
      },
      {
        code: 'RG-GJ-2020',
        variant: '20 × 20 cm · non-sterile',
        packing: '10 pads per pack, 10 packs per case',
        unit: 'Case of 10 packs',
        moqNote: 'Export cartons available',
      },
    ],
  },
  {
    slug: 'roller-bandages',
    name: 'Roller Bandages',
    category: 'bandages-ortho',
    categoryLabel: 'Bandages & Ortho',
    image: '/images/product-roller-bandages.jpg',
    keySpec: 'IS 863 spec-aligned · woven edge',
    summary:
      'Clean, woven-edge cotton roller bandages for secure retention and consistent tension during application.',
    description:
      'Woven-edge roller bandages produced to IS 863 spec alignment. Supplied in patient-ready rolls for hospitals, clinics, and distributor programs.',
    highlights: [
      'IS 863 spec-aligned construction',
      'Woven edge to limit loose threads',
      '5 cm, 7.5 cm, and 10 cm widths',
      'Individual wrap or bulk carton packing',
    ],
    standards: ['IS 863'],
    skus: [
      {
        code: 'RG-RB-0504',
        variant: '5 cm × 4 m · woven edge',
        packing: '12 rolls per pack, 10 packs per case',
        unit: 'Case of 120 rolls',
        moqNote: 'Bulk pack format',
      },
      {
        code: 'RG-RB-0754',
        variant: '7.5 cm × 4 m · woven edge',
        packing: '12 rolls per pack, 10 packs per case',
        unit: 'Case of 120 rolls',
        moqNote: 'Export cartons available',
      },
      {
        code: 'RG-RB-1004',
        variant: '10 cm × 4 m · woven edge',
        packing: '12 rolls per pack, 8 packs per case',
        unit: 'Case of 96 rolls',
        moqNote: 'Export cartons available',
      },
    ],
  },
  {
    slug: 'cotton-wool',
    name: 'Absorbent Cotton Wool',
    category: 'cotton-bulk',
    categoryLabel: 'Cotton & Bulk',
    image: '/images/product-cotton-wool.jpg',
    keySpec: 'IS 2369 / BP spec-aligned · bleached / carded',
    summary:
      'Bleached, carded absorbent cotton wool for hospitals, pharmacies, and private-label consumer and clinical packs.',
    description:
      'Purified and carded absorbent cotton wool with reliable absorbency and clean presentation. Available in clinical roll sizes and retail-ready packs under buyer brands.',
    highlights: [
      'IS 2369 / BP spec-aligned',
      'Bleached and carded processing',
      'Clinical and retail pack sizes',
      'Private-label bag and label support',
    ],
    standards: ['IS 2369', 'BP'],
    skus: [
      {
        code: 'RG-CW-050',
        variant: '50 g roll · bleached',
        packing: '100 rolls per case',
        unit: 'Case of 100 rolls',
        moqNote: 'Retail-ready pack option',
      },
      {
        code: 'RG-CW-100',
        variant: '100 g roll · bleached',
        packing: '50 rolls per case',
        unit: 'Case of 50 rolls',
        moqNote: 'Retail-ready pack option',
      },
      {
        code: 'RG-CW-500',
        variant: '500 g roll · bleached',
        packing: '20 rolls per case',
        unit: 'Case of 20 rolls',
        moqNote: 'Bulk pack format',
      },
    ],
  },
  {
    slug: 'jumbo-rolls',
    name: 'Jumbo / Auto Rolls',
    category: 'cotton-bulk',
    categoryLabel: 'Cotton & Bulk',
    image: '/images/product-jumbo-rolls.jpg',
    keySpec: 'Bulk 100 cm / 120 cm / 140 cm formats',
    summary:
      'Wide-format absorbent cotton rolls for converters, cut-and-pack operations, and high-volume clinical use.',
    description:
      'Supplied in 100 cm, 120 cm, and 140 cm bulk formats for automated converting lines and institutional cotton programs. Produced to consistent width, weight, and absorbency expectations.',
    highlights: [
      '100 cm / 120 cm / 140 cm formats',
      'Converter and high-volume clinical supply',
      'Consistent roll winding and wrap',
      'Export pallet configurations quoted per order',
    ],
    standards: ['IS 2369 / BP spec-aligned'],
    skus: [
      {
        code: 'RG-JR-100',
        variant: '100 cm wide · bulk roll',
        packing: '1 roll per wrap',
        unit: 'Single roll',
        moqNote: 'Roll weight confirmed per order',
      },
      {
        code: 'RG-JR-120',
        variant: '120 cm wide · bulk roll',
        packing: '1 roll per wrap',
        unit: 'Single roll',
        moqNote: 'Roll weight confirmed per order',
      },
      {
        code: 'RG-JR-140',
        variant: '140 cm wide · bulk roll',
        packing: '1 roll per wrap',
        unit: 'Single roll',
        moqNote: 'Roll weight confirmed per order',
      },
    ],
  },
  {
    slug: 'dialysis-kits',
    name: 'Dialysis Kits',
    category: 'procedure-kits',
    categoryLabel: 'Procedure Kits',
    image: '/images/product-dialysis-kits.jpg',
    keySpec: 'Custom sterile / non-sterile component assemblies',
    summary:
      'Custom-assembled dialysis procedure kits configured to your component list, sequence, and packing requirements.',
    description:
      'Assembled to buyer specification with sterile or non-sterile components, organized for efficient chairside or theatre workflow. Component combinations, pouch layouts, and labeling are confirmed during sampling.',
    highlights: [
      'Sterile or non-sterile assemblies',
      'Custom component and sequence planning',
      'Single-use procedure packing',
      'Private-label kit labels and cartons',
    ],
    standards: ['Buyer specification aligned'],
    skus: [
      {
        code: 'RG-DK-STR-CUSTOM',
        variant: 'Dialysis kit · sterile assembly',
        packing: 'Configuration confirmed per specification',
        unit: 'Case of 20 kits',
        moqNote: 'Custom component list required',
      },
      {
        code: 'RG-DK-NONSTR-CUSTOM',
        variant: 'Dialysis kit · non-sterile assembly',
        packing: 'Configuration confirmed per specification',
        unit: 'Case of 40 kits',
        moqNote: 'Custom component list required',
      },
    ],
  },
  {
    slug: 'ortho-rolls',
    name: 'Ortho Rolls',
    category: 'bandages-ortho',
    categoryLabel: 'Bandages & Ortho',
    image: '/images/product-ortho-rolls.jpg',
    keySpec: 'Soft orthopaedic cast padding',
    summary:
      'Soft, even cast padding rolls for orthopaedic casting, splinting, and post-operative support.',
    description:
      'Soft orthopaedic padding produced for smooth wrapping and consistent thickness under cast materials. Available in standard widths for clinics, hospitals, and distributor programs.',
    highlights: [
      'Soft, uniform cast padding',
      'Clean roll winding for controlled application',
      '10 cm, 15 cm, and 20 cm widths',
      'Bulk and private-label packing available',
    ],
    standards: ['Buyer specification aligned'],
    skus: [
      {
        code: 'RG-OR-1003',
        variant: '10 cm × 3 m · soft padding',
        packing: '12 rolls per pack, 10 packs per case',
        unit: 'Case of 120 rolls',
        moqNote: 'Bulk pack format',
      },
      {
        code: 'RG-OR-1503',
        variant: '15 cm × 3 m · soft padding',
        packing: '12 rolls per pack, 8 packs per case',
        unit: 'Case of 96 rolls',
        moqNote: 'Export cartons available',
      },
      {
        code: 'RG-OR-2003',
        variant: '20 cm × 3 m · soft padding',
        packing: '6 rolls per pack, 10 packs per case',
        unit: 'Case of 60 rolls',
        moqNote: 'Export cartons available',
      },
    ],
  },
];

export const PRODUCT_BY_SLUG = new Map(PRODUCTS.map((product) => [product.slug, product]));

export const SKU_INDEX = new Map(
  PRODUCTS.flatMap((product) =>
    product.skus.map((sku) => [
      `${product.slug}:${sku.code}`,
      { ...sku, productSlug: product.slug, productName: product.name },
    ]),
  ),
);

export const HERO = {
  eyebrow: 'Medical textile manufacturing · Est. 2014',
  title: 'Absorbent Cotton & Medical Textiles. Engineered to IS & BP Standards.',
  subtitle:
    'Rohit Enterprises supplies hospitals, distributors, and private-label partners from Rajapalayam, Tamil Nadu with dependable gauze, cotton, bandage, and procedure-kit programs.',
  primaryCta: { label: 'View Products', to: '/products' },
  secondaryCta: { label: 'Request Bulk Quote', to: '/contact' },
  proofPoints: ['HSN 3005', 'EXW / FOB · Tuticorin & Chennai', 'Private label ready'],
};

export const AUDIENCE_TABS = [
  {
    id: 'hospitals',
    label: 'Hospitals & Clinics',
    title: 'Dependable dressings for daily clinical routines.',
    body: 'Standardize gauze pads, swabs, roller bandages, and ortho rolls across wards, theatre, and outpatient departments with consistent ply, packing, and lot traceability.',
    specs: [
      'Sterile and non-sterile formats',
      'X-ray detectable gauze option',
      'Lot-wise packing and dispatch records',
      'Mixed-category container planning',
    ],
    cta: { label: 'Request Facility Quote', to: '/contact' },
  },
  {
    id: 'distributors',
    label: 'Global Distributors',
    title: 'An export-ready medical textile range under one roof.',
    body: 'Build a practical catalog across eight product categories with export cartons, clear SKU coding, and documentation prepared for your destination port.',
    specs: [
      'Eight product categories, 22 export SKUs',
      'EXW / FOB · Tuticorin & Chennai',
      'HSN 3005 documentation support',
      'Private-label and buyer-brand packing',
    ],
    cta: { label: 'Discuss Distribution', to: '/contact' },
  },
  {
    id: 'oem',
    label: 'OEM & Private Label',
    title: 'Your brand, packed to your approved specification.',
    body: 'From pouch artwork and label copy to carton marks and kit assembly, we build repeatable private-label programs around your target market requirements.',
    specs: [
      'Custom pouch, label, and carton artwork',
      'Custom dialysis kit assemblies',
      'Sampling before bulk production',
      'Batch-coded export packing',
    ],
    cta: { label: 'Start Private-Label Brief', to: '/contact' },
  },
];

export const EXPORT_STRIP = [
  {
    label: 'HSN 3005',
    detail: 'Wadding, gauze, bandages, and similar medical dressings.',
  },
  {
    label: 'IS / BP / EN 14079 Aligned',
    detail: 'Produced to buyer specification and referenced standard test methods.',
  },
  {
    label: 'EXW / FOB · Tuticorin & Chennai',
    detail: 'Export packing and documentation for port dispatch.',
  },
  {
    label: 'Est. 2014 · Rajapalayam, TN',
    detail: 'Micro-enterprise roots, built for international medical textile supply.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Spec & Sampling',
    body: 'Share sizes, ply, packing, unit, and destination port. We confirm construction, artwork needs, and sample availability before pricing.',
  },
  {
    number: '02',
    title: 'Bulk Production & QA',
    body: 'Production follows the approved specification with checks on absorbency, ply, dimensions, finish, and packing at defined stages.',
  },
  {
    number: '03',
    title: 'Export Packing & Dispatch',
    body: 'Finished cartons are marked, palletized, and documented for EXW or FOB dispatch through Tuticorin or Chennai.',
  },
];

export const TIMELINE = [
  {
    year: '2014',
    title: 'Founded in Rajapalayam',
    body: 'Rohit Enterprises begins as a micro-enterprise in Rajapalayam, Virudhunagar district, focused on absorbent cotton and gauze converting for regional supply.',
  },
  {
    year: 'Micro-enterprise → converter',
    title: 'A wider medical textile range',
    body: 'Capability expands across roller bandages, gamjee pads, ortho rolls, jumbo formats, and custom dialysis kit assemblies to serve hospitals and distributors.',
  },
  {
    year: 'Today',
    title: 'Export-ready from Tamil Nadu',
    body: 'A single-window manufacturing partner for buyers seeking IS / BP / EN 14079 spec-aligned products, private-label packing, and EXW or FOB dispatch from Tuticorin and Chennai.',
  },
];

export const INFRASTRUCTURE_ROWS = [
  {
    area: 'Converting & finishing',
    control: 'Dedicated lines for gauze cutting, folding, rolling, and cotton carding.',
    evidence: 'Line clearance and first-article checks at changeover.',
  },
  {
    area: 'Clean packing zones',
    control: 'Separate packing tables for sterile-format pouching and non-sterile bulk packs.',
    evidence: 'Packing specification and pouch-seal checks per batch.',
  },
  {
    area: 'Incoming materials',
    control: 'Cotton, gauze, wraps, and cartons checked against agreed buyer specification.',
    evidence: 'Incoming inspection record and lot identification.',
  },
  {
    area: 'In-process quality',
    control: 'Ply, dimensions, weight, absorbency, finish, and visual cleanliness verified during production.',
    evidence: 'Batch inspection sheet with stage-wise sign-off.',
  },
  {
    area: 'Final release & traceability',
    control: 'Finished cartons checked for count, labels, batch code, and packing integrity.',
    evidence: 'Batch packing record and dispatch traceability file.',
  },
];

/* TODO: Replace with verified license details */
export const REGULATORY_PLACEHOLDER = {
  label: 'Regulatory & license details — placeholder for verification',
  paragraphs: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.',
    'Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum. Nullam quis risus eget urna mollis ornare vel eu leo. Aenean lacinia bibendum nulla sed consectetur.',
  ],
};

export const RESOURCE_CARDS = [
  {
    title: 'Standards Reference Sheet',
    subtitle: 'Quick view of IS 758, IS 863, IS 2369, and EN 14079 across our product families.',
    meta: '4 standards',
    variant: 'blue',
    href: '#standards-table',
  },
  {
    title: 'Export Documentation Checklist',
    subtitle: 'Documents to align before dispatch from Tuticorin or Chennai.',
    meta: '8 checklist items',
    variant: 'light',
    href: '#export-checklist',
  },
  {
    title: 'Bulk Quote Preparation',
    subtitle: 'Build a SKU list with quantities, packing units, and destination port before you write.',
    meta: 'Opens quote list',
    variant: 'blue',
    onClick: 'openQuote',
  },
  {
    title: 'Private-Label & FAQ Notes',
    subtitle: 'Answers on MOQs, artwork, X-ray detectable options, samples, and compliance paperwork.',
    meta: '6 questions',
    variant: 'light',
    href: '#resources-faq',
  },
];

export const STANDARDS_TABLE = [
  {
    code: 'IS 758',
    scope: 'Absorbent cotton gauze for medical use',
    products: 'Gauze pads, gauze swabs',
    note: 'Ply, finish, and absorbency aligned per buyer specification.',
  },
  {
    code: 'IS 863',
    scope: 'Cotton roller bandages, woven edge',
    products: 'Roller bandages',
    note: 'Width, length, and roll winding confirmed on sampling.',
  },
  {
    code: 'IS 2369',
    scope: 'Absorbent cotton wool',
    products: 'Absorbent cotton wool, jumbo / auto rolls',
    note: 'Bleached / carded presentation per buyer specification.',
  },
  {
    code: 'EN 14079',
    scope: 'Absorbent cotton gauze performance requirements',
    products: 'Gauze pads, gauze swabs',
    note: 'Referenced for export specifications; test methods agreed at enquiry.',
  },
];

export const EXPORT_CHECKLIST = [
  'Commercial invoice and packing list',
  'Bill of lading or airway bill',
  'Certificate of origin',
  'Shipping bill and customs declaration',
  'Batch / lot traceability sheet',
  'Buyer-approved artwork and label proofs',
  'Pre-shipment inspection record',
  'Container loading and port handling plan',
];

export const FAQS = [
  {
    question: 'What is the minimum order quantity?',
    answer:
      'MOQ depends on product, ply, packing format, and private-label configuration. Share your target SKUs, quantities, and destination port for an exact quotation.',
  },
  {
    question: 'Can you supply X-ray detectable gauze?',
    answer:
      'Yes. X-ray detectable options are available for gauze pads and gauze swabs. Specify the option in your enquiry and we will confirm sizes, ply, and packing.',
  },
  {
    question: 'Do you support private-label and OEM packaging?',
    answer:
      'Yes. We pack under buyer brand names with approved artwork, labels, and export cartons. Share your artwork brief and target market requirements with our team.',
  },
  {
    question: 'Which ports do you ship from?',
    answer:
      'Quotations are available EXW Rajapalayam and FOB Tuticorin or Chennai. Share your preferred Incoterm and destination port so we can plan freight and documentation.',
  },
  {
    question: 'How do I request samples?',
    answer:
      'Add the target SKUs to your quote list or email work@rohitenterprises.co with sizes, ply, packing, and quantity. We will confirm sample availability and lead time.',
  },
  {
    question: 'Are certificates and test reports available?',
    answer:
      'Our production is aligned to the standards shown on this site. Required test reports, batch records, and compliance documents are confirmed against your buyer specification and order.',
  },
];

export const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Rohit Enterprises', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

export const ENQUIRY_CATEGORIES = [
  ...PRODUCTS.map((product) => product.name),
  'Mixed / Multiple categories',
  'Private label enquiry',
  'General enquiry',
  'Careers',
];
