export type PropertyType = 'house' | 'condo' | 'apartment' | 'small-office';

export type CleaningType =
  | 'standard'
  | 'deep'
  | 'spring'
  | 'move-in'
  | 'move-out'
  | 'airbnb'
  | 'short-term-rental'
  | 'post-construction'
  | 'small-office'
  | 'commercial';

export type CleaningFrequency = 'one-time' | 'weekly' | 'biweekly' | 'monthly';

export interface ExtraPricingRule {
  id: string;
  label: string;
  description: string;
  price: number;
  applicableTo: PropertyType[];
}

export interface SqFtTier {
  id: string;
  label: string;
  minSqFt: number;
  maxSqFt: number;
  adjustment: number;
}

export interface PricingConfig {
  currency: 'CAD';
  rangeVariancePercent: number;
  propertyBasePrices: Record<PropertyType, number>;
  perBedroomPrice: number;
  perBathroomPrice: number;
  sqFtTiers: SqFtTier[];
  cleaningTypeMultipliers: Record<CleaningType, number>;
  cleaningTypeLabels: Record<CleaningType, string>;
  frequencyDiscounts: Record<CleaningFrequency, number>;
  frequencyLabels: Record<CleaningFrequency, string>;
  extras: ExtraPricingRule[];
  disclaimer: string;
}

export interface PricingInput {
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  sqFtTierId: string;
  customSqFt?: number;
  cleaningType: CleaningType;
  frequency: CleaningFrequency;
  selectedExtras: string[];
}

export interface PricingBreakdownItem {
  label: string;
  amount: number;
}

export interface PricingEstimate {
  low: number;
  high: number;
  midpoint: number;
  subtotalBeforeDiscount: number;
  discountPercent: number;
  discountAmount: number;
  extrasTotal: number;
  breakdown: PricingBreakdownItem[];
  serviceLabel: string;
  propertyLabel: string;
  frequencyLabel: string;
  sqFtLabel: string;
  selectedExtraLabels: string[];
  disclaimer: string;
  isCustomScopeRecommended: boolean;
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  house: 'House',
  condo: 'Condo',
  apartment: 'Apartment',
  'small-office': 'Small Office / Retail',
};

export const ALLOWED_CLEANING_TYPES_BY_PROPERTY: Record<PropertyType, CleaningType[]> = {
  house: ['standard', 'deep', 'spring', 'move-in', 'move-out', 'airbnb', 'short-term-rental', 'post-construction'],
  condo: ['standard', 'deep', 'spring', 'move-in', 'move-out', 'airbnb', 'short-term-rental', 'post-construction'],
  apartment: ['standard', 'deep', 'spring', 'move-in', 'move-out', 'airbnb', 'short-term-rental'],
  'small-office': ['small-office', 'commercial', 'deep', 'post-construction'],
};

export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  currency: 'CAD',
  rangeVariancePercent: 10,
  propertyBasePrices: {
    apartment: 125,
    condo: 135,
    house: 165,
    'small-office': 155,
  },
  perBedroomPrice: 28,
  perBathroomPrice: 36,
  sqFtTiers: [
    { id: 'under-700', label: 'Under 700 sq ft', minSqFt: 0, maxSqFt: 699, adjustment: 0 },
    { id: '700-1100', label: '700 – 1,100 sq ft', minSqFt: 700, maxSqFt: 1100, adjustment: 20 },
    { id: '1101-1600', label: '1,101 – 1,600 sq ft', minSqFt: 1101, maxSqFt: 1600, adjustment: 45 },
    { id: '1601-2200', label: '1,601 – 2,200 sq ft', minSqFt: 1601, maxSqFt: 2200, adjustment: 80 },
    { id: '2201-3000', label: '2,201 – 3,000 sq ft', minSqFt: 2201, maxSqFt: 3000, adjustment: 125 },
    { id: 'over-3000', label: '3,000+ sq ft', minSqFt: 3001, maxSqFt: 10000, adjustment: 180 },
  ],
  cleaningTypeMultipliers: {
    standard: 1.0,
    deep: 1.4,
    spring: 1.45,
    'move-in': 1.55,
    'move-out': 1.55,
    airbnb: 1.15,
    'short-term-rental': 1.15,
    'post-construction': 1.75,
    'small-office': 1.05,
    commercial: 1.2,
  },
  cleaningTypeLabels: {
    standard: 'Standard Cleaning',
    deep: 'Deep Cleaning',
    spring: 'Spring Cleaning',
    'move-in': 'Move-In Cleaning',
    'move-out': 'Move-Out Cleaning',
    airbnb: 'Airbnb Cleaning',
    'short-term-rental': 'Short-Term Rental Cleaning',
    'post-construction': 'Post-Construction Cleaning',
    'small-office': 'Small Office Cleaning',
    commercial: 'Commercial / Retail Cleaning',
  },
  frequencyDiscounts: {
    'one-time': 0,
    weekly: 15,
    biweekly: 10,
    monthly: 5,
  },
  frequencyLabels: {
    'one-time': 'One-Time',
    weekly: 'Weekly',
    biweekly: 'Biweekly',
    monthly: 'Monthly',
  },
  extras: [
    {
      id: 'inside-oven',
      label: 'Inside Oven',
      description: 'Degrease oven interior, racks, and glass door.',
      price: 40,
      applicableTo: ['house', 'condo', 'apartment'],
    },
    {
      id: 'inside-fridge',
      label: 'Inside Refrigerator',
      description: 'Wipe interior shelves, drawers, and seals (empty or lightly stocked).',
      price: 40,
      applicableTo: ['house', 'condo', 'apartment', 'small-office'],
    },
    {
      id: 'interior-windows',
      label: 'Interior Windows & Sills',
      description: 'Clean reachable interior glass panes and tracks.',
      price: 45,
      applicableTo: ['house', 'condo', 'apartment', 'small-office'],
    },
    {
      id: 'inside-cabinets',
      label: 'Inside Kitchen Cabinets',
      description: 'Wipe empty interior cabinet shelves and drawers.',
      price: 45,
      applicableTo: ['house', 'condo', 'apartment', 'small-office'],
    },
    {
      id: 'finished-basement',
      label: 'Finished Basement / Extra Area',
      description: 'Vacuum, dust, and mop an additional finished basement or den.',
      price: 55,
      applicableTo: ['house', 'small-office'],
    },
    {
      id: 'balcony-sweep',
      label: 'Balcony / Patio Sweep',
      description: 'Sweep debris and wipe outdoor patio door glass.',
      price: 30,
      applicableTo: ['house', 'condo', 'apartment'],
    },
  ],
  disclaimer:
    'Your estimate is indicative and subject to confirmation. Final pricing and availability will be confirmed after reviewing your request.',
};

