import { SITE_IMAGES } from './images';
import type { CleaningType, PropertyType } from '../shared/pricing';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  category: 'Residential' | 'Commercial';
  shortSummary: string;
  heroImage: string;
  heroImageAlt: string;
  heroDescription: string;
  defaultPropertyType: PropertyType;
  defaultCleaningType: CleaningType;
  suitableFor: string[];
  includedTasks: string[];
  optionalExtras: string[];
  pricingGuidance: string;
  checklistSlug: string;
  relatedServiceSlugs: string[];
  faqs: ServiceFaq[];
}

export const EXCLUDED_SERVICES: { title: string; detail: string }[] = [
  {
    title: 'Senior home care or specialist senior cleaning',
    detail: 'We do not provide personal care, medical sanitation, or specialised assisted-living services.',
  },
  {
    title: 'Decluttering and home organisation',
    detail: 'Standard visits focus on surface, floor, kitchen, and bathroom cleaning rather than sorting or organizing personal belongings.',
  },
  {
    title: 'Industrial cleaning',
    detail: 'Warehouses, manufacturing plants, and heavy commercial facilities fall outside our residential and small-office scope.',
  },
  {
    title: 'Unapproved specialist restoration services',
    detail: 'Biohazard remediation, mould abatement, fire/flood restoration, and hoarding remediation are not offered.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'house-cleaning',
    name: 'House Cleaning',
    category: 'Residential',
    shortSummary: 'Consistent general cleaning tailored to detached, semi-detached, and townhouse homes across the GTA.',
    heroImage: SITE_IMAGES.happyHomeowners,
    heroImageAlt: 'Relaxed Toronto homeowners enjoying coffee in their freshly cleaned living room',
    heroDescription:
      'Keep your entire home fresh, orderly, and ready for busy weekdays or weekend guests. Our house cleaning service covers kitchens, bathrooms, bedrooms, living areas, stairs, and entryways on a one-time or recurring schedule.',
    defaultPropertyType: 'house',
    defaultCleaningType: 'standard',
    suitableFor: [
      'Busy Toronto families seeking weekly or biweekly home upkeep',
      'Homeowners preparing for guests, holidays, or family gatherings',
      'Multi-storey detached, semi-detached, and townhouse properties',
    ],
    includedTasks: [
      'Dusting reachable surfaces, furniture, shelving, window sills, and light switches',
      'Kitchen countertop, sink, faucet, exterior appliance, stovetop, and microwave-interior wiping',
      'Full bathroom cleaning including vanity, mirrors, tub/shower surround, and toilet sanitization',
      'Vacuuming carpets, rugs, staircases, and hard floors followed by damp mopping',
      'Emptying household waste bins and tidying visible living surfaces',
    ],
    optionalExtras: [
      'Inside oven degreasing and rack scrubbing',
      'Inside refrigerator shelves and drawers',
      'Finished basement or recreation room cleaning',
      'Interior window panes and sill tracks',
    ],
    pricingGuidance:
      'Flat-rate indicative estimates are based on bedrooms, bathrooms, approximate square footage, and cleaning frequency. Recurring weekly, biweekly, and monthly plans include scheduled savings once confirmed.',
    checklistSlug: 'house-cleaning-checklist',
    relatedServiceSlugs: ['deep-cleaning', 'spring-cleaning', 'condo-cleaning'],
    faqs: [
      {
        question: 'Do I need to provide cleaning supplies or a vacuum?',
        answer:
          'No. Cleaning providers bring their own supplies and equipment. If you have specialty stone, hardwood, or preferred products you would like used on specific surfaces, mention that in your request.',
      },
      {
        question: 'How do recurring house cleanings work?',
        answer:
          'You can request weekly, biweekly, or monthly visits. After reviewing your home details, we confirm your final flat rate, payment terms, and recurring schedule before booking.',
      },
      {
        question: 'Are stairs and finished basements included automatically?',
        answer:
          'Main living staircases are part of standard multi-level house cleaning. Finished basements or additional recreation rooms can be added as an optional extra in our pricing calculator.',
      },
    ],
  },
  {
    slug: 'condo-cleaning',
    name: 'Condo Cleaning',
    category: 'Residential',
    shortSummary: 'Focused cleaning designed for Toronto high-rise and mid-rise condominium layouts, glass, and compact kitchens.',
    heroImage: SITE_IMAGES.condoLiving,
    heroImageAlt: 'Spotless modern Downtown Toronto high-rise condo with floor-to-ceiling windows',
    heroDescription:
      'Condominium living comes with high-visibility surfaces, floor-to-ceiling glass, stainless-steel kitchens, and building concierge protocols. We tailor every condo visit for efficient, thorough care without disrupting your schedule.',
    defaultPropertyType: 'condo',
    defaultCleaningType: 'standard',
    suitableFor: [
      'Downtown, Midtown, and North York condo owners and residents',
      'Professionals balancing work-from-home days with neat living spaces',
      'Studio, 1-bedroom, 1+den, and multi-bedroom condo layouts',
    ],
    includedTasks: [
      'Kitchen island, quartz/granite counters, backsplash, sink, and exterior cabinetry wiping',
      'Polishing bathroom glass shower doors, chrome fixtures, mirrors, and porcelain surfaces',
      'Dusting media consoles, shelving, baseboards, and reachable interior ledges',
      'Careful vacuuming and mopping of engineered hardwood, laminate, and tile flooring',
      'Emptying kitchen and bathroom bins and straightening main living zones',
    ],
    optionalExtras: [
      'Inside oven and inside refrigerator cleaning',
      'Interior balcony door glass and balcony sweep',
      'Den or home-office detailed dusting',
      'Inside empty kitchen cabinets',
    ],
    pricingGuidance:
      'Condo estimates reflect suite bedroom count, bathroom count, approximate square footage, and whether you choose standard maintenance or a deeper reset.',
    checklistSlug: 'condo-cleaning-checklist',
    relatedServiceSlugs: ['apartment-cleaning', 'deep-cleaning', 'move-out-cleaning'],
    faqs: [
      {
        question: 'How do building concierge sign-in and parking work?',
        answer:
          'Once we follow up to confirm your request, we note concierge key instructions, buzzer codes, or visitor parking details so arrival runs smoothly.',
      },
      {
        question: 'Is a den counted as a bedroom in the calculator?',
        answer:
          'Open alcoves do not need to be counted as a full bedroom, while enclosed dens used as a guest room or office are best noted in your instructions so we quote accurately.',
      },
    ],
  },
  {
    slug: 'apartment-cleaning',
    name: 'Apartment Cleaning',
    category: 'Residential',
    shortSummary: 'Practical, straightforward cleaning for studios, one-bedroom, and multi-bedroom rental apartments.',
    heroImage: SITE_IMAGES.condoLiving,
    heroImageAlt: 'Bright, freshly cleaned Toronto apartment living room',
    heroDescription:
      'Whether you live in a classic low-rise walk-up or a purpose-built Toronto rental tower, our apartment cleaning service keeps kitchens, bathrooms, and high-traffic floors spotless on a flexible one-time or recurring basis.',
    defaultPropertyType: 'apartment',
    defaultCleaningType: 'standard',
    suitableFor: [
      'Tenants in studios, 1-bedroom, 2-bedroom, and family-sized rental units',
      'Shared apartments needing reliable biweekly common-area and bath upkeep',
      'Residents wanting a fresh reset before hosting or seasonal transitions',
    ],
    includedTasks: [
      'Full kitchen surface sanitization, stovetop wiping, sink scrubbing, and exterior fridge/oven polish',
      'Bathroom tub, shower tile, vanity, mirror, and toilet cleaning',
      'Bedroom and living-area dusting of accessible furniture and ledges',
      'Vacuuming rugs and sweeping/mopping hardwood, parquet, vinyl, or tile floors',
      'Waste bin emptying and neat finishing touches',
    ],
    optionalExtras: [
      'Inside refrigerator and freezer shelving',
      'Inside oven cleaning',
      'Interior window panes and sill wiping',
      'Inside kitchen cupboards',
    ],
    pricingGuidance:
      'Apartment cleaning carries our most accessible starting rates, adjusted simply by unit size, bathrooms, and optional extras.',
    checklistSlug: 'apartment-cleaning-checklist',
    relatedServiceSlugs: ['condo-cleaning', 'move-out-cleaning', 'deep-cleaning'],
    faqs: [
      {
        question: 'Do I have to be home during the cleaning?',
        answer:
          'Not necessarily. During our confirmation call we agree on access arrangements that work for your building and schedule.',
      },
      {
        question: 'Can I book a one-time apartment clean without a contract?',
        answer:
          'Yes. You can submit a one-time cleaning request with zero ongoing commitment, or switch to recurring visits later.',
      },
    ],
  },
  {
    slug: 'deep-cleaning',
    name: 'Deep Cleaning',
    category: 'Residential',
    shortSummary: 'Intensive top-to-bottom detail work targeting built-up grease, grout film, baseboards, and neglected corners.',
    heroImage: SITE_IMAGES.deepKitchen,
    heroImageAlt: 'Gleaming deep-cleaned bathroom vanity and brushed steel faucet in bright light',
    heroDescription:
      'Designed for homes that have not been professionally cleaned recently or need extra attention beyond routine upkeep. Deep cleaning dedicates extra time to trim, fixtures, backsplash grease, bathroom buildup, and detailed scrubbing.',
    defaultPropertyType: 'house',
    defaultCleaningType: 'deep',
    suitableFor: [
      'First-time appointments before transitioning to regular maintenance',
      'Kitchens and bathrooms with soap scum, limescale, or cooking residue',
      'Homes after hosting major events, busy work periods, or long winters',
    ],
    includedTasks: [
      'Everything included in standard cleaning, with extended detail time across every room',
      'Hand-wiping baseboards, door frames, light switches, and cabinet exteriors',
      'Detailed scrubbing of bathroom tile grout lines, shower glass, and faucet bases',
      'Thorough kitchen backsplash degreasing, range hood exterior cleaning, and countertop edge detailing',
      'Dusting reachable vents, blinds, ceiling fan blades, and behind movable light furniture',
    ],
    optionalExtras: [
      'Inside oven deep degreasing',
      'Inside refrigerator & crisper drawers',
      'Interior window glass and track detailing',
      'Finished basement deep clean',
    ],
    pricingGuidance:
      'Deep cleaning requires significantly more time and detail than standard visits, reflected in our transparent calculator multiplier. Final quotes are confirmed after reviewing home condition and priorities.',
    checklistSlug: 'deep-cleaning-checklist',
    relatedServiceSlugs: ['spring-cleaning', 'house-cleaning', 'move-in-cleaning'],
    faqs: [
      {
        question: 'How is deep cleaning different from standard cleaning?',
        answer:
          'Standard cleaning maintains already-tidy surfaces. Deep cleaning focuses on built-up dust and grime, including baseboards, door frames, heavy bathroom scale, cabinet fronts, and detailed kitchen degreasing.',
      },
      {
        question: 'Should I book a deep clean before starting biweekly visits?',
        answer:
          'If your home has not had a thorough clean in several months, starting with a deep clean establishes a baseline so future recurring visits stay faster and more consistent.',
      },
    ],
  },
  {
    slug: 'spring-cleaning',
    name: 'Spring Cleaning',
    category: 'Residential',
    shortSummary: 'Comprehensive seasonal refresh clearing Toronto winter salt, dust, and stale buildup from every living space.',
    heroImage: SITE_IMAGES.airbnbBedroom,
    heroImageAlt: 'Fresh sunlit bedroom prepared after a thorough seasonal spring cleaning',
    heroDescription:
      'Toronto winters track salt, grit, and dry indoor dust into every corner of a home. Our seasonal spring cleaning refreshes entryways, window sills, baseboards, kitchens, and bathrooms so your space feels bright for warmer months.',
    defaultPropertyType: 'house',
    defaultCleaningType: 'spring',
    suitableFor: [
      'Homeowners refreshing their property after Toronto winter weather',
      'Pre-summer preparation for bright windows, hallways, and living spaces',
      'Seasonal resets paired with optional interior window or balcony extras',
    ],
    includedTasks: [
      'Intensive dusting from high corners down to baseboards, trim, and radiators/vents',
      'Entryway and mudroom floor scrubbing to lift lingering winter salt residue',
      'Detailed kitchen cabinetry exterior wash, backsplash degreasing, and appliance polish',
      'Thorough bathroom descaling, glass polishing, and tile scrubbing',
      'Vacuuming upholstery crevices, under accessible beds/sofas, and thorough floor mopping',
    ],
    optionalExtras: [
      'Interior window panes & window tracks',
      'Balcony or patio door glass & floor sweep',
      'Inside oven and inside refrigerator',
      'Inside kitchen cabinets',
    ],
    pricingGuidance:
      'Spring cleaning is priced similarly to a full deep clean based on property dimensions and any seasonal extras you choose.',
    checklistSlug: 'spring-cleaning-checklist',
    relatedServiceSlugs: ['deep-cleaning', 'house-cleaning', 'condo-cleaning'],
    faqs: [
      {
        question: 'Can I book spring cleaning in autumn or winter too?',
        answer:
          'Yes. Although named for the traditional spring refresh, many GTA households book this comprehensive seasonal reset ahead of autumn or year-end gatherings.',
      },
      {
        question: 'Does spring cleaning include decluttering closets?',
        answer:
          'No. We focus strictly on cleaning rather than decluttering or home organisation. Clearing floors and counters beforehand helps the cleaning team cover more detail.',
      },
    ],
  },
  {
    slug: 'move-in-cleaning',
    name: 'Move-In Cleaning',
    category: 'Residential',
    shortSummary: 'Thorough empty-property sanitizing before unpacking furniture, kitchenware, and personal belongings.',
    heroImage: SITE_IMAGES.moveInRoom,
    heroImageAlt: 'Sunlit empty Toronto home room with gleaming oak floors ready for move-in',
    heroDescription:
      'Start fresh in your new Toronto house, condo, or apartment before boxes arrive. Move-in cleaning focuses on empty kitchens, bathrooms, closets, baseboards, and floors so every shelf and room is ready for unpacking.',
    defaultPropertyType: 'condo',
    defaultCleaningType: 'move-in',
    suitableFor: [
      'Homebuyers taking possession before moving trucks arrive',
      'Tenants wanting bathrooms, kitchens, and closets sanitised before unpacking',
      'Landlords preparing a vacant suite for incoming residents',
    ],
    includedTasks: [
      'Sanitizing kitchen counters, sinks, backsplashes, and cabinet fronts and interiors (when empty)',
      'Full bathroom disinfection of tubs, showers, glass doors, toilets, vanities, and mirrors',
      'Wiping empty closet shelving, hanging rods, window sills, baseboards, and door trim',
      'Thorough vacuuming and damp mopping across all rooms, hallways, and staircases',
      'Removing dust left behind from previous occupants or real estate showings',
    ],
    optionalExtras: [
      'Inside oven cleaning',
      'Inside refrigerator and freezer interior',
      'Interior window panes and sill tracks',
      'Finished basement cleaning',
    ],
    pricingGuidance:
      'Move-in pricing reflects the thorough detail required across empty rooms and storage interiors. Let us know if the home is fully vacant and whether power and water are connected.',
    checklistSlug: 'move-in-cleaning-checklist',
    relatedServiceSlugs: ['move-out-cleaning', 'deep-cleaning', 'post-construction-cleaning'],
    faqs: [
      {
        question: 'Should the property be completely empty for a move-in clean?',
        answer:
          'An empty property gives full access to floors, baseboards, and closet interiors. If a few boxes are already inside, simply note that when submitting your request.',
      },
      {
        question: 'Are electricity and running water required?',
        answer:
          'Yes. Please make sure water and power are active at the property for vacuuming, rinsing, and proper lighting.',
      },
    ],
  },
  {
    slug: 'move-out-cleaning',
    name: 'Move-Out Cleaning',
    category: 'Residential',
    shortSummary: 'End-of-lease and home-sale cleaning designed to leave kitchens, baths, and floors inspection-ready.',
    heroImage: SITE_IMAGES.moveInRoom,
    heroImageAlt: 'Empty freshly cleaned hardwood floor room ready for landlord walk-through',
    heroDescription:
      'Moving across the GTA is demanding enough without scrubbing appliances and baseboards on handover day. Our move-out cleaning prepares vacant condos, apartments, and houses for landlord inspections or closing-day walk-throughs.',
    defaultPropertyType: 'condo',
    defaultCleaningType: 'move-out',
    suitableFor: [
      'Toronto tenants preparing for final landlord or property-management inspections',
      'Home sellers getting ready for closing day or listing photography',
      'Property managers turning over units between long-term leases',
    ],
    includedTasks: [
      'Complete kitchen scrub covering counters, sink, stovetop, range hood exterior, and empty cupboards',
      'Deep bathroom clean targeting shower tile, glass doors, tubs, vanities, and toilets',
      'Wiping baseboards, doors, light switches, window sills, and empty closet shelves',
      'Detailed edge-to-edge vacuuming and damp mopping of all empty floors',
      'Spot-cleaning reachable wall scuffs where paint finish allows',
    ],
    optionalExtras: [
      'Inside oven degreasing (frequently checked on lease walk-throughs)',
      'Inside refrigerator and freezer shelves',
      'Interior windows and balcony door tracks',
      'Balcony sweep',
    ],
    pricingGuidance:
      'Because move-out cleans involve thorough end-of-tenancy detailing, pricing uses our move-out rate plus any appliance interiors required by your lease or closing checklist.',
    checklistSlug: 'move-out-cleaning-checklist',
    relatedServiceSlugs: ['move-in-cleaning', 'deep-cleaning', 'apartment-cleaning'],
    faqs: [
      {
        question: 'Should I add inside oven and inside fridge for a move-out clean?',
        answer:
          'Yes, most Toronto landlords and closing agreements inspect inside the oven and refrigerator. Selecting those extras in the calculator ensures enough time is scheduled.',
      },
      {
        question: 'Does move-out cleaning include garbage haul-away or furniture removal?',
        answer:
          'No. All furniture, personal items, and bulky rubbish should be removed before the appointment so the team can clean unobstructed.',
      },
    ],
  },
  {
    slug: 'airbnb-cleaning',
    name: 'Airbnb Cleaning',
    category: 'Residential',
    shortSummary: 'Reliable between-guest turnovers focused on crisp beds, spotless bathrooms, and welcoming presentation.',
    heroImage: SITE_IMAGES.airbnbBedroom,
    heroImageAlt: 'Freshly prepared Toronto Airbnb bedroom with crisp pressed white linens',
    heroDescription:
      'Guest impressions begin the moment they open the door. Our Airbnb turnover cleaning resets kitchens, bathrooms, bedrooms, and living areas consistently between stays so your listing stays welcoming and ready for check-in.',
    defaultPropertyType: 'condo',
    defaultCleaningType: 'airbnb',
    suitableFor: [
      'Toronto Airbnb hosts managing condo suites, basement apartments, or full homes',
      'Co-hosts seeking structured turnover routines with predictable checklists',
      'Hosts needing occasional deep resets alongside routine guest turnovers',
    ],
    includedTasks: [
      'Stripping used bedding and making beds neatly with host-supplied fresh linens',
      'Sanitizing bathroom fixtures, mirrors, glass showers, and staging fresh towels',
      'Wiping kitchen counters, sink, stovetop, microwave, coffee station, and checking dishware surfaces',
      'Vacuuming and mopping floors, dusting surfaces, and removing guest trash/recycling',
      'Visual check for left-behind guest items or noticeable damage to report back to you',
    ],
    optionalExtras: [
      'Inside refrigerator wipe-out between long stays',
      'Inside oven cleaning',
      'Interior window and patio glass touch-up',
      'Balcony sweep',
    ],
    pricingGuidance:
      'Indicative Airbnb turnover rates scale with bedroom and bathroom count. Share your typical check-out and check-in windows in your request so we can check suitable provider availability.',
    checklistSlug: 'airbnb-cleaning-checklist',
    relatedServiceSlugs: ['short-term-rental-cleaning', 'condo-cleaning', 'deep-cleaning'],
    faqs: [
      {
        question: 'Do you guarantee same-day emergency turnovers?',
        answer:
          'We do not advertise guaranteed same-day availability. Submit your upcoming turnover dates as early as possible so we can verify provider availability and confirm your booking.',
      },
      {
        question: 'Who provides clean linens and guest toiletries?',
        answer:
          'Hosts supply clean replacement bedding, towels, and any welcome amenities on-site so the cleaner can stage the suite to your preference.',
      },
    ],
  },
  {
    slug: 'short-term-rental-cleaning',
    name: 'Short-Term Rental Cleaning',
    category: 'Residential',
    shortSummary: 'Structured turnover and reset cleaning for furnished suites, corporate rentals, and seasonal stays.',
    heroImage: SITE_IMAGES.airbnbBedroom,
    heroImageAlt: 'Immaculate furnished short-term rental suite in Toronto',
    heroDescription:
      'Tailored for furnished executive rentals, Vrbo properties, and mid-term corporate stays across Toronto and the GTA. We combine crisp hospitality presentation with detailed bathroom and kitchen care between departures.',
    defaultPropertyType: 'condo',
    defaultCleaningType: 'short-term-rental',
    suitableFor: [
      'Furnished corporate and executive rental operators',
      'Vrbo and direct-booking vacation property owners',
      'Hosts requiring mid-stay refresh cleans for 30+ day bookings',
    ],
    includedTasks: [
      'Full kitchen reset including appliances exterior, sink, counters, and dining area',
      'Complete bathroom sanitization, mirror polish, and towel staging',
      'Bedroom turnover with fresh host-provided linens and tidy presentation',
      'Living-space dusting, vacuuming, and damp floor mopping',
      'Trash removal and straightforward post-stay condition check',
    ],
    optionalExtras: [
      'Inside refrigerator and pantry shelf wipe-down',
      'Inside oven cleaning',
      'Interior glass & balcony sweep',
      'Periodic deep cleaning between seasonal bookings',
    ],
    pricingGuidance:
      'Rates are estimated flat-rate per suite size and bathrooms. Multi-stay schedules can be discussed during confirmation.',
    checklistSlug: 'airbnb-cleaning-checklist',
    relatedServiceSlugs: ['airbnb-cleaning', 'condo-cleaning', 'move-out-cleaning'],
    faqs: [
      {
        question: 'Can we book mid-stay cleaning for longer corporate guests?',
        answer:
          'Yes. Biweekly or monthly maintenance cleans during extended corporate stays are easy to request through our booking form.',
      },
      {
        question: 'Do you coordinate multi-unit rental portfolios?',
        answer:
          'Share your unit count, GTA locations, and typical changeover schedule via our Contact or Booking page so we can review coverage and confirm availability.',
      },
    ],
  },
  {
    slug: 'post-construction-cleaning',
    name: 'Post-Construction Cleaning',
    category: 'Residential',
    shortSummary: 'Careful fine-dust removal and surface detailing after renovations, subject to job scope and suitability.',
    heroImage: SITE_IMAGES.moveInRoom,
    heroImageAlt: 'Freshly renovated bright interior room cleared of fine construction dust',
    heroDescription:
      'Home and condo renovations leave behind ultra-fine drywall dust in ledges, cabinets, vents, and flooring. Subject to project scope and provider suitability, our post-construction service helps transition a finished renovation into a livable space.',
    defaultPropertyType: 'house',
    defaultCleaningType: 'post-construction',
    suitableFor: [
      'Homeowners completing kitchen, bathroom, or condo interior renovations',
      'Newly painted or re-floored residential spaces after contractors have finished',
      'Small offices completing light interior fit-outs',
    ],
    includedTasks: [
      'Multi-pass dry and damp dusting of fine drywall residue from ledges, trim, and baseboards',
      'Detailed cleaning of newly installed countertops, sinks, fixtures, and cabinet interiors/exteriors',
      'Removing light dust from window sills, door frames, switches, and reachable vents',
      'Thorough vacuuming and careful mopping suited to finished flooring',
      'Bathroom fixture polishing and glass detailing',
    ],
    optionalExtras: [
      'Interior window panes and tracks',
      'Inside newly installed kitchen appliances',
      'Finished basement renovation cleanup',
    ],
    pricingGuidance:
      'Post-construction jobs vary widely depending on renovation dust levels and square footage. Calculator figures are indicative starting ranges, and we always review scope details before confirming suitability and final pricing.',
    checklistSlug: 'deep-cleaning-checklist',
    relatedServiceSlugs: ['deep-cleaning', 'move-in-cleaning', 'small-office-cleaning'],
    faqs: [
      {
        question: 'Can you clean while contractors are still sanding or painting?',
        answer:
          'For best results, all trades, sanding, and debris removal should be completely finished before scheduling post-construction cleaning.',
      },
      {
        question: 'Do you remove heavy construction rubble or paint overspray?',
        answer:
          'No. Heavy building debris haul-away, hazardous dust abatement, and specialist restoration fall outside our scope. Please describe the exact renovation scope in your request so we can confirm suitability.',
      },
    ],
  },
  {
    slug: 'small-office-cleaning',
    name: 'Small Office Cleaning',
    category: 'Commercial',
    shortSummary: 'Tidy, dependable workspace cleaning for small Toronto professional offices, studios, and clinics.',
    heroImage: SITE_IMAGES.officeSpecialist,
    heroImageAlt: 'Toronto cleaning specialist wiping a sunlit oak conference table in a downtown office',
    heroDescription:
      'A clean workspace supports focus and leaves a composed impression on clients. Our small office cleaning serves boutique professional suites, studios, and agencies across the GTA with flexible weekly, biweekly, or one-time care.',
    defaultPropertyType: 'small-office',
    defaultCleaningType: 'small-office',
    suitableFor: [
      'Small professional suites (law, accounting, consulting, creative agencies)',
      'Boutique studios and client-facing reception offices',
      'Teams seeking regular after-hours or scheduled weekly maintenance',
    ],
    includedTasks: [
      'Dusting and wiping clear desk surfaces, conference tables, reception counters, and shelving',
      'Breakroom and kitchenette cleaning: counters, sink, microwave, and exterior refrigerator',
      'Restroom sanitization including sinks, mirrors, toilets, and high-touch door handles',
      'Glass partition spot-cleaning and interior entry door glass wiping',
      'Vacuuming carpets/runners, mopping hard floors, and emptying office waste/recycling bins',
    ],
    optionalExtras: [
      'Inside breakroom refrigerator cleaning',
      'Interior office windows and sills',
      'Extra meeting room or storage-adjacent zone',
    ],
    pricingGuidance:
      'Small office pricing is guided by approximate square footage, washroom count, and visit frequency. Request an estimate and we will follow up to confirm exact layout and schedule preferences.',
    checklistSlug: 'office-cleaning-checklist',
    relatedServiceSlugs: ['commercial-cleaning', 'deep-cleaning', 'post-construction-cleaning'],
    faqs: [
      {
        question: 'Can small office cleanings be scheduled outside core business hours?',
        answer:
          'Early morning, evening, or weekend preferences can be noted in your booking request. We confirm exact scheduling once provider availability is verified.',
      },
      {
        question: 'Do cleaners move confidential papers on desks?',
        answer:
          'No. Cleaners work around paperwork and electronics on active desks without disturbing organized files.',
      },
    ],
  },
  {
    slug: 'commercial-cleaning',
    name: 'Commercial Cleaning',
    category: 'Commercial',
    shortSummary: 'Consistent front-of-house and backroom upkeep for retail shops, showrooms, and small local businesses.',
    heroImage: SITE_IMAGES.officeSpecialist,
    heroImageAlt: 'Cleaning specialist maintaining a bright downtown Toronto commercial space',
    heroDescription:
      'Designed specifically for small GTA commercial premises, including retail boutiques, showrooms, and neighbourhood service shops. We keep customer-facing floors, display surfaces, washrooms, and glass spotless (industrial sites excluded).',
    defaultPropertyType: 'small-office',
    defaultCleaningType: 'commercial',
    suitableFor: [
      'Independent retail stores and street-level Toronto boutiques',
      'Showrooms, galleries, and client-facing service storefronts',
      'Small commercial premises requiring reliable weekly or biweekly care',
    ],
    includedTasks: [
      'Sweeping, vacuuming, and damp mopping customer-facing sales floors and entryways',
      'Wiping checkout counters, display ledges, shelving, and fitting-room mirrors',
      'Cleaning interior storefront glass doors and reachable interior windows',
      'Sanitizing staff and customer washrooms and restocking owner-provided paper goods',
      'Tidying staff break areas and emptying trash and recycling receptacles',
    ],
    optionalExtras: [
      'Detailed interior storefront window cleaning',
      'Staff kitchen fridge and cabinet interiors',
      'Additional backroom or stockroom floor sweep/mop',
    ],
    pricingGuidance:
      'Small commercial quotes reflect square footage, foot-traffic floor care, washroom count, and frequency. Note that heavy industrial facilities and warehouses are not covered.',
    checklistSlug: 'office-cleaning-checklist',
    relatedServiceSlugs: ['small-office-cleaning', 'post-construction-cleaning', 'deep-cleaning'],
    faqs: [
      {
        question: 'Do you clean warehouses or industrial facilities?',
        answer:
          'No. Our commercial service is focused exclusively on small offices, retail stores, and similar light commercial premises.',
      },
      {
        question: 'How is payment handled for recurring commercial cleanings?',
        answer:
          'Final pricing and applicable payment arrangements are clearly communicated and agreed upon before your schedule is confirmed.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
