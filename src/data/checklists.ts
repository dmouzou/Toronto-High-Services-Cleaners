export interface ChecklistSection {
  area: string;
  tasks: string[];
}

export interface ChecklistItem {
  slug: string;
  title: string;
  relatedServiceSlug: string;
  summary: string;
  sections: ChecklistSection[];
  optionalExtras: string[];
  notes: string;
}

export const CHECKLISTS: ChecklistItem[] = [
  {
    slug: 'house-cleaning-checklist',
    title: 'House Cleaning Checklist',
    relatedServiceSlug: 'house-cleaning',
    summary: 'Room-by-room breakdown of typical standard tasks for detached, semi-detached, and townhouse properties across the GTA.',
    sections: [
      {
        area: 'Kitchen',
        tasks: [
          'Wipe and sanitize countertops, island surfaces, and kitchen table',
          'Scrub kitchen sink, faucet, and drain area until polished',
          'Wipe stovetop burners/glass surface and range hood exterior',
          'Clean microwave interior and exterior',
          'Wipe exterior surfaces of refrigerator, dishwasher, oven, and cabinets',
          'Empty kitchen waste and recycling bins; sweep/vacuum and damp mop floor',
        ],
      },
      {
        area: 'Bathrooms',
        tasks: [
          'Scrub bathtub, shower walls, glass shower door, and chrome fixtures',
          'Sanitize toilet bowl, seat, lid, tank, and exterior base',
          'Clean bathroom vanity countertop, sink basin, and faucet',
          'Polish mirrors to a streak-free finish',
          'Wipe reachable towel racks, switch plates, and exterior cabinets',
          'Vacuum and mop bathroom floors and empty wastebasket',
        ],
      },
      {
        area: 'Bedrooms & Living Areas',
        tasks: [
          'Dust accessible furniture, nightstands, consoles, lamps, and picture frames',
          'Wipe reachable window sills and interior ledges',
          'Straighten cushions, fold visible throw blankets, and tidy main surfaces',
          'Vacuum carpets, area rugs, hardwood floors, and carpeted or wood staircases',
          'Damp mop hard floors across main living spaces and hallways',
          'Empty bedroom and hallway bins',
        ],
      },
    ],
    optionalExtras: [
      'Inside oven degreasing and rack scrubbing',
      'Inside refrigerator shelves and drawers',
      'Interior window glass and reachable tracks',
      'Inside empty kitchen cabinets',
      'Finished basement or recreation room cleaning',
    ],
    notes:
      'Providers bring standard cleaning supplies and equipment. Personal decluttering, dishwashing stacks, and laundry folding are outside standard scope unless specifically arranged.',
  },
  {
    slug: 'condo-cleaning-checklist',
    title: 'Condo Cleaning Checklist',
    relatedServiceSlug: 'condo-cleaning',
    summary: 'Tailored task list for high-rise and mid-rise Toronto condominiums, including open-concept kitchens, glass showers, and engineered hardwood.',
    sections: [
      {
        area: 'Open-Concept Kitchen',
        tasks: [
          'Sanitize quartz/granite countertops, waterfall island, and backsplash',
          'Clean stainless-steel or undermount sink and faucet',
          'Wipe cooktop, hood exterior, microwave interior, and appliance fronts',
          'Spot-wipe high-gloss or matte cabinet fronts around handles',
          'Vacuum and damp mop kitchen flooring',
        ],
      },
      {
        area: 'Bathrooms & En-Suite',
        tasks: [
          'Clean glass shower enclosure, tile walls, tub, and showerhead fixtures',
          'Sanitize vanity counter, sink, mirror, and full toilet exterior/interior',
          'Wipe shelving, light switches, and empty bathroom bin',
          'Vacuum hair/dust and mop bathroom tile',
        ],
      },
      {
        area: 'Living Room, Den & Bedrooms',
        tasks: [
          'Dust TV console, coffee table, desk, shelving, and window sills',
          'Wipe entryway closet doors and foyer floor to lift hallway dust or winter salt',
          'Vacuum rugs and carefully mop engineered hardwood or laminate flooring',
          'Spot-clean interior patio door glass fingerprints',
        ],
      },
    ],
    optionalExtras: [
      'Balcony floor sweep and full patio door glass wash',
      'Inside oven and inside refrigerator',
      'Interior floor-to-ceiling reachable window glass',
      'Inside empty kitchen cupboards',
    ],
    notes:
      'Please let us know your condo concierge instructions or visitor parking arrangements during booking confirmation.',
  },
  {
    slug: 'apartment-cleaning-checklist',
    title: 'Apartment Cleaning Checklist',
    relatedServiceSlug: 'apartment-cleaning',
    summary: 'Straightforward checklist for studios, one-bedroom, and multi-bedroom Toronto rental apartments.',
    sections: [
      {
        area: 'Kitchen & Dining Nook',
        tasks: [
          'Clean countertops, backsplash, stovetop, sink, and tap',
          'Wipe microwave inside/out and exterior of fridge, stove, and cupboards',
          'Sweep/vacuum and mop kitchen floor; empty trash',
        ],
      },
      {
        area: 'Bathroom',
        tasks: [
          'Scrub tub/shower surround, sink, vanity, toilet, and mirror',
          'Wipe visible fixtures, door handles, and mop bathroom floor',
        ],
      },
      {
        area: 'Living Space & Bedrooms',
        tasks: [
          'Dust furniture, ledges, baseboards (spot wipe), and accessible surfaces',
          'Vacuum rugs and parquet/hardwood/vinyl floors, followed by damp mopping',
          'Empty waste bins across rooms',
        ],
      },
    ],
    optionalExtras: [
      'Inside oven cleaning',
      'Inside refrigerator shelves',
      'Interior window panes',
      'Inside empty cabinets',
    ],
    notes:
      'Clearing loose items off floors and counters before arrival allows the cleaner to cover more surface detail during your visit.',
  },
  {
    slug: 'deep-cleaning-checklist',
    title: 'Deep Cleaning Checklist',
    relatedServiceSlug: 'deep-cleaning',
    summary: 'Comprehensive checklist showing everything added during a deep clean beyond routine standard upkeep.',
    sections: [
      {
        area: 'Detail Work Across All Rooms',
        tasks: [
          'Hand-wipe baseboards, door frames, door panels, and light switch plates',
          'Dust ceiling corners, reachable light fixtures, vents, and window blinds',
          'Vacuum along floor edges, corners, and beneath movable lightweight furniture',
          'Remove cobwebs and settled dust from high shelving and trim',
        ],
      },
      {
        area: 'Kitchen Deep Clean',
        tasks: [
          'Degrease backsplash tiles, range hood exterior, and stovetop grates/knobs',
          'Wash exterior of all upper and lower kitchen cabinets thoroughly',
          'Detail around faucet bases, sink rims, and countertop corners',
          'Clean microwave interior, appliance fronts, and mop floor edges carefully',
        ],
      },
      {
        area: 'Bathroom Deep Clean',
        tasks: [
          'Intensive scrubbing of shower tile, grout lines, tub ledges, and glass soap film',
          'Descale faucet fixtures and polish mirrors and chrome hardware',
          'Hand-wipe bathroom baseboards, vanity fronts, and behind toilet base',
          'Thorough floor scrub and sanitization',
        ],
      },
    ],
    optionalExtras: [
      'Inside oven deep degreasing',
      'Inside refrigerator and freezer',
      'Interior window panes & window tracks',
      'Inside empty kitchen cabinets',
      'Finished basement deep cleaning',
    ],
    notes:
      'Deep cleaning is ideal as a first visit or seasonal reset. Heavy biohazard, mould remediation, or specialist restoration is excluded.',
  },
  {
    slug: 'spring-cleaning-checklist',
    title: 'Spring Cleaning Checklist',
    relatedServiceSlug: 'spring-cleaning',
    summary: 'Seasonal refresh checklist focused on removing Toronto winter salt, dust buildup, and dull surfaces throughout your home.',
    sections: [
      {
        area: 'Entryways, Halls & Trim',
        tasks: [
          'Scrub foyer and mudroom floors to remove winter road-salt residue',
          'Hand-wipe baseboards, interior doors, handrails, and trim',
          'Dust vents, radiators, blinds, and reachable upper shelving',
        ],
      },
      {
        area: 'Kitchen & Bathrooms',
        tasks: [
          'Full exterior wash of kitchen cabinetry, backsplash degreasing, and sink descaling',
          'Detailed bathroom tile, tub, shower glass, vanity, and toilet scrubbing',
          'Wipe small countertop appliances and polish mirrors and faucets',
        ],
      },
      {
        area: 'Bedrooms & Living Spaces',
        tasks: [
          'Vacuum upholstery crevices and under accessible furniture',
          'Dust lamps, window sills, baseboards, and decorative shelving',
          'Thorough vacuuming and damp floor mopping across all levels',
        ],
      },
    ],
    optionalExtras: [
      'Interior windows and tracks (highly recommended for spring)',
      'Balcony or patio sweep and sliding door glass wash',
      'Inside oven and inside refrigerator',
      'Finished basement refresh',
    ],
    notes:
      'Spring cleaning covers intensive surface cleaning rather than closet sorting or home organisation.',
  },
  {
    slug: 'move-in-cleaning-checklist',
    title: 'Move-In Cleaning Checklist',
    relatedServiceSlug: 'move-in-cleaning',
    summary: 'Vacant-property sanitization checklist before furniture and moving boxes arrive at your new Toronto home.',
    sections: [
      {
        area: 'Kitchen Preparation',
        tasks: [
          'Sanitize countertops, sink, backsplash, stovetop, and range hood exterior',
          'Wipe empty interior cabinet shelves, drawers, and cabinet fronts',
          'Clean exterior of appliances and microwave interior',
          'Vacuum and mop entire empty kitchen floor including edges',
        ],
      },
      {
        area: 'Bathrooms & Laundry Area',
        tasks: [
          'Disinfect tubs, showers, glass doors, toilets, vanities, and empty medicine cabinets',
          'Polish mirrors, faucets, towel bars, and wipe laundry machine exteriors',
          'Scrub and sanitize bathroom flooring',
        ],
      },
      {
        area: 'Empty Rooms, Closets & Floors',
        tasks: [
          'Wipe empty closet shelves, rods, window sills, baseboards, and door frames',
          'Dust reachable ceiling fans, light fixtures, and air vents',
          'Edge-to-edge vacuuming and damp mopping across all rooms and stairs',
        ],
      },
    ],
    optionalExtras: [
      'Inside oven cleaning',
      'Inside refrigerator and freezer',
      'Interior window glass and tracks',
      'Finished basement cleaning',
    ],
    notes:
      'Please confirm the home is vacant with running water and electricity active prior to your appointment.',
  },
  {
    slug: 'move-out-cleaning-checklist',
    title: 'Move-Out Cleaning Checklist',
    relatedServiceSlug: 'move-out-cleaning',
    summary: 'End-of-tenancy and home-sale checklist aligned with what Toronto landlords and buyers inspect on walk-through day.',
    sections: [
      {
        area: 'Kitchen Handover',
        tasks: [
          'Degrease stovetop, range hood exterior, backsplash, and sink basin',
          'Wipe inside and outside of empty kitchen cupboards and drawers',
          'Sanitize countertops and exterior of all kitchen appliances',
          'Sweep, vacuum, and mop kitchen floor thoroughly',
        ],
      },
      {
        area: 'Bathrooms Handover',
        tasks: [
          'Scrub shower walls, glass doors, bathtub, drain area, and faucet bases',
          'Sanitize toilet completely, vanity counter, empty drawers, and mirrors',
          'Wipe baseboards, exhaust cover exterior, and mop bathroom floors',
        ],
      },
      {
        area: 'Living Areas, Bedrooms & Closets',
        tasks: [
          'Wipe all baseboards, door frames, light switches, and window sills',
          'Clean empty closet shelving and rods',
          'Spot-check reachable wall marks where safe for paint finish',
          'Detailed vacuuming and mopping of all rooms, closets, and stairs',
        ],
      },
    ],
    optionalExtras: [
      'Inside oven deep degreasing (strongly recommended for leases)',
      'Inside refrigerator and freezer interior (strongly recommended)',
      'Interior windows and balcony door tracks',
      'Balcony sweep',
    ],
    notes:
      'Furniture, boxes, and bulky trash should be cleared out before arrival. Appliance interiors are selectable extras so you only pay for what you need.',
  },
  {
    slug: 'airbnb-cleaning-checklist',
    title: 'Airbnb Cleaning Checklist',
    relatedServiceSlug: 'airbnb-cleaning',
    summary: 'Structured between-guest turnover checklist keeping short-term rentals spotless, staged, and check-in ready.',
    sections: [
      {
        area: 'Bedrooms & Linen Reset',
        tasks: [
          'Strip used linens and place them in the host-designated hamper or laundry area',
          'Make beds smoothly with host-provided fresh sheets, duvet cover, and pillows',
          'Dust nightstands, headboards, lamps, and check under beds for guest items',
          'Vacuum and mop bedroom floors',
        ],
      },
      {
        area: 'Bathroom Presentation',
        tasks: [
          'Sanitize shower/tub, glass door, sink, vanity, toilet, and mirrors',
          'Wipe hair and dust completely from tiles, corners, and ledges',
          'Arrange host-supplied fresh towels and refill host-stocked toiletries',
          'Empty bathroom bin and replace liner',
        ],
      },
      {
        area: 'Kitchen, Living Area & Check',
        tasks: [
          'Wipe counters, sink, stovetop, microwave, coffee maker area, and dining table',
          'Verify fridge interior has no forgotten guest food (light check) and wipe fronts',
          'Straighten sofa pillows, wipe TV remote/coffee table, and vacuum/mop floors',
          'Empty trash/recycling and flag any visible damage or left-behind items to host',
        ],
      },
    ],
    optionalExtras: [
      'Full inside refrigerator scrub',
      'Inside oven cleaning',
      'Interior patio glass and balcony sweep',
      'Periodic deep clean between seasonal bookings',
    ],
    notes:
      'Hosts supply replacement linens, towels, and guest consumables on site. Submit turnover dates in advance so availability can be confirmed.',
  },
  {
    slug: 'office-cleaning-checklist',
    title: 'Office Cleaning Checklist',
    relatedServiceSlug: 'small-office-cleaning',
    summary: 'Clean, discreet checklist for small professional offices, studios, and neighbourhood retail premises across the GTA.',
    sections: [
      {
        area: 'Workstations, Reception & Meeting Rooms',
        tasks: [
          'Dust and wipe clear desk surfaces, conference tables, and reception counters (without moving client paperwork)',
          'Wipe high-touch light switches, door handles, and shared counter surfaces',
          'Spot-clean interior glass partitions and entry door glass',
          'Empty office wastebaskets and recycling bins and replace liners',
        ],
      },
      {
        area: 'Kitchenette / Breakroom',
        tasks: [
          'Sanitize breakroom counters, sink, coffee station surface, and table',
          'Clean microwave interior and wipe exterior of refrigerator and cabinets',
          'Sweep and damp mop breakroom flooring',
        ],
      },
      {
        area: 'Washrooms & Floors',
        tasks: [
          'Disinfect washroom sinks, mirrors, toilets, partitions, and door hardware',
          'Restock client-supplied paper towels, soap, and tissue where provided',
          'Vacuum carpets, rugs, and entry mats; damp mop hard flooring throughout',
        ],
      },
    ],
    optionalExtras: [
      'Inside breakroom refrigerator clean-out',
      'Interior office window panes and sills',
      'Additional conference room or back-office zone',
    ],
    notes:
      'Designed specifically for small offices and light commercial/retail spaces. Industrial facilities and medical biohazard cleaning are excluded.',
  },
];

export function getChecklistBySlug(slug: string): ChecklistItem | undefined {
  return CHECKLISTS.find((c) => c.slug === slug);
}
