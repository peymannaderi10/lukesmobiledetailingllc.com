export const SERVICES = {
  signature:    { name: 'The Signature',     description: 'Interior & Exterior Detail', baseDuration: 4.0 },
  diamond:      { name: 'The Diamond',       description: 'Interior & Exterior Detail', baseDuration: 5.5 },
  basic:        { name: 'The Basic',         description: 'Interior & Exterior Detail', baseDuration: 2.5 },
  fullinterior: { name: 'The Full Interior', description: 'Interior Detail Only',       baseDuration: 3.0 },
  fullexterior: { name: 'The Full Exterior', description: 'Exterior Detail Only',       baseDuration: 2.0 },
} as const;

/** What's included per service - shown in booking step 2 and homepage package cards */
export const SERVICE_INCLUDES: Record<keyof typeof SERVICES, {
  interior?: string[];
  exterior?: string[];
  items?: string[]; // for single-focus services (fullinterior, fullexterior)
}> = {
  signature: {
    interior: [
      'Full interior deep vacuum',
      'Wipe down of all surfaces',
      'Steam cleaning of cracks & crevices vinyl',
      'Inside screens windows',
      'Application of P&S interior UV protectant',
      'Final touch up\'s & vacuum',
      'Air freshener',
    ],
    exterior: [
      'Full vehicle pre rinse',
      'Foam wash',
      'Wheels & wheel wells',
      'Tires',
      'Paint decontamination',
      'Full dry down & light polish',
      'Windows',
      'Tire shine',
      '6-8 month sealant',
    ],
  },
  diamond: {
    interior: [
      'Full interior deep vacuum',
      'Wipe down of all surfaces',
      'Heated shampoo extraction of seats and carpets',
      'Steam cleaning of cracks & crevices vinyl',
      'Inside screens windows',
      'Application of P&S interior UV protectant',
      'Leather and vinyl conditioning',
      'Final touch up\'s & vacuum',
      'Air freshener',
    ],
    exterior: [
      'Full vehicle pre rinse',
      'Foam wash',
      'Wheels & wheel wells',
      'Tires',
      'Paint decontamination',
      'Undercarriage wash',
      'Clay bar treatment',
      'Machine applied ceramic infused wax',
      'Full dry down & light polish',
      'Windows',
      'Tire shine',
    ],
  },
  basic: {
    interior: [
      'Full interior vacuum',
      'Wipe down of all surfaces',
      'Inside screens windows',
      'Air freshener',
    ],
    exterior: [
      'Foam wash',
      'Wheels cleaned',
      'Tires',
      'Full dry down',
      'Windows',
      'Tire shine',
    ],
  },
  fullinterior: {
    items: [
      'Full interior deep vacuum',
      'Wipe down of all surfaces',
      'Steam cleaning of cup holders, vinyl, air vents & floor mats',
      'Inside screens windows',
      'Application of P&S interior UV protectant',
      'Final touch up\'s & double vacuum',
      'Air freshener & business card to finish it off!',
    ],
  },
  fullexterior: {
    items: [
      'Rinse of entire car/truck',
      'Foam wash',
      'Wheels & tires',
      'Bug/road debris removed',
      'Paint decontamination',
      'Drying of entire vehicle',
      'Windows cleaned',
      'Steam cleaning of wheel wells & rims',
      '6-8 month sealant',
    ],
  },
};

export type ServiceKey = keyof typeof SERVICES;

export const VEHICLES = {
  sedan: { name: 'Sedan / Coupe' },
  suv:   { name: 'SUV / Compact Pick Up' },
  truck: { name: 'Midsize Pick Up' },
  xl:    { name: 'Heavy Duty Pick Up / Van' },
} as const;

export type VehicleKey = keyof typeof VEHICLES;

export const CONDITIONS = {
  clean:  { name: 'Clean',          description: 'Regularly maintained, light everyday dirt' },
  dirty:  { name: 'Somewhat Dirty', description: "Noticeable buildup, hasn't been cleaned in a while" },
  filthy: { name: 'Filthy',         description: 'Heavy dirt, odors, stains, or long-term neglect' },
} as const;

