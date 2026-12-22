export const BRAND = {
  name: 'Rohit Enterprises',
  domain: 'rohitenterprises.co',
  founded: 2014,
  location: 'Rajapalayam, Tamil Nadu, India',
  hsn: '3005',
  positioning:
    'Medical textile converting and B2B supply from Rajapalayam, Tamil Nadu.',
};

// Replace placeholders with verified contact numbers when confirmed.
export const PHONE_NUMBER = '[UPDATE_PHONE_NUMBER]';
export const WHATSAPP_NUMBER = '[UPDATE_WHATSAPP_NUMBER]';

function isConfiguredContact(value) {
  return (
    typeof value === 'string' &&
    value.trim().length > 0 &&
    !value.includes('[UPDATE_')
  );
}

export const HAS_VALID_PHONE = isConfiguredContact(PHONE_NUMBER);
export const HAS_VALID_WHATSAPP = isConfiguredContact(WHATSAPP_NUMBER);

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
  phoneDisplay: HAS_VALID_PHONE ? PHONE_NUMBER : 'Available on request via email',
  whatsapp: WHATSAPP_NUMBER,
  whatsappDisplay: HAS_VALID_WHATSAPP
    ? WHATSAPP_NUMBER
    : 'Pending confirmation — please use email',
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

/**
 * Product catalogue records.
 *
 * image: Set to an exact path under /public/images/ ONLY when a verified
 *        photograph of that specific product exists. Leave null to render
 *        a clean neutral placeholder without triggering 404 errors.
 */
