/**
 * Extended B2B technical specification records keyed by product slug.
 *
 * IMPORTANT (Content Verification):
 * Unverified numeric parameters (thread counts, GSM, MOQ carton counts,
 * lead-time day ranges, shelf life, and sterilization claims) have been
 * replaced with neutral confirmation statuses until explicitly verified
 * by the company owner. Fill in confirmed values below as they are verified.
 */

export const TECHNICAL_SPEC_FIELDS = [
  { key: 'composition', label: 'Material / Composition' },
  { key: 'construction', label: 'Ply / Mesh / GSM' },
  { key: 'sterilization', label: 'Sterilization' },
  { key: 'xray', label: 'X-Ray Detectable' },
  { key: 'edge', label: 'Edge / Roll Finish' },
  { key: 'moq', label: 'MOQ & Lead Time' },
  { key: 'shelfLife', label: 'Shelf Life' },
  { key: 'standards', label: 'Referenced Standard' },
];

export const PRODUCT_TECHNICAL_SPECS = {
  'gauze-pads': {
    composition: 'Absorbent cotton gauze (specification confirmed at enquiry)',
    construction: 'Multi-ply options (8 / 12 / 16 ply reference) — mesh/GSM to be confirmed',
    sterilization: 'To be confirmed per order (sterile / non-sterile enquiry options)',
    xray: 'Optional — confirm availability and thread spec per SKU',
    edge: 'Folded edges (exact finish confirmed at sampling)',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per packing format',
    standards: 'IS 758 / BP / EN 14079 alignment to be confirmed per order',
  },
  'gauze-swabs': {
    composition: 'Absorbent cotton gauze (specification confirmed at enquiry)',
    construction: 'Multi-ply folded swabs — exact thread count and GSM to be confirmed',
    sterilization: 'To be confirmed per order (sterile / non-sterile enquiry options)',
    xray: 'Optional — confirm availability and thread spec per SKU',
    edge: 'Folded-in edges (confirmed at sampling)',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per packing format',
    standards: 'IS 758 / BP / EN 14079 alignment to be confirmed per order',
  },
  'gamjee-pads': {
    composition: 'Absorbent cotton core enclosed in cotton gauze sleeve',
    construction: 'Core GSM and sleeve mesh to be confirmed per buyer specification',
    sterilization: 'To be confirmed per order',
    xray: 'Not specified',
    edge: 'Enclosed folded edges (confirmed at sampling)',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per packing format',
    standards: 'Buyer specification — standards alignment to be confirmed',
  },
  'roller-bandages': {
    composition: 'Cotton gauze roller bandage (bleaching & weave confirmed at enquiry)',
    construction: 'Width, length, and thread count confirmed per order',
    sterilization: 'To be confirmed per order',
    xray: 'Not specified',
    edge: 'Woven edge option (confirmed at sampling)',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per packing format',
    standards: 'IS 863 alignment to be confirmed per order',
  },
  'cotton-wool': {
    composition: 'Absorbent cotton wool (purification/bleaching confirmed at enquiry)',
    construction: 'Roll weights and GSM confirmed per order',
    sterilization: 'To be confirmed per order',
    xray: 'Not applicable',
    edge: 'Carded roll format',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per packing format',
    standards: 'IS 2369 / BP alignment to be confirmed per order',
  },
  'cotton-balls': {
    composition: 'Absorbent cotton (grade & bleaching to be confirmed)',
    construction: 'Ball weight, diameter, and piece count per pack to be confirmed',
    sterilization: 'To be confirmed per order',
    xray: 'Not applicable',
    edge: 'Formed cotton ball (confirm non-woven/pure cotton spec)',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per packing format',
    standards: 'To be confirmed per buyer specification',
  },
  'jumbo-rolls': {
    composition: 'Absorbent cotton bulk roll (specification confirmed at enquiry)',
    construction: 'Width, roll weight, and winding confirmed per order',
    sterilization: 'To be confirmed per order (typically non-sterile bulk)',
    xray: 'Not applicable',
    edge: 'Wrapped bulk roll',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per packing format',
    standards: 'IS 2369 / BP alignment to be confirmed per order',
  },
  'dialysis-kits': {
    composition: 'Component list defined per approved buyer BOM',
    construction: 'Kit contents, sequence, and pouch layout confirmed per order',
    sterilization: 'To be confirmed per approved kit specification',
    xray: 'Per buyer BOM where applicable',
    edge: 'Pouch and carton spec confirmed at sampling',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per approved component list',
    standards: 'Buyer specification — documentation confirmed at enquiry',
  },
  'ortho-rolls': {
    composition: 'Orthopaedic cast padding (fibre blend to be confirmed)',
    construction: 'Width, length, and GSM confirmed per order',
    sterilization: 'To be confirmed per order',
    xray: 'Not specified',
    edge: 'Rolled cast padding format',
    moq: 'Confirmed per quotation',
    shelfLife: 'To be confirmed per packing format',
    standards: 'Buyer specification — standards alignment to be confirmed',
  },
};

export function getTechnicalSpecs(slug) {
  return (
    PRODUCT_TECHNICAL_SPECS[slug] || {
      composition: 'To be confirmed per buyer specification',
      construction: 'To be confirmed at sampling',
      sterilization: 'To be confirmed per order',
      xray: 'Not specified',
      edge: 'To be confirmed at sampling',
      moq: 'Confirmed per quotation',
      shelfLife: 'To be confirmed per packing format',
      standards: 'To be confirmed per order',
    }
  );
}
