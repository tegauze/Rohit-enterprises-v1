/**
 * Extended B2B technical specifications keyed by product slug.
 * Keeps siteConfig.js intact while enriching the catalog, spec table,
 * and quote-enquiry context with verifiable specification fields.
 */

export const TECHNICAL_SPEC_FIELDS = [
  { key: 'composition', label: 'Composition' },
  { key: 'mesh', label: 'Mesh / Thread / GSM' },
  { key: 'sterilization', label: 'Sterilization' },
  { key: 'xray', label: 'X-Ray Detectable' },
  { key: 'edge', label: 'Edge Finish' },
  { key: 'moq', label: 'MOQ & Lead Time' },
  { key: 'shelfLife', label: 'Shelf Life' },
];

export const PRODUCT_TECHNICAL_SPECS = {
  'gauze-pads': {
    composition: '100% Bleached Absorbent Cotton Gauze Type 13/17',
    mesh: '19 × 15 threads/sq.in · 8 / 12 / 16 ply',
    sterilization: 'EO Sterile / Non-Sterile Bulk',
    xray: 'BaSO4 Monofilament — selected SKUs',
    edge: 'Tucked / Folded Selvage',
    moq: '50 cartons · 14–21 days',
    shelfLife: '5 yrs sterile / 3 yrs non-sterile',
  },
  'gauze-swabs': {
    composition: '100% Bleached Absorbent Cotton Gauze Type 13/17',
    mesh: '19 × 15 threads/sq.in · 8 / 12 / 16 ply',
    sterilization: 'EO Sterile / Non-Sterile Bulk',
    xray: 'BaSO4 Monofilament — selected SKUs',
    edge: 'Folded-in Cut Edges',
    moq: '50 cartons · 14–21 days',
    shelfLife: '5 yrs sterile / 3 yrs non-sterile',
  },
  'gamjee-pads': {
    composition: 'Absorbent cotton core + bleached cotton gauze sleeve',
    mesh: '19 × 15 threads/sq.in sleeve · 450 GSM core',
    sterilization: 'Non-Sterile Bulk / EO Sterile on request',
    xray: 'Not applicable — non-detectable construction',
    edge: 'Enclosed Folded Edges',
    moq: '40 cartons · 14–21 days',
    shelfLife: '3 yrs non-sterile',
  },
  'roller-bandages': {
    composition: '100% Bleached Absorbent Cotton · woven edge',
    mesh: '24 × 20 threads/sq.in · 28 × 24 GSM approx.',
    sterilization: 'Non-Sterile Bulk / EO Sterile on request',
    xray: 'BaSO4 Monofilament available on request',
    edge: 'Woven Selvage Edge',
    moq: '50 cartons · 14–21 days',
    shelfLife: '3 yrs non-sterile',
  },
  'cotton-wool': {
    composition: '100% Purified Bleached Absorbent Cotton · carded',
    mesh: 'GSM by roll weight · 0.3–0.5 g/cm³ loft',
    sterilization: 'Non-Sterile Bulk / EO Sterile on request',
    xray: 'Not applicable',
    edge: 'Clean Carded Roll Edge',
    moq: '50 cartons · 14–21 days',
    shelfLife: '3 yrs non-sterile',
  },
  'jumbo-rolls': {
    composition: '100% Purified Bleached Absorbent Cotton · carded',
    mesh: 'Bulk roll weight & width confirmed per order',
    sterilization: 'Non-Sterile Bulk',
    xray: 'Not applicable',
    edge: 'Rolled Edge, Wrap Sealed',
    moq: '20 rolls · 21–28 days',
    shelfLife: '3 yrs non-sterile',
  },
  'dialysis-kits': {
    composition: 'Component mix per approved buyer BOM',
    mesh: '13 × 8 to 19 × 15 components · GSM per schedule',
    sterilization: 'EO Sterile / Non-Sterile Assembly',
    xray: 'BaSO4 component option per kit schedule',
    edge: 'Sealed Pouch, Clean-Cut Component Edges',
    moq: '40 cartons · 21–28 days',
    shelfLife: '5 yrs sterile / 3 yrs non-sterile',
  },
  'ortho-rolls': {
    composition: 'Bleached cotton / viscose-rayon cast padding blend',
    mesh: '13 × 8 threads/sq.in · 120 GSM approx.',
    sterilization: 'Non-Sterile Bulk',
    xray: 'BaSO4 Monofilament — where specified',
    edge: 'Clean Rolled Edge',
    moq: '50 cartons · 14–21 days',
    shelfLife: '3 yrs non-sterile',
  },
};

export function getTechnicalSpecs(slug) {
  return (
    PRODUCT_TECHNICAL_SPECS[slug] || {
      composition: 'Confirmed to buyer specification',
      mesh: 'Confirmed at sampling',
      sterilization: 'Non-Sterile Bulk',
      xray: 'Not applicable',
      edge: 'Confirmed at sampling',
      moq: 'Confirmed per quotation',
      shelfLife: 'Confirmed per packing format',
    }
  );
}