export const PRODUCTS = [
  {
    slug: 'gauze-pads',
    name: 'Gauze Pads',
    category: 'gauze-dressings',
    categoryLabel: 'Gauze & Dressings',
    image: '/images/product-gauze-pads.png',
    keySpec: 'Multi-ply folded gauze pads · sterile/non-sterile on enquiry',
    cardSpecs: [
      { label: 'Format', value: '8 / 12 / 16 ply reference' },
      { label: 'Options', value: 'X-ray detectable — confirm' },
      { label: 'Alignment', value: 'IS 758 / BP / EN 14079*' },
    ],
    summary:
      'Multi-ply absorbent gauze pads cut and folded for wound dressing, procedure packs, and distributor lines.',
    description:
      'Folded absorbent cotton gauze pads supplied against approved buyer specification. Exact thread count, ply, sterilization method, X-ray detectable options, and packing configurations are confirmed during enquiry and sampling.',
    highlights: [
      'Multiple size and ply enquiry options (e.g., 7.5 × 7.5 cm, 10 × 10 cm)',
      'Folded edges for clean handling',
      'Sterile or non-sterile packing confirmed per order',
      'Private-label pouch and carton marking available on enquiry',
    ],
    standards: ['IS 758*', 'BP*', 'EN 14079*'],
    verificationNote:
      'Standards alignment, sterilization method, X-ray detectable thread specification, exact packing counts, MOQ, and lead time are confirmed in writing per quotation.',
    skus: [
      {
        code: 'RG-GP-1010-08',
        variant: '10 × 10 cm · 8 ply (reference)',
        packing: '1 pc/pouch, 100/box (indicative — confirm)',
        unit: 'Box of 100 pouches',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-GP-075075-12',
        variant: '7.5 × 7.5 cm · 12 ply (reference)',
        packing: '50 pads/pack, 20 packs/case (indicative — confirm)',
        unit: 'Case of 20 packs',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-GP-1010-08-XR',
        variant: '10 × 10 cm · 8 ply · X-ray option',
        packing: '1 pc/pouch, 50/box (indicative — confirm)',
        unit: 'Box of 50 pouches',
        moqNote: 'Confirm availability',
      },
    ],
  },
  {
    slug: 'gauze-swabs',
    name: 'Gauze Swabs',
    category: 'gauze-dressings',
    categoryLabel: 'Gauze & Dressings',
    image: '/images/product-gauze-swabs.png',
    keySpec: 'Folded gauze swabs · tucked edges · sizes on enquiry',
    cardSpecs: [
      { label: 'Format', value: 'Folded swabs (8/12/16 ply*)' },
      { label: 'Options', value: 'X-ray detectable — confirm' },
      { label: 'Alignment', value: 'IS 758 / BP / EN 14079*' },
    ],
    summary:
      'Folded gauze swabs with tucked edges for wound cleaning, preparation, and clinical tray supply.',
    description:
      'Absorbent cotton gauze swabs folded inward to help reduce loose threads during handling. Sizes, ply, mesh count, sterilization, X-ray detectable thread options, and pack counts are confirmed against buyer specification before production.',
    highlights: [
      'Reference sizes: 5 × 5 cm, 7.5 × 7.5 cm, and 10 × 10 cm',
      'Folded-in edges for cleaner clinical handling',
      'Sterile and non-sterile packing options confirmed at enquiry',
      'X-ray detectable option available upon confirmation',
    ],
    standards: ['IS 758*', 'BP*', 'EN 14079*'],
    verificationNote:
      'Exact ply/mesh count, absorbency test method, sterilization status, X-ray detectable option, packing counts, and MOQ are confirmed during sampling.',
    skus: [
      {
        code: 'RG-GS-0505-08',
        variant: '5 × 5 cm · 8 ply (reference)',
        packing: '100/pack, 50 packs/case (indicative — confirm)',
        unit: 'Case of 50 packs',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-GS-075075-12',
        variant: '7.5 × 7.5 cm · 12 ply (reference)',
        packing: '50/pack, 40 packs/case (indicative — confirm)',
        unit: 'Case of 40 packs',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-GS-1010-16',
        variant: '10 × 10 cm · 16 ply (reference)',
        packing: '2/pouch, 50 pouches/box (indicative — confirm)',
        unit: 'Box of 50 pouches',
        moqNote: 'Confirm per order',
      },
    ],
  },
  {
    slug: 'gamjee-pads',
    name: 'Gamjee Pads',
    category: 'gauze-dressings',
    categoryLabel: 'Gauze & Dressings',
    image: null,
    keySpec: 'Absorbent cotton core + gauze sleeve · custom sizes',
    cardSpecs: [
      { label: 'Structure', value: 'Cotton core + gauze sleeve' },
      { label: 'Photo', value: 'Genuine photo pending' },
      { label: 'Alignment', value: 'Buyer specification*' },
    ],
    summary:
      'Cushioned dressing pads made with an absorbent cotton core enclosed inside a cotton gauze sleeve.',
    description:
      'Gamjee pads combine a soft absorbent cotton layer with an enclosing gauze sleeve for dressing support and exudate absorption. Exact cotton core weight/GSM, gauze sleeve mesh, dimensions, sterilization, and packing counts are confirmed against buyer specification.',
    highlights: [
      'Absorbent cotton core with enclosed gauze sleeve',
      'Square and rectangular sizes available on enquiry',
      'Bulk or buyer-brand carton packing confirmed per order',
      'Product photograph pending — genuine image will replace placeholder',
    ],
    standards: ['Buyer specification*'],
    verificationNote:
      'Core GSM, sleeve thread count, sterilization option, pack counts, MOQ, and lead time are unspecified until confirmed by the company and buyer specification.',
    skus: [
      {
        code: 'RG-GJ-1010',
        variant: '10 × 10 cm (reference)',
        packing: '20 pads/pack, 25 packs/case (indicative — confirm)',
        unit: 'Case of 25 packs',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-GJ-2020',
        variant: '20 × 20 cm (reference)',
        packing: '10 pads/pack, 10 packs/case (indicative — confirm)',
        unit: 'Case of 10 packs',
        moqNote: 'Confirm per order',
      },
    ],
  },
  {
    slug: 'roller-bandages',
    name: 'Roller Bandages',
    category: 'bandages-ortho',
    categoryLabel: 'Bandages & Ortho',
    image: '/images/product-roller-bandages.png',
    keySpec: 'Cotton gauze roller bandages · woven-edge option',
    cardSpecs: [
      { label: 'Widths', value: '5 / 7.5 / 10 cm reference' },
      { label: 'Finish', value: 'Woven edge option' },
      { label: 'Alignment', value: 'IS 863*' },
    ],
    summary:
      'Rolled cotton gauze bandages for dressing retention and routine clinical bandaging.',
    description:
      'Woven-edge cotton roller bandages wound for straightforward application and retention. Exact weave density, width/length tolerances, bleaching specification, sterilization, and packing formats are confirmed during sampling.',
    highlights: [
      'Reference widths: 5 cm, 7.5 cm, and 10 cm',
      'Woven edge finish option to limit loose threads',
      'Bulk pack or wrapped roll options confirmed per order',
      'Product photograph shown reflects current open-weave roller sample',
    ],
    standards: ['IS 863*'],
    verificationNote:
      'IS 863 alignment, exact thread count, stretched vs unstretched length, packing count, MOQ, and lead time are confirmed per quotation.',
    skus: [
      {
        code: 'RG-RB-0504',
        variant: '5 cm × 4 m (reference)',
        packing: '12 rolls/pack, 10 packs/case (indicative — confirm)',
        unit: 'Case of 120 rolls',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-RB-0754',
        variant: '7.5 cm × 4 m (reference)',
        packing: '12 rolls/pack, 10 packs/case (indicative — confirm)',
        unit: 'Case of 120 rolls',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-RB-1004',
        variant: '10 cm × 4 m (reference)',
        packing: '12 rolls/pack, 8 packs/case (indicative — confirm)',
        unit: 'Case of 96 rolls',
        moqNote: 'Confirm per order',
      },
    ],
  },
  {
    slug: 'cotton-wool',
    name: 'Absorbent Cotton Wool',
    category: 'cotton-bulk',
    categoryLabel: 'Cotton & Bulk',
    image: null,
    keySpec: 'Absorbent cotton wool rolls · multiple pack weights',
    cardSpecs: [
      { label: 'Format', value: '50 g / 100 g / 500 g ref.' },
      { label: 'Packing', value: 'Clinical & retail options' },
      { label: 'Alignment', value: 'IS 2369 / BP*' },
    ],
    summary:
      'Carded absorbent cotton wool supplied in clinical roll weights for hospitals, pharmacies, and distributors.',
    description:
      'Purified absorbent cotton wool for general clinical and distributor use. Available roll weights, absorbency specifications, bag/label artwork, and carton counts are confirmed per order.',
    highlights: [
      'Reference pack weights: 50 g, 100 g, and 500 g',
      'Clinical bulk and private-label bag options on enquiry',
      'Exact absorbency and fibre specification confirmed at sampling',
    ],
    standards: ['IS 2369*', 'BP*'],
    verificationNote:
      'IS 2369 / BP test alignment, roll GSM/loft, sterilization options, pack counts, MOQ, and lead time are confirmed per quotation.',
    skus: [
      {
        code: 'RG-CW-050',
        variant: '50 g roll (reference)',
        packing: '100 rolls/case (indicative — confirm)',
        unit: 'Case of 100 rolls',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-CW-100',
        variant: '100 g roll (reference)',
        packing: '50 rolls/case (indicative — confirm)',
        unit: 'Case of 50 rolls',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-CW-500',
        variant: '500 g roll (reference)',
        packing: '20 rolls/case (indicative — confirm)',
        unit: 'Case of 20 rolls',
        moqNote: 'Confirm per order',
      },
    ],
  },
  {
    slug: 'cotton-balls',
    name: 'Cotton Balls',
    category: 'cotton-bulk',
    categoryLabel: 'Cotton & Bulk',
    image: null,
    keySpec: 'Absorbent cotton balls · sizes & counts to be confirmed',
    cardSpecs: [
      { label: 'Format', value: 'Formed absorbent balls' },
      { label: 'Sizes', value: 'To be confirmed per order' },
      { label: 'Photo', value: 'Genuine photo pending' },
    ],
    summary:
      'Absorbent cotton balls for clinical preparation, dressing trays, and institutional packs — exact sizes and counts confirmed on enquiry.',
    description:
      'This product page is ready for verified Cotton Balls specifications. Share your required ball weight (grams per ball), pack count, pouch/bag format, sterilization preference, and destination market so we can confirm availability, samples, and pricing.',
    highlights: [
      'Sizes, weights, and piece counts confirmed against buyer enquiry',
      'Sterile or non-sterile packing options subject to confirmation',
      'Private-label pouch/bag packing discussed per order',
      'Genuine product photograph pending owner upload',
    ],
    standards: ['To be confirmed*'],
    verificationNote:
      'No verified SKUs, ball weights, pack counts, standards, or MOQs have been published yet for Cotton Balls. All values will be confirmed directly on enquiry and added here once verified.',
    skus: [
      {
        code: 'RG-CB-CUSTOM',
        variant: 'Cotton balls — size & pack count to be confirmed',
        packing: 'Confirmed per buyer specification',
        unit: 'Per quotation',
        moqNote: 'Enquiry only — spec pending',
      },
    ],
  },
  {
    slug: 'jumbo-rolls',
    name: 'Jumbo / Auto Rolls',
    category: 'cotton-bulk',
    categoryLabel: 'Cotton & Bulk',
    image: null,
    keySpec: 'Wide-format cotton rolls · 100 / 120 / 140 cm ref.',
    cardSpecs: [
      { label: 'Widths', value: '100 / 120 / 140 cm ref.' },
      { label: 'Supply', value: 'Converter & bulk format' },
      { label: 'Alignment', value: 'IS 2369 / BP*' },
    ],
    summary:
      'Wide-format absorbent cotton rolls for converters, cut-and-pack lines, and high-volume supply.',
    description:
      'Bulk wide-format rolls intended for converting lines and institutional buyers. Exact roll widths, net weights, core diameter, wrapping, and palletization are confirmed per order.',
    highlights: [
      'Reference widths: 100 cm, 120 cm, and 140 cm',
      'Roll weight and wrap specification confirmed per quotation',
      'Suitable for downstream converting enquiry',
    ],
    standards: ['IS 2369 / BP*'],
    verificationNote:
      'Roll weights, core specs, exact standards alignment, MOQ, and lead time are confirmed per quotation.',
    skus: [
      {
        code: 'RG-JR-100',
        variant: '100 cm wide · bulk roll (reference)',
        packing: '1 roll per wrap (confirm weight)',
        unit: 'Single roll',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-JR-120',
        variant: '120 cm wide · bulk roll (reference)',
        packing: '1 roll per wrap (confirm weight)',
        unit: 'Single roll',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-JR-140',
        variant: '140 cm wide · bulk roll (reference)',
        packing: '1 roll per wrap (confirm weight)',
        unit: 'Single roll',
        moqNote: 'Confirm per order',
      },
    ],
  },
  {
    slug: 'dialysis-kits',
    name: 'Dialysis Kits',
    category: 'procedure-kits',
    categoryLabel: 'Procedure Kits',
    image: null,
    keySpec: 'Custom procedure kit assemblies per buyer BOM',
    cardSpecs: [
      { label: 'Format', value: 'Custom component BOM' },
      { label: 'Sterility', value: 'Confirm per kit schedule' },
      { label: 'Alignment', value: 'Buyer specification*' },
    ],
    summary:
      'Custom-assembled dialysis procedure kits configured to your component list, sequence, and packing brief.',
    description:
      'Kit contents, pouch layout, labeling, and sterilization requirements are defined directly with the buyer during sampling and quotation.',
    highlights: [
      'Component list and sequence confirmed from buyer BOM',
      'Single-use pouch/tray assembly options on enquiry',
      'Private-label labeling and carton marks confirmed prior to run',
    ],
    standards: ['Buyer specification*'],
    verificationNote:
      'Exact component lists, sterilization method, shelf life, pack counts, MOQ, and lead time are confirmed per approved buyer BOM.',
    skus: [
      {
        code: 'RG-DK-STR-CUSTOM',
        variant: 'Dialysis kit — sterile option (custom BOM)',
        packing: 'Confirmed per approved specification',
        unit: 'Per quotation',
        moqNote: 'Custom BOM required',
      },
      {
        code: 'RG-DK-NONSTR-CUSTOM',
        variant: 'Dialysis kit — non-sterile option (custom BOM)',
        packing: 'Confirmed per approved specification',
        unit: 'Per quotation',
        moqNote: 'Custom BOM required',
      },
    ],
  },
  {
    slug: 'ortho-rolls',
    name: 'Ortho Rolls',
    category: 'bandages-ortho',
    categoryLabel: 'Bandages & Ortho',
    image: null,
    keySpec: 'Soft orthopaedic cast padding rolls · widths on enquiry',
    cardSpecs: [
      { label: 'Widths', value: '10 / 15 / 20 cm reference' },
      { label: 'Material', value: 'Fibre blend to confirm' },
      { label: 'Alignment', value: 'Buyer specification*' },
    ],
    summary:
      'Soft cast padding rolls intended for orthopaedic casting and splinting support.',
    description:
      'Orthopaedic padding rolls wound for even application under cast materials. Exact fibre blend, GSM, width/length tolerances, and packing counts are confirmed against buyer specification.',
    highlights: [
      'Reference widths: 10 cm, 15 cm, and 20 cm',
      'Bulk or buyer-brand packing options confirmed per order',
      'Fibre blend and GSM confirmed during sampling',
    ],
    standards: ['Buyer specification*'],
    verificationNote:
      'Material blend, GSM, pack counts, MOQ, and lead time are confirmed per quotation.',
    skus: [
      {
        code: 'RG-OR-1003',
        variant: '10 cm × 3 m (reference)',
        packing: '12 rolls/pack, 10 packs/case (indicative — confirm)',
        unit: 'Case of 120 rolls',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-OR-1503',
        variant: '15 cm × 3 m (reference)',
        packing: '12 rolls/pack, 8 packs/case (indicative — confirm)',
        unit: 'Case of 96 rolls',
        moqNote: 'Confirm per order',
      },
      {
        code: 'RG-OR-2003',
        variant: '20 cm × 3 m (reference)',
        packing: '6 rolls/pack, 10 packs/case (indicative — confirm)',
        unit: 'Case of 60 rolls',
        moqNote: 'Confirm per order',
      },
    ],
  },
];

