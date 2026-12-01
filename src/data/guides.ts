export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideItem {
  slug: string;
  title: string;
  kicker: string;
  readTime: string;
  summary: string;
  updatedAt: string;
  sections: GuideSection[];
  recommendedServiceSlug: string;
  recommendedChecklistSlug: string;
}

export const GUIDES: GuideItem[] = [
  {
    slug: 'cleaning-frequency-guide',
    title: 'Cleaning Frequency Guide',
    kicker: 'Home & Office Planning Guide',
    readTime: '5 min read',
    updatedAt: 'March 2026',
    summary:
      'A practical breakdown for Toronto homeowners, condo residents, and small offices choosing between weekly, biweekly, monthly, and seasonal cleaning schedules.',
    recommendedServiceSlug: 'house-cleaning',
    recommendedChecklistSlug: 'house-cleaning-checklist',
    sections: [
      {
        heading: 'How to Choose the Right Schedule for Your Space',
        paragraphs: [
          'The ideal cleaning rhythm depends less on square footage alone and more on daily foot traffic: how often you cook, whether you work from home, pets, children, and Toronto’s seasonal entryway grit.',
          'Rather than waiting until bathrooms and kitchens feel overwhelming, matching visit frequency to your household pace keeps maintenance visits shorter and more consistent.',
        ],
      },
      {
        heading: 'Weekly Cleaning: Best for Busy Households & Small Offices',
        paragraphs: [
          'Weekly service prevents dust, soap film, and kitchen residue from ever gaining a foothold. It carries our largest recurring percentage discount on eligible plans once confirmed.',
        ],
        bullets: [
          'Families with young children or shedding pets',
          'Households cooking daily in open-concept kitchens',
          'Client-facing small offices and retail shops seeing daily foot traffic',
          'Professionals who prefer coming home to freshly reset bathrooms every week',
        ],
      },
      {
        heading: 'Biweekly Cleaning: Toronto’s Most Popular Rhythm',
        paragraphs: [
          'Every-two-weeks cleaning strikes the sweet spot between budget and consistent upkeep for most GTA houses and condos. Light tidying in between is effortless when floors, bathrooms, and kitchens are professionally reset twice a month.',
        ],
        bullets: [
          'Couples and small families in detached homes, townhomes, or 2-bedroom condos',
          'Remote workers wanting crisp workspaces and bright living areas',
          'Households starting with a one-time Deep Clean followed by biweekly maintenance',
        ],
      },
      {
        heading: 'Monthly & Seasonal Resets',
        paragraphs: [
          'If you enjoy handling light weekly wiping yourself, a monthly maintenance visit or twice-yearly Spring/Deep Clean takes care of detailed scrubbing, baseboards, shower glass, and thorough floor care.',
        ],
      },
    ],
  },
  {
    slug: 'cleaning-supplies-guide',
    title: 'Cleaning Supplies Guide',
    kicker: 'Preparation & Care Guide',
    readTime: '4 min read',
    updatedAt: 'March 2026',
    summary:
      'What cleaning supplies and equipment providers bring to your appointment, how delicate surfaces are handled, and when to leave your preferred specialty products out.',
    recommendedServiceSlug: 'deep-cleaning',
    recommendedChecklistSlug: 'deep-cleaning-checklist',
    sections: [
      {
        heading: 'Providers Bring Their Own Supplies & Equipment',
        paragraphs: [
          'You do not need to stock buckets, mops, microfibre cloths, or a vacuum before your appointment. Cleaning providers arrive equipped with their own residential or light-commercial supplies and tools suited to kitchens, bathrooms, glass, and flooring.',
          'We do not advertise unverified environmental certifications or universal product claims; instead, we keep expectations clear and welcome any specific product preferences you share before confirmation.',
        ],
      },
      {
        heading: 'When to Request Your Own Specialty Surface Products',
        paragraphs: [
          'Certain architectural finishes common in Toronto homes benefit from manufacturer-recommended care. Let us know in your booking notes if you prefer that the cleaner use a product you keep on hand for:',
        ],
        bullets: [
          'Natural unsealed marble, travertine, or honed limestone countertops',
          'Oiled or specialty matte-finish European oak hardwood flooring',
          'High-gloss acrylic cabinetry or unlacquered brass hardware',
          'Fragrance-sensitive households preferring a specific unscented cleanser',
        ],
      },
      {
        heading: 'Simple Prep Tips Before Your Visit',
        paragraphs: [
          'Clear kitchen counters of dishes where practical, pick up small floor items, and set aside any specialty bottle you want used with a quick note. Providers handle the rest.',
        ],
      },
    ],
  },
  {
    slug: 'cleaning-prices-guide',
    title: 'Cleaning Prices Guide',
    kicker: 'Toronto CAD Pricing Transparency',
    readTime: '6 min read',
    updatedAt: 'March 2026',
    summary:
      'Understand how flat-rate cleaning estimates in Canadian Dollars (CAD) are calculated across Toronto and the GTA, and what influences your final confirmed quote.',
    recommendedServiceSlug: 'condo-cleaning',
    recommendedChecklistSlug: 'house-cleaning-checklist',
    sections: [
      {
        heading: 'Why We Use Flat-Rate Estimates Plus Clear Extras',
        paragraphs: [
          'Instead of leaving you guessing how many hours a job might run, Toronto High Service Cleaners uses a flat-rate pricing approach with transparent optional charges for special requirements.',
          'Our online calculator gives you a realistic indicative CAD price range upfront. After you submit a request, we verify your home’s exact layout and condition before communicating your final confirmed price and payment terms.',
        ],
      },
      {
        heading: 'Key Factors That Shape Your CAD Quote',
        paragraphs: [
          'Every property across the GTA is slightly different, so our central pricing rules weigh six transparent inputs:',
        ],
        bullets: [
          'Property type (apartment, condo, house, or small office)',
          'Number of bedrooms and full/half bathrooms',
          'Approximate square footage tier',
          'Cleaning scope (Standard vs. Deep, Spring, Move-In/Move-Out, Airbnb, or Post-Construction)',
          'Cleaning frequency (Weekly, Biweekly, and Monthly recurring discounts)',
          'Optional extras such as inside oven, inside refrigerator, interior windows, or finished basements',
        ],
      },
      {
        heading: 'No Online Payment Required Upfront',
        paragraphs: [
          'Submitting a cleaning request costs nothing and does not lock you into a booking. You receive final pricing, applicable payment arrangements, and confirmed timing before choosing to accept.',
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