export type ConditionKey = keyof typeof CONDITIONS;

/** Price matrix: service -> vehicle -> condition -> price. Basic has no filthy tier; dirty used as fallback. */
const PRICE_MATRIX: Record<ServiceKey, Record<VehicleKey, Partial<Record<ConditionKey, number>>>> = {
  signature: {
    sedan: { clean: 250, dirty: 280, filthy: 350 },
    suv:   { clean: 265, dirty: 295, filthy: 365 },
    truck: { clean: 270, dirty: 310, filthy: 400 },
    xl:    { clean: 270, dirty: 315, filthy: 415 },
  },
  diamond: {
    sedan: { clean: 415, dirty: 470, filthy: 570 },
    suv:   { clean: 415, dirty: 490, filthy: 590 },
    truck: { clean: 415, dirty: 500, filthy: 600 },
    xl:    { clean: 445, dirty: 515, filthy: 615 },
  },
  fullinterior: {
    sedan: { clean: 205, dirty: 245, filthy: 315 },
    suv:   { clean: 215, dirty: 255, filthy: 315 },
    truck: { clean: 215, dirty: 270, filthy: 345 },
    xl:    { clean: 255, dirty: 280, filthy: 415 },
  },
  fullexterior: {
    sedan: { clean: 110,  dirty: 135, filthy: 185 },
    suv:   { clean: 115,  dirty: 140, filthy: 190 },
    truck: { clean: 115,  dirty: 155, filthy: 205 },
    xl:    { clean: 155, dirty: 195, filthy: 215 },
  },
  basic: {
    sedan: { clean: 170, dirty: 215 },
    suv:   { clean: 175, dirty: 245 },
    truck: { clean: 185, dirty: 255 },
    xl:    { clean: 215, dirty: 295 },
  },
};

export const ADDONS = {
  pethair:       { label: 'Pet Hair Removal',              price: 70,  duration: 0.5 },
  odor:          { label: 'Odor Elimination',              price: 80,  duration: 0.5 },
  enginebay:     { label: 'Engine Bay Clean',              price: 100,  duration: 1.0 },
  headlights:    { label: 'Headlight Restoration',         price: 65,  duration: 0.5 },
  scratch:       { label: 'Light Scratch Removal',        price: 110,  duration: 1.0 },
  carpetshampoo: { label: 'Carpet Shampooing',             price: 95,  duration: 1.5 },
  leather:       { label: 'Leather Restoration',            price: 95,  duration: 1.5 },
  dentrepair:    { label: 'Dent Repair',                   price: 95,  duration: 1.5 },
  fullwax:       { label: 'Full Wax & Light Polish',       price: 75,  duration: 0.5 },
  ceramicwindows: { label: '3 Year Ceramic Coating (Windows)', price: 170, duration: 2.5 },
  undercarriage: { label: 'Undercarriage + Engine Bay + Wash', price: 120, duration: 2.5 },
} as const;

export type AddonKey = keyof typeof ADDONS;

function getBasePrice(serviceKey: ServiceKey, vehicleKey: VehicleKey, conditionKey: ConditionKey): number {
  const matrix = PRICE_MATRIX[serviceKey][vehicleKey];
  return (matrix[conditionKey] ?? matrix.dirty ?? matrix.clean ?? 0) as number;
}

export function calculateQuote(params: {
  serviceKey: ServiceKey;
  vehicleKey: VehicleKey;
  conditionKey: ConditionKey;
  addonKeys: AddonKey[];
}) {
  const service = SERVICES[params.serviceKey];
  const basePrice = getBasePrice(params.serviceKey, params.vehicleKey, params.conditionKey);
  const addons = params.addonKeys.map(k => ADDONS[k]);

  const addonTotal = addons.reduce((sum, a) => sum + a.price, 0);
  const addonDur = addons.reduce((sum, a) => sum + a.duration, 0);

  return {
    totalPrice: basePrice + addonTotal,
    durationHours: +(service.baseDuration + addonDur).toFixed(1),
    breakdown: {
      base: basePrice,
      vehicleAdj: 0,
      conditionAdj: 0,
      addonTotal,
    },
  };
}