export function resolveSqFtTier(
  sqFtTierId: string,
  customSqFt: number | undefined,
  tiers: SqFtTier[]
): SqFtTier {
  if (typeof customSqFt === 'number' && Number.isFinite(customSqFt) && customSqFt > 0) {
    const matched = tiers.find((t) => customSqFt >= t.minSqFt && customSqFt <= t.maxSqFt);
    if (matched) return matched;
    return tiers[tiers.length - 1];
  }
  return tiers.find((t) => t.id === sqFtTierId) || tiers[1] || tiers[0];
}

export function calculateEstimate(
  input: PricingInput,
  config: PricingConfig = DEFAULT_PRICING_CONFIG
): PricingEstimate {
  const safeBedrooms = input.propertyType === 'small-office' ? 0 : Math.max(0, Math.min(8, Math.round(input.bedrooms)));
  const safeBathrooms = Math.max(1, Math.min(8, Math.round(input.bathrooms)));
  const allowedTypes = ALLOWED_CLEANING_TYPES_BY_PROPERTY[input.propertyType] || ['standard'];
  const effectiveCleaningType = allowedTypes.includes(input.cleaningType)
    ? input.cleaningType
    : allowedTypes[0];

  const basePrice = config.propertyBasePrices[input.propertyType] ?? 135;
  const bedroomAdj = safeBedrooms > 1 ? (safeBedrooms - 1) * config.perBedroomPrice : 0;
  const bathroomAdj = safeBathrooms > 1 ? (safeBathrooms - 1) * config.perBathroomPrice : 0;
  const sqFtTier = resolveSqFtTier(input.sqFtTierId, input.customSqFt, config.sqFtTiers);
  const sqFtAdj = sqFtTier ? sqFtTier.adjustment : 0;

  const coreSpaceCost = basePrice + bedroomAdj + bathroomAdj + sqFtAdj;
  const multiplier = config.cleaningTypeMultipliers[effectiveCleaningType] ?? 1.0;
  const serviceAdjustedCost = Math.round(coreSpaceCost * multiplier);

  const validExtras = config.extras.filter(
    (extra) =>
      input.selectedExtras.includes(extra.id) &&
      extra.applicableTo.includes(input.propertyType)
  );
  const extrasTotal = validExtras.reduce((sum, item) => sum + item.price, 0);

  const subtotalBeforeDiscount = serviceAdjustedCost + extrasTotal;

  // Recurring frequency discounts apply only to ongoing residential/office cleaning types
  const nonRecurringTypes: CleaningType[] = ['move-in', 'move-out', 'post-construction', 'spring'];
  const eligibleForDiscount = !nonRecurringTypes.includes(effectiveCleaningType);
  const discountPercent = eligibleForDiscount
    ? config.frequencyDiscounts[input.frequency] ?? 0
    : 0;
  const discountAmount = Math.round((serviceAdjustedCost * discountPercent) / 100);
  const midpoint = Math.max(95, subtotalBeforeDiscount - discountAmount);

  const variance = (config.rangeVariancePercent ?? 10) / 100;
  const low = Math.round((midpoint * (1 - variance)) / 5) * 5;
  const high = Math.round((midpoint * (1 + variance)) / 5) * 5;

  const breakdown: PricingBreakdownItem[] = [
    {
      label: `${PROPERTY_TYPE_LABELS[input.propertyType]} base (${input.propertyType === 'small-office' ? '1 washroom' : 'up to 1 bed / 1 bath'})`,
      amount: basePrice,
    },
  ];
  if (bedroomAdj > 0) {
    breakdown.push({
      label: `Additional bedrooms (${safeBedrooms - 1})`,
      amount: bedroomAdj,
    });
  }
  if (bathroomAdj > 0) {
    breakdown.push({
      label: `Additional bathrooms (${safeBathrooms - 1})`,
      amount: bathroomAdj,
    });
  }
  if (sqFtAdj > 0) {
    breakdown.push({
      label: `Property size adjustment (${input.customSqFt ? `${input.customSqFt.toLocaleString()} sq ft` : sqFtTier.label})`,
      amount: sqFtAdj,
    });
  }
  if (multiplier !== 1) {
    breakdown.push({
      label: `${config.cleaningTypeLabels[effectiveCleaningType]} scope adjustment`,
      amount: serviceAdjustedCost - coreSpaceCost,
    });
  }
  for (const extra of validExtras) {
    breakdown.push({
      label: `Extra: ${extra.label}`,
      amount: extra.price,
    });
  }
  if (discountAmount > 0) {
    breakdown.push({
      label: `${config.frequencyLabels[input.frequency]} recurring savings (${discountPercent}%)`,
      amount: -discountAmount,
    });
  }

  return {
    low,
    high,
    midpoint,
    subtotalBeforeDiscount,
    discountPercent,
    discountAmount,
    extrasTotal,
    breakdown,
    serviceLabel: config.cleaningTypeLabels[effectiveCleaningType],
    propertyLabel: PROPERTY_TYPE_LABELS[input.propertyType],
    frequencyLabel: config.frequencyLabels[input.frequency],
    sqFtLabel: input.customSqFt
      ? `Approx. ${input.customSqFt.toLocaleString()} sq ft`
      : sqFtTier.label,
    selectedExtraLabels: validExtras.map((e) => e.label),
    disclaimer: config.disclaimer,
    isCustomScopeRecommended:
      effectiveCleaningType === 'post-construction' ||
      (input.customSqFt !== undefined && input.customSqFt > 3500) ||
      sqFtTier.id === 'over-3000',
  };
}

