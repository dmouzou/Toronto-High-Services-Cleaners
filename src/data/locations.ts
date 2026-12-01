export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationItem {
  slug: string;
  name: string;
  region: 'City of Toronto' | 'Peel Region' | 'York Region';
  tagline: string;
  intro: string;
  propertyTypes: string[];
  localNeeds: string;
  neighbourhoods: string[];
  areaNotes: string;
  pricingGuidance: string;
  recommendedServiceSlugs: string[];
  relatedLocationSlugs: string[];
  faqs: LocationFaq[];
}

export const LOCATIONS: LocationItem[] = [
  {
    slug: 'toronto',
    name: 'Toronto',
    region: 'City of Toronto',
    tagline: 'City-wide residential and small commercial cleaning across every Toronto district.',
    intro:
      'From century brick semis in the West End to sleek waterfront condominiums and busy street-level offices, Toronto homes require adaptable cleaning routines. Toronto High Service Cleaners coordinates residential and small commercial cleaning requests across the city with transparent CAD estimates and manual booking confirmation.',
    propertyTypes: [
      'Victorian & Edwardian detached and semi-detached houses',
      'High-rise and boutique low-rise condominiums',
      'Purpose-built rental apartments and basement suites',
      'Boutique offices and neighbourhood retail spaces',
    ],
    localNeeds:
      'Toronto residents juggle dense urban dust, four-season salt and slush near entryways, and tight condo moving windows. Whether you need a recurring biweekly visit or a detailed move-out clean before key handover, our workflow confirms scope and timing clearly upfront.',
    neighbourhoods: ['The Annex', 'Leslieville', 'High Park', 'Roncesvalles', 'Liberty Village', 'Riverdale', 'Trinity Bellwoods', 'The Beaches'],
    areaNotes:
      'Because street parking permits, loading docks, and concierge desks vary block by block across Toronto, we confirm access and parking details directly with you before finalising every appointment.',
    pricingGuidance:
      'Toronto estimates start from our standard GTA flat-rate baseline in CAD, adjusted for bedrooms, bathrooms, square footage, and cleaning depth.',
    recommendedServiceSlugs: ['house-cleaning', 'condo-cleaning', 'deep-cleaning', 'move-out-cleaning', 'small-office-cleaning'],
    relatedLocationSlugs: ['downtown-toronto', 'midtown-toronto', 'north-york', 'etobicoke'],
    faqs: [
      {
        question: 'Which parts of Toronto do you cover?',
        answer:
          'We accept cleaning requests across Downtown, Midtown, East York, York, North York, Scarborough, and Etobicoke, confirming provider availability for your specific postal area before booking.',
      },
      {
        question: 'Do cleaners bring supplies when travelling across Toronto?',
        answer:
          'Yes. Providers bring their own cleaning supplies and equipment suited to residential and small commercial spaces.',
      },
      {
        question: 'Is street parking required for Toronto house cleanings?',
        answer:
          'If your street uses permit parking or limited driveway access, let us know during our confirmation call so arrival is planned smoothly.',
      },
    ],
  },
  {
    slug: 'downtown-toronto',
    name: 'Downtown Toronto',
    region: 'City of Toronto',
    tagline: 'Tailored condo, apartment, Airbnb, and boutique office cleaning in the urban core.',
    intro:
      'Life in Downtown Toronto moves fast, and high-rise suites collect fine city dust on floor-to-ceiling glass, stainless kitchens, and engineered wood floors faster than most residents expect. We serve downtown condo owners, renters, Airbnb hosts, and small office suites from Harbourfront to Bloor.',
    propertyTypes: [
      'High-rise condominiums & loft conversions',
      'Studio, 1-bedroom, and 1+den urban apartments',
      'Short-term rental and executive suites',
      'King West, Financial District, and Queen West small offices',
    ],
    localNeeds:
      'Downtown clients frequently look for crisp condo upkeep, rapid-turnaround move-in/move-out cleans aligned with elevator booking slots, and dependable small-office maintenance.',
    neighbourhoods: ['CityPlace', 'King West', 'Harbourfront', 'St. Lawrence Market', 'Distillery District', 'Yorkville', 'Entertainment District', 'Cabbagetown'],
    areaNotes:
      'Many Downtown Toronto towers require concierge sign-in, key-fob release forms, or reserved visitor parking. Share your building procedures when we follow up so there are no delays on arrival.',
    pricingGuidance:
      'Compact 1-bedroom and studio condos sit at our most accessible flat-rate tiers, with optional extras like interior oven, fridge, and balcony door glass.',
    recommendedServiceSlugs: ['condo-cleaning', 'apartment-cleaning', 'airbnb-cleaning', 'move-out-cleaning', 'small-office-cleaning'],
    relatedLocationSlugs: ['toronto', 'midtown-toronto', 'east-york', 'etobicoke'],
    faqs: [
      {
        question: 'Can you work around condo elevator booking times for move-out cleans?',
        answer:
          'Yes. Mention your building’s move-out timeline in your request and we will verify provider timing before confirming your slot.',
      },
      {
        question: 'Do you clean King West and Financial District boutique offices?',
        answer:
          'Yes, we coordinate small office and retail studio cleaning across Downtown Toronto, subject to space size and schedule availability.',
      },
    ],
  },
  {
    slug: 'north-york',
    name: 'North York',
    region: 'City of Toronto',
    tagline: 'House, townhouse, and Yonge-corridor condo cleaning throughout North York.',
    intro:
      'North York blends expansive family residences around Willowdale, Don Mills, and Bayview Village with dense modern condo towers along Yonge Street and Sheppard. Our cleaning services adapt effortlessly to both multi-level family homes and sleek high-rise units.',
    propertyTypes: [
      'Detached two-storey and bungalow family homes',
      'Yonge & Sheppard and Yonge & Finch condominiums',
      'Modern stacked and freehold townhomes',
      'Professional suites and neighbourhood retail along Yonge & Bayview',
    ],
    localNeeds:
      'Multi-bathroom family houses in North York often benefit from recurring biweekly maintenance or seasonal spring deep cleans, while Yonge-corridor condos rely on regular standard upkeep and move-in/move-out detailing.',
    neighbourhoods: ['Willowdale', 'Bayview Village', 'Don Mills', 'York Mills', 'Lawrence Park North', 'Bathurst Manor', 'Downsview', 'Newtonbrook'],
    areaNotes:
      'With easy arterial access via Highway 401, Yonge Street, and Sheppard Avenue, North York appointments benefit from straightforward driveway or visitor parking in most residential pockets.',
    pricingGuidance:
      'Use our CAD pricing calculator to choose House or Condo, adjust bedroom and bathroom counts, and add finished basement cleaning if needed.',
    recommendedServiceSlugs: ['house-cleaning', 'condo-cleaning', 'deep-cleaning', 'spring-cleaning', 'move-in-cleaning'],
    relatedLocationSlugs: ['toronto', 'midtown-toronto', 'vaughan', 'markham'],
    faqs: [
      {
        question: 'Do you clean larger 4- and 5-bedroom homes in North York?',
        answer:
          'Yes. Select your bedroom, bathroom, and square-footage range in the calculator, and we will verify scope and confirm a final flat quote before scheduling.',
      },
      {
        question: 'Can finished basements be included in North York house cleans?',
        answer:
          'Yes. Simply select the Finished Basement / Extra Area option in our calculator or booking form.',
      },
    ],
  },
  {
    slug: 'scarborough',
    name: 'Scarborough',
    region: 'City of Toronto',
    tagline: 'Dependable home, condo, and move-out cleaning across Scarborough neighbourhoods.',
    intro:
      'Spanning lakeside bluffs, spacious suburban bungalows, Town Centre condominiums, and busy family neighbourhoods, Scarborough households count on thorough, straightforward home care. We handle everything from recurring house maintenance to detailed move-out and post-renovation cleanups.',
    propertyTypes: [
      'Detached bungalows, side-splits, and two-storey family houses',
      'Scarborough Town Centre high-rise condos & rental apartments',
      'Townhouse complexes and secondary basement suites',
      'Small offices and local retail shops',
    ],
    localNeeds:
      'Family homes in Scarborough often feature finished lower levels, multiple bathrooms, and seasonal entryway buildup. Tenants and landlords near major transit hubs also frequently request inspection-ready move-out cleaning.',
    neighbourhoods: ['Scarborough Bluffs', 'Agincourt', 'Guildwood', 'Birch Cliff', 'Malvern', 'Woburn', 'West Hill', 'Scarborough Town Centre'],
    areaNotes:
      'We review provider availability across East and West Scarborough for every submitted request so arrival windows stay realistic and dependable.',
    pricingGuidance:
      'Transparent flat-rate estimates cover main living areas, kitchens, and bathrooms, with clear add-ons for appliances, interior windows, and basements.',
    recommendedServiceSlugs: ['house-cleaning', 'deep-cleaning', 'move-out-cleaning', 'apartment-cleaning', 'spring-cleaning'],
    relatedLocationSlugs: ['east-york', 'toronto', 'markham', 'north-york'],
    faqs: [
      {
        question: 'Do you cover both Guildwood/Bluffs and northern areas like Agincourt?',
        answer:
          'Yes, we welcome requests throughout Scarborough and confirm exact provider availability during our follow-up call.',
      },
      {
        question: 'Are supplies included for Scarborough appointments?',
        answer:
          'Yes, cleaning providers arrive with their own standard cleaning supplies and equipment.',
      },
    ],
  },
  {
    slug: 'etobicoke',
    name: 'Etobicoke',
    region: 'City of Toronto',
    tagline: 'Residential house, lakeside condo, and office cleaning across Etobicoke.',
    intro:
      'From Humber Bay Shores lakefront condos to tree-lined streets in The Kingsway, Mimico, and Islington, Etobicoke offers a distinctive mix of waterfront living and spacious suburban homes. We tailor cleaning visits to each property’s layout and finishes.',
    propertyTypes: [
      'Humber Bay Shores & Mimico waterfront condos',
      'Classic brick homes in The Kingsway, Sunnylea, and Royal York',
      'Suburban family houses in Rexdale, Richview, and Eringate',
      'Boutique offices along Bloor West and The Queensway',
    ],
    localNeeds:
      'Lakeside condo residents love keeping floor-to-ceiling windows and bright balconies crisp, while larger Etobicoke family homes rely on dependable recurring house cleaning and seasonal spring resets.',
    neighbourhoods: ['Humber Bay Shores', 'The Kingsway', 'Mimico', 'Islington–City Centre West', 'New Toronto', 'Long Branch', 'Alderwood', 'Markland Wood'],
    areaNotes:
      'Whether coordinating concierge check-in along Lake Shore Boulevard West or residential driveway access in central Etobicoke, we verify building details ahead of your confirmed appointment.',
    pricingGuidance:
      'Select your Etobicoke property type and size in our online calculator for an immediate CAD indicative range.',
    recommendedServiceSlugs: ['house-cleaning', 'condo-cleaning', 'spring-cleaning', 'move-in-cleaning', 'small-office-cleaning'],
    relatedLocationSlugs: ['toronto', 'mississauga', 'york', 'downtown-toronto'],
    faqs: [
      {
        question: 'Do you service Humber Bay Shores condo towers?',
        answer:
          'Yes. Condo cleaning, deep cleaning, and move-in/move-out cleaning are among our most requested services in Humber Bay and Mimico.',
      },
      {
        question: 'Can I book recurring biweekly house cleaning in The Kingsway?',
        answer:
          'Yes. Choose Biweekly in our calculator to preview recurring savings and submit your preferred day and time window.',
      },
    ],
  },
  {
    slug: 'east-york',
    name: 'East York',
    region: 'City of Toronto',
    tagline: 'Thoughtful cleaning for East York bungalows, semis, and Leaside family homes.',
    intro:
      'Known for charming post-war bungalows, renovated two-storey family homes in Leaside, and welcoming Danforth-adjacent streets, East York homes deserve careful attention to hardwood floors, trim, and busy family kitchens.',
    propertyTypes: [
      'Detached and semi-detached brick homes & renovated bungalows',
      'Leaside and Bennington Heights multi-level residences',
      'Mid-rise apartments along O’Connor, Broadview, and Thorncliffe',
      'Small local offices and Danforth retail spaces',
    ],
    localNeeds:
      'Many East York homes have undergone kitchen or second-storey renovations, creating demand for careful post-construction dust removal alongside regular weekly or biweekly house cleaning.',
    neighbourhoods: ['Leaside', 'Danforth Village', 'Woodbine Heights', 'Broadview North', 'Pape Village', 'Crescent Town', 'Parkview Hills'],
    areaNotes:
      'Narrow residential laneways and street-permit parking are common in parts of East York; sharing quick parking tips during confirmation helps appointments start right on time.',
    pricingGuidance:
      'Indicative CAD ranges reflect bedrooms, bathrooms, and whether you need routine upkeep, deep cleaning, or post-renovation detailing.',
    recommendedServiceSlugs: ['house-cleaning', 'deep-cleaning', 'post-construction-cleaning', 'spring-cleaning', 'apartment-cleaning'],
    relatedLocationSlugs: ['toronto', 'midtown-toronto', 'scarborough', 'downtown-toronto'],
    faqs: [
      {
        question: 'Do you offer post-renovation cleaning for renovated East York homes?',
        answer:
          'Yes, subject to project scope and suitability. Describe the rooms renovated in your booking request so we can review and quote accurately.',
      },
      {
        question: 'Is Leaside included in East York coverage?',
        answer:
          'Yes. We cover Leaside, Pape Village, Woodbine Heights, and all surrounding East York pockets.',
      },
    ],
  },
  {
    slug: 'midtown-toronto',
    name: 'Midtown Toronto',
    region: 'City of Toronto',
    tagline: 'Polished home and condo cleaning around Yonge & Eglinton, Davisville, and Forest Hill.',
    intro:
      'Midtown Toronto brings together vibrant Yonge & Eglinton condo towers, classic Davisville rental buildings, and spacious residences across Forest Hill, Deer Park, and Rosedale-adjacent streets. We provide composed, detail-driven cleaning calibrated for busy Midtown schedules.',
    propertyTypes: [
      'Yonge & Eglinton and St. Clair West condominiums',
      'Character apartments in Davisville and Deer Park',
      'Executive houses in Forest Hill, Chaplin Estates, and Lawrence Park',
      'Boutique Midtown professional offices and studios',
    ],
    localNeeds:
      'Midtown households often juggle hybrid work schedules, school routines, and high-traffic kitchens. Clear communication, punctual arrival windows, and thorough bathroom and floor care keep Midtown homes calm and welcoming.',
    neighbourhoods: ['Yonge & Eglinton', 'Davisville Village', 'Forest Hill', 'Deer Park', 'Mount Pleasant', 'Lawrence Park', 'Summerhill', 'Chaplin Estates'],
    areaNotes:
      'Midtown transit construction and busy Yonge/Eglinton intersections make clear access instructions especially helpful; we confirm buzzer, concierge, or driveway instructions prior to arrival.',
    pricingGuidance:
      'Calculate an indicative CAD range in seconds based on your condo or house specifications, then submit a no-obligation request.',
    recommendedServiceSlugs: ['condo-cleaning', 'house-cleaning', 'deep-cleaning', 'apartment-cleaning', 'small-office-cleaning'],
    relatedLocationSlugs: ['toronto', 'downtown-toronto', 'north-york', 'east-york'],
    faqs: [
      {
        question: 'Do you serve apartments around Davisville and Mount Pleasant?',
        answer:
          'Yes, we coordinate both routine apartment maintenance and end-of-lease move-out cleans throughout Midtown.',
      },
      {
        question: 'Can I request extra attention for kitchen stone countertops or glass showers?',
        answer:
          'Yes. Add any surface notes in the Additional Instructions box so your confirmed scope reflects your priorities.',
      },
    ],
  },
  {
    slug: 'york',
    name: 'York',
    region: 'City of Toronto',
    tagline: 'Reliable residential cleaning across West-Central Toronto’s York neighbourhoods.',
    intro:
      'Serving established residential pockets from Baby Point and Humewood-Cedarvale to Mount Dennis and Weston, our York cleaning service supports homeowners, tenants, and landlords with dependable standard, deep, and turnover cleaning.',
    propertyTypes: [
      'Classic detached and semi-detached brick homes',
      'Duplexes, triplexes, and secondary rental apartments',
      'Mid-rise apartment buildings along Eglinton West and St. Clair West',
      'Neighbourhood shops and small commercial offices',
    ],
    localNeeds:
      'Older character homes in York often feature rich wood trim, radiators, and multi-level staircases that benefit from thoughtful dusting and periodic deep cleans, while rental units frequently book move-in and move-out services.',
    neighbourhoods: ['Baby Point', 'Humewood–Cedarvale', 'Oakwood–Vaughan', 'Corso Italia–Davenport', 'Mount Dennis', 'Weston', 'Lambton', 'Rockcliffe–Smythe'],
    areaNotes:
      'We confirm exact provider coverage and preferred weekday or weekend windows manually before finalising every York appointment.',
    pricingGuidance:
      'Flat-rate indicative CAD quotes keep pricing clear before you commit, with no surprise hourly meter.',
    recommendedServiceSlugs: ['house-cleaning', 'apartment-cleaning', 'deep-cleaning', 'move-out-cleaning', 'spring-cleaning'],
    relatedLocationSlugs: ['toronto', 'etobicoke', 'midtown-toronto', 'north-york'],
    faqs: [
      {
        question: 'Do you clean multi-unit duplexes or basement apartments in York?',
        answer:
          'Yes. Simply choose Apartment in the calculator for a standalone suite or House if requesting the entire property.',
      },
      {
        question: 'How far in advance should I submit a request?',
        answer:
          'Submitting 3 to 7 days in advance gives the best selection of preferred dates and time windows.',
      },
    ],
  },
  {
    slug: 'mississauga',
    name: 'Mississauga',
    region: 'Peel Region',
    tagline: 'Home, Square One condo, and small business cleaning throughout Mississauga.',
    intro:
      'From Port Credit lakeside homes and Erin Mills family houses to modern Square One condo towers and local business suites, Mississauga residents value clear pricing and reliable follow-through. We coordinate residential and small commercial requests across Mississauga with upfront CAD estimates.',
    propertyTypes: [
      'Spacious detached and semi-detached family homes',
      'City Centre / Square One high-rise condominiums',
      'Port Credit & Clarkson townhomes and waterfront properties',
      'Small professional offices and local retail stores',
    ],
    localNeeds:
      'Larger suburban floorplans in Mississauga often include 3+ bathrooms, main-floor powder rooms, and finished basements. Our centralized calculator makes estimating multi-level homes straightforward.',
    neighbourhoods: ['Port Credit', 'Square One / City Centre', 'Erin Mills', 'Streetsville', 'Clarkson', 'Lorne Park', 'Meadowvale', 'Cooksville'],
    areaNotes:
      'Coverage across Mississauga is confirmed per request based on provider availability in Peel Region, with clear communication on timing before booking.',
    pricingGuidance:
      'Indicative estimates reflect Mississauga home sizes accurately, including optional extras like finished basements, interior windows, and inside-oven detailing.',
    recommendedServiceSlugs: ['house-cleaning', 'condo-cleaning', 'deep-cleaning', 'move-in-cleaning', 'small-office-cleaning'],
    relatedLocationSlugs: ['etobicoke', 'brampton', 'toronto', 'vaughan'],
    faqs: [
      {
        question: 'Are Square One condos and Port Credit houses both covered?',
        answer:
          'Yes. We accept requests across Mississauga neighbourhoods and verify provider availability for your date before confirming.',
      },
      {
        question: 'Can I schedule recurring weekly or biweekly cleaning in Mississauga?',
        answer:
          'Yes. Weekly, biweekly, and monthly frequencies are available on eligible residential and small-office plans.',
      },
    ],
  },
  {
    slug: 'brampton',
    name: 'Brampton',
    region: 'Peel Region',
    tagline: 'Thorough family home, townhouse, and move-out cleaning in Brampton.',
    intro:
      'Brampton’s growing family neighbourhoods feature multi-bedroom detached homes, modern townhomes, and active rental suites that benefit from structured, detail-oriented cleaning. Whether you need a biweekly family reset or a complete move-out clean, we make estimating and requesting effortless.',
    propertyTypes: [
      'Multi-bedroom detached family homes and executive residences',
      'Modern freehold and condo townhomes',
      'Registered basement apartments and rental units',
      'Small offices and retail storefronts',
    ],
    localNeeds:
      'High-activity family kitchens, multiple full bathrooms, and seasonal salt buildup make deep cleaning, spring resets, and recurring house maintenance top priorities for Brampton households.',
    neighbourhoods: ['Bramalea', 'Heart Lake', 'Mount Pleasant', 'Downtown Brampton', 'Credit Valley', 'Springdale', 'Peel Village', 'Fletcher’s Creek'],
    areaNotes:
      'We verify Peel Region provider availability manually for every Brampton booking request before communicating final pricing and confirming your appointment.',
    pricingGuidance:
      'Enter your exact bedroom count, bathrooms, and approximate square footage in our calculator for a realistic CAD estimate range.',
    recommendedServiceSlugs: ['house-cleaning', 'deep-cleaning', 'spring-cleaning', 'move-out-cleaning', 'move-in-cleaning'],
    relatedLocationSlugs: ['mississauga', 'vaughan', 'etobicoke', 'toronto'],
    faqs: [
      {
        question: 'Can you clean a large 4-bedroom Brampton home with a finished basement?',
        answer:
          'Yes. Include the Finished Basement extra in the calculator and note any special priorities so we confirm an accurate flat rate.',
      },
      {
        question: 'Do I have to pay online when submitting a Brampton request?',
        answer:
          'No. No online payment is collected on our website; final price and payment arrangements are shared before you accept your booking.',
      },
    ],
  },
  {
    slug: 'vaughan',
    name: 'Vaughan',
    region: 'York Region',
    tagline: 'Detail-focused house, VMC condo, and small commercial cleaning in Vaughan.',
    intro:
      'Combining expansive suburban residences in Woodbridge, Thornhill, and Maple with fast-growing Vaughan Metropolitan Centre condominiums and business parks, Vaughan properties demand clean finishes on stone countertops, hardwood, and large tiled kitchens.',
    propertyTypes: [
      'Executive detached homes in Woodbridge, Kleinburg, and Thornhill',
      'Vaughan Metropolitan Centre (VMC) high-rise condos',
      'Modern townhomes in Maple and Patterson',
      'Small professional suites and boutique commercial premises',
    ],
    localNeeds:
      'Vaughan homeowners frequently book comprehensive deep cleanings, seasonal spring refreshes, move-in cleans for newly built or purchased homes, and regular recurring upkeep.',
    neighbourhoods: ['Woodbridge', 'Thornhill', 'Maple', 'Vaughan Metropolitan Centre', 'Kleinburg', 'Concord', 'Patterson', 'Vellore Village'],
    areaNotes:
      'York Region provider availability is checked manually for each Vaughan request, ensuring confirmed appointments match your space size and schedule window.',
    pricingGuidance:
      'Larger Vaughan residences over 3,000 sq ft can use our top square-footage tier or enter custom square footage for an indicative estimate prior to final quote confirmation.',
    recommendedServiceSlugs: ['house-cleaning', 'deep-cleaning', 'move-in-cleaning', 'condo-cleaning', 'commercial-cleaning'],
    relatedLocationSlugs: ['north-york', 'richmond-hill', 'markham', 'brampton'],
    faqs: [
      {
        question: 'Do you offer move-in cleaning for newly purchased homes in Vaughan?',
        answer:
          'Yes. Move-in cleaning and post-construction cleaning (subject to renovation scope) are both available for Vaughan properties.',
      },
      {
        question: 'Is Vaughan Metropolitan Centre condo cleaning available?',
        answer:
          'Yes. Choose Condo in our pricing calculator and let us know your building concierge details during confirmation.',
      },
    ],
  },
  {
    slug: 'markham',
    name: 'Markham',
    region: 'York Region',
    tagline: 'Consistent residential, condo, and small-office cleaning across Markham.',
    intro:
      'From heritage-lined Unionville and spacious Cornell family homes to Downtown Markham condos and boutique Highway 7 offices, Markham households and small businesses look for dependable, meticulous cleaning with transparent pricing.',
    propertyTypes: [
      'Detached family homes and townhomes in Unionville, Cornell, and Cachet',
      'Downtown Markham & Highway 7 modern condominiums',
      'Executive residences in Angus Glen and Berczy Village',
      'Small professional offices and neighbourhood retail units',
    ],
    localNeeds:
      'Markham families rely heavily on biweekly home maintenance, thorough kitchen degreasing, and move-in/move-out detailing when transitioning between properties.',
    neighbourhoods: ['Unionville', 'Downtown Markham', 'Cornell', 'Milliken', 'Berczy Village', 'Markham Village', 'Cachet', 'Thornhill East'],
    areaNotes:
      'We verify York Region coverage for each Markham request and confirm final quote, payment details, and arrival window directly with you.',
    pricingGuidance:
      'Preview indicative CAD rates in our centralized calculator, with optional extras for oven, refrigerator, interior windows, and finished basements.',
    recommendedServiceSlugs: ['house-cleaning', 'condo-cleaning', 'deep-cleaning', 'move-in-cleaning', 'small-office-cleaning'],
    relatedLocationSlugs: ['richmond-hill', 'vaughan', 'scarborough', 'north-york'],
    faqs: [
      {
        question: 'Do you cover Unionville, Cornell, and Downtown Markham?',
        answer:
          'Yes. Submit your request with your neighbourhood noted and we will verify provider availability and confirm your appointment.',
      },
      {
        question: 'Are supplies and equipment brought to Markham appointments?',
        answer:
          'Yes. Providers arrive equipped with standard residential or office cleaning supplies.',
      },
    ],
  },
  {
    slug: 'richmond-hill',
    name: 'Richmond Hill',
    region: 'York Region',
    tagline: 'Residential home, townhouse, and condo cleaning throughout Richmond Hill.',
    intro:
      'From Bayview Hill and Oak Ridges family homes to Yonge Street corridor condos and townhomes, Richmond Hill residents enjoy bright living spaces that stay their best with structured routine care or thorough seasonal deep cleaning.',
    propertyTypes: [
      'Detached two-storey homes in Bayview Hill, Mill Pond, and Oak Ridges',
      'Townhouses across Jefferson, Observatory, and Doncrest',
      'Yonge Street and Highway 7 condominium suites',
      'Small local clinics, offices, and commercial studios',
    ],
    localNeeds:
      'Spacious multi-bathroom layouts, hardwood staircases, and active family kitchens are central to Richmond Hill visits. Our flat-rate request model removes guesswork before any booking is finalised.',
    neighbourhoods: ['Bayview Hill', 'Oak Ridges', 'Mill Pond', 'Richvale', 'Langstaff', 'Jefferson', 'Doncrest', 'Crosby'],
    areaNotes:
      'Coverage across north and south Richmond Hill is confirmed manually on every request so your scheduled visit matches your preferred window.',
    pricingGuidance:
      'Use the online pricing calculator to configure bedrooms, bathrooms, approximate square footage, and extras for a clear CAD estimate range.',
    recommendedServiceSlugs: ['house-cleaning', 'deep-cleaning', 'spring-cleaning', 'move-in-cleaning', 'condo-cleaning'],
    relatedLocationSlugs: ['markham', 'vaughan', 'north-york', 'toronto'],
    faqs: [
      {
        question: 'Do you service northern Richmond Hill neighbourhoods like Oak Ridges?',
        answer:
          'Yes. Include your neighbourhood when requesting a quote so we can confirm provider availability for your preferred date.',
      },
      {
        question: 'How does appointment confirmation work in Richmond Hill?',
        answer:
          'After submitting your request, we contact you to review home details, check provider availability, share your final quote, and confirm once you approve.',
      },
    ],
  },
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