export const TOTAL_CATEGORIES = new Set(
  PRODUCTS.map((product) => product.category),
).size;
export const TOTAL_SKUS = PRODUCTS.reduce((sum, product) => sum + product.skus.length, 0);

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
  eyebrow: 'Medical textile converting · Rajapalayam · Est. 2014',
  title: 'Absorbent cotton & medical textiles, supplied to your specification.',
  subtitle:
    'Rohit Enterprises supplies hospitals, distributors, and private-label partners from Rajapalayam, Tamil Nadu with gauze dressings, roller bandages, absorbent cotton products, and custom kit enquiries.',
  primaryCta: { label: 'View Products', to: '/products' },
  secondaryCta: { label: 'Request Bulk Quote', to: '/contact' },
  proofPoints: ['HSN 3005', 'EXW / FOB enquiry options', 'Private label on request'],
};

export const AUDIENCE_TABS = [
  {
    id: 'hospitals',
    label: 'Hospitals & Clinics',
    title: 'Practical dressings for routine clinical procurement.',
    body: 'Source gauze pads, swabs, roller bandages, gamjee pads, cotton wool, cotton balls, and ortho rolls against your facility specification and packing requirements.',
    specs: [
      'Sterile and non-sterile options confirmed per order',
      'X-ray detectable gauze options on enquiry',
      'Batch-identified packing and dispatch documentation',
      'Multi-category quotation requests supported',
    ],
    cta: { label: 'Request Facility Quote', to: '/contact' },
  },
  {
    id: 'distributors',
    label: 'Distributors & Importers',
    title: 'A straightforward medical textile range from Rajapalayam.',
    body: 'Build a consolidated enquiry across multiple product categories with clear SKU coding, carton planning, and export documentation aligned to your destination port.',
    specs: [
      `${TOTAL_CATEGORIES} product categories, ${TOTAL_SKUS} reference SKUs`,
      'EXW Rajapalayam / FOB Tuticorin & Chennai on enquiry',
      'HSN 3005 documentation support',
      'Buyer-brand and bulk carton packing options',
    ],
    cta: { label: 'Discuss Distribution', to: '/contact' },
  },
  {
    id: 'oem',
    label: 'OEM & Private Label',
    title: 'Packed to your approved specification and artwork.',
    body: 'Share your pouch copy, label requirements, carton marks, or custom dialysis kit component list so we can confirm sampling and feasibility before bulk production.',
    specs: [
      'Pouch, label, and carton artwork confirmed before run',
      'Custom dialysis kit enquiries based on buyer BOM',
      'Sampling approval step before bulk production',
      'Batch-coded carton marking confirmed per order',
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
    label: 'Standards on Enquiry',
    detail: 'IS / BP / EN 14079 alignment confirmed per order specification.',
  },
  {
    label: 'EXW / FOB · Tuticorin & Chennai',
    detail: 'Dispatch terms and port handling confirmed on quotation.',
  },
  {
    label: 'Est. 2014 · Rajapalayam, TN',
    detail: 'Medical textile converting from Virudhunagar district, Tamil Nadu.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Spec & Sampling',
    body: 'Share sizes, ply, packing format, quantities, and destination port. We confirm feasibility, specifications, and sample availability before quoting.',
  },
  {
    number: '02',
    title: 'Production & Checks',
    body: 'Orders follow the approved sample and written specification, with stage checks covering dimensions, weight, finish, and packing.',
  },
  {
    number: '03',
    title: 'Packing & Dispatch',
    body: 'Finished cartons are labelled and prepared for EXW Rajapalayam or FOB Tuticorin / Chennai dispatch as agreed on the proforma invoice.',
  },
];

export const TIMELINE = [
  {
    year: '2014',
    title: 'Founded in Rajapalayam',
    body: 'Rohit Enterprises was established in Rajapalayam, Virudhunagar district, focused on absorbent cotton and gauze converting.',
  },
  {
    year: 'Range expansion',
    title: 'Broader medical textile catalogue',
    body: 'The enquiry range covers gauze pads, gauze swabs, gamjee pads, roller bandages, cotton wool, cotton balls, jumbo rolls, ortho rolls, and custom dialysis kit assemblies.',
  },
  {
    year: 'Today',
    title: 'B2B supply from Tamil Nadu',
    body: 'Working with hospitals, distributors, and private-label buyers seeking clear specifications, honest quoting, and EXW or FOB dispatch coordination.',
  },
];

export const INFRASTRUCTURE_ROWS = [
  {
    area: 'Converting & finishing',
    control: 'Gauze cutting, folding, rolling, and cotton preparation against agreed order sheets.',
    evidence: 'Line changeover check (specific capacities confirmed on enquiry).',
  },
  {
    area: 'Packing zones',
    control: 'Organized packing according to approved pouch, wrap, and carton formats.',
    evidence: 'Packing list and label check per batch.',
  },
  {
    area: 'Incoming materials',
    control: 'Materials checked against agreed buyer specification before production.',
    evidence: 'Lot identification record (details available on request).',
  },
  {
    area: 'In-process quality',
    control: 'Dimensions, weight, finish, and visual cleanliness verified during runs.',
    evidence: 'Inspection sheets aligned to agreed order terms.',
  },
  {
    area: 'Final release & traceability',
    control: 'Carton counts, labels, batch code, and packing integrity verified prior to dispatch.',
    evidence: 'Batch packing record and dispatch paperwork.',
  },
];

export const REGULATORY_STATUS = {
  label: 'Verification pending — supplied on request',
  summary:
    'Formal license numbers, registrations, quality certifications, and third-party test reports are not listed publicly here until verified copies are confirmed for publication.',
  details:
    'Buyers requiring regulatory documentation, GST/export registration details, or product-specific test references should email work@rohitenterprises.co with their target product and destination market.',
};

export const RESOURCE_CARDS = [
  {
    title: 'Standards Reference Sheet',
    subtitle: 'Overview of IS 758, IS 863, IS 2369, and EN 14079 where commonly referenced.',
    meta: '4 standards',
    variant: 'blue',
    href: '#standards-table',
  },
  {
    title: 'Export Documentation Checklist',
    subtitle: 'Common documents to align before dispatch from Tuticorin or Chennai.',
    meta: '8 checklist items',
    variant: 'light',
    href: '#export-checklist',
  },
  {
    title: 'Bulk Quote Preparation',
    subtitle: 'Build a SKU list with quantities and packing units before emailing our team.',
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
    note: 'Applicability and test parameters confirmed per buyer specification.',
  },
  {
    code: 'IS 863',
    scope: 'Cotton roller bandages, woven edge',
    products: 'Roller bandages',
    note: 'Width, length, and construction confirmed at sampling.',
  },
  {
    code: 'IS 2369',
    scope: 'Absorbent cotton wool',
    products: 'Absorbent cotton wool, jumbo / auto rolls',
    note: 'Specification confirmed per order enquiry.',
  },
  {
    code: 'EN 14079',
    scope: 'Absorbent cotton gauze performance requirements',
    products: 'Gauze pads, gauze swabs',
    note: 'Referenced for export enquiries; test methods confirmed prior to order.',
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
      'MOQ depends on product, size, ply, packing format, and private-label requirements. Share your target SKUs, quantities, and destination port for a confirmed quotation.',
  },
  {
    question: 'Can you supply X-ray detectable gauze?',
    answer:
      'X-ray detectable gauze pads and swabs can be requested at enquiry. Please specify the option so we can confirm current availability, sizes, and specification details.',
  },
  {
    question: 'Do you support private-label and OEM packaging?',
    answer:
      'Private-label and buyer-brand packing can be discussed per order. Share your artwork brief, label fields, and target market requirements with our team.',
  },
  {
    question: 'Which ports and Incoterms do you work with?',
    answer:
      'Typical enquiry terms are EXW Rajapalayam and FOB Tuticorin or Chennai. Share your preferred Incoterm and destination port so dispatch options can be confirmed.',
  },
  {
    question: 'How do I request samples?',
    answer:
      'Add the target SKUs to your quote list or email work@rohitenterprises.co with sizes, ply, packing, and quantity. We will confirm sample availability and dispatch details.',
  },
  {
    question: 'Are certificates and test reports available?',
    answer:
      'Specific certificates, regulatory registrations, and test reports are confirmed against your order and destination market during enquiry. Email work@rohitenterprises.co to request verified documents.',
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