export function formatCAD(amount: number): string {
  const absFormatted = new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
  return amount < 0 ? `-${absFormatted}` : absFormatted;
}

export function getIndicativeStartingPrice(
  serviceSlug: string,
  config: PricingConfig = DEFAULT_PRICING_CONFIG
): number {
  const map: Record<string, PricingInput> = {
    'house-cleaning': { propertyType: 'house', bedrooms: 2, bathrooms: 1, sqFtTierId: '1101-1600', cleaningType: 'standard', frequency: 'one-time', selectedExtras: [] },
    'condo-cleaning': { propertyType: 'condo', bedrooms: 1, bathrooms: 1, sqFtTierId: 'under-700', cleaningType: 'standard', frequency: 'one-time', selectedExtras: [] },
    'apartment-cleaning': { propertyType: 'apartment', bedrooms: 1, bathrooms: 1, sqFtTierId: 'under-700', cleaningType: 'standard', frequency: 'one-time', selectedExtras: [] },
    'deep-cleaning': { propertyType: 'condo', bedrooms: 1, bathrooms: 1, sqFtTierId: '700-1100', cleaningType: 'deep', frequency: 'one-time', selectedExtras: [] },
    'spring-cleaning': { propertyType: 'house', bedrooms: 2, bathrooms: 1, sqFtTierId: '1101-1600', cleaningType: 'spring', frequency: 'one-time', selectedExtras: [] },
    'move-in-cleaning': { propertyType: 'condo', bedrooms: 1, bathrooms: 1, sqFtTierId: '700-1100', cleaningType: 'move-in', frequency: 'one-time', selectedExtras: [] },
    'move-out-cleaning': { propertyType: 'condo', bedrooms: 1, bathrooms: 1, sqFtTierId: '700-1100', cleaningType: 'move-out', frequency: 'one-time', selectedExtras: [] },
    'airbnb-cleaning': { propertyType: 'condo', bedrooms: 1, bathrooms: 1, sqFtTierId: 'under-700', cleaningType: 'airbnb', frequency: 'one-time', selectedExtras: [] },
    'short-term-rental-cleaning': { propertyType: 'condo', bedrooms: 1, bathrooms: 1, sqFtTierId: '700-1100', cleaningType: 'short-term-rental', frequency: 'one-time', selectedExtras: [] },
    'post-construction-cleaning': { propertyType: 'condo', bedrooms: 1, bathrooms: 1, sqFtTierId: '700-1100', cleaningType: 'post-construction', frequency: 'one-time', selectedExtras: [] },
    'small-office-cleaning': { propertyType: 'small-office', bedrooms: 0, bathrooms: 1, sqFtTierId: 'under-700', cleaningType: 'small-office', frequency: 'one-time', selectedExtras: [] },
    'commercial-cleaning': { propertyType: 'small-office', bedrooms: 0, bathrooms: 1, sqFtTierId: '700-1100', cleaningType: 'commercial', frequency: 'one-time', selectedExtras: [] },
  };
  const sample = map[serviceSlug] || map['condo-cleaning'];
  return calculateEstimate(sample, config).low;
}
