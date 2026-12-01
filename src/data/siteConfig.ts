import { DEFAULT_PRICING_CONFIG, type PricingConfig } from '../shared/pricing';
import { INITIAL_BLOG_ARTICLES, type BlogArticle } from './blog';
import { SITE_IMAGES } from './images';
import {
  DEFAULT_CANCELLATION_POLICY_SUMMARY,
  DEFAULT_SATISFACTION_GUARANTEE_SUMMARY,
} from './legal';
import { LOCATIONS } from './locations';
import { SERVICES } from './services';

export const CURRENT_CONTENT_REVISION = 4;

export interface CustomerReview {
  id: string;
  customerName: string;
  area: string;
  serviceSlug: string;
  serviceName: string;
  rating: number;
  clientSatisfaction: number;
  serviceQuality: number;
  date: string;
  text: string;
}

export const DEFAULT_FAQ_CATEGORIES = [
  'Pricing',
  'Booking',
  'Supplies',
  'Coverage & Policy',
] as const;

export interface GeneralFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface PageMetaOverride {
  title?: string;
  description?: string;
}

export interface SiteSeoConfig {
  siteTitle: string;
  titleSuffix: string;
  metaDescription: string;
  metaKeywords: string[];
  canonicalBaseUrl: string;
  pageCanonicals: Record<string, string>;
  pageMetaOverrides: Record<string, PageMetaOverride>;
  ogTitle: string;
  ogDescription: string;
  ogSiteName: string;
  ogImage: string;
  ogType: 'website' | 'article';
  twitterCard: 'summary_large_image' | 'summary';
}

export interface SiteConfig {
  contentRevision: number;
  businessName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  businessHours: string;
  serviceAreaSummary: string;
  satisfiedClientsCount: number;
  serviceQualityScore: number;
  seo: SiteSeoConfig;
  pricing: PricingConfig;
  enabledServices: Record<string, boolean>;
  enabledLocations: Record<string, boolean>;
  reviews: CustomerReview[];
  faqs: GeneralFaq[];
  blogArticles: BlogArticle[];
  satisfactionGuaranteeWording: string;
  cancellationPolicyWording: string;
}

export const SUGGESTED_SEO_KEYWORDS: string[] = [
  'Toronto house cleaning',
  'GTA home cleaning',
  'condo cleaning Toronto',
  'deep cleaning Toronto',
  'move-in cleaning Toronto',
  'move-out cleaning GTA',
  'apartment cleaning Toronto',
  'spring cleaning Toronto',
  'post-construction cleaning Toronto',
  'small office cleaning Toronto',
  'Airbnb cleaning Toronto',
  'flat-rate cleaning Toronto',
  'North York house cleaning',
  'Mississauga cleaning service',
  'Vaughan home cleaning',
  'Markham cleaning service',
];

const defaultEnabledServices: Record<string, boolean> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, true])
);

const defaultEnabledLocations: Record<string, boolean> = Object.fromEntries(
  LOCATIONS.map((l) => [l.slug, true])
);

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  contentRevision: CURRENT_CONTENT_REVISION,
  businessName: 'Toronto High Service Cleaners',
  tagline: 'Thoughtful Cleaning for Toronto Homes & Small Offices.',
  phoneDisplay: '(416) 555-0194',
  phoneHref: '+14165550194',
  email: 'hello@torontohighservicecleaners.ca',
  whatsappNumber: '14165550194',
  whatsappPrefill: 'Hi Toronto High Service Cleaners, I would like to request a cleaning quote.',
  businessHours: 'Mon - Sat: 8:00 AM - 7:00 PM EST',
  serviceAreaSummary: 'Serving Toronto & Greater Toronto Area',
  satisfiedClientsCount: 1250,
  serviceQualityScore: 97,
  seo: {
    siteTitle: 'Toronto High Service Cleaners | GTA Home & Office Cleaning',
    titleSuffix: 'Toronto High Service Cleaners',
    metaDescription:
      'Residential and small commercial cleaning across Toronto and the GTA. Preview CAD flat-rate estimates and request a confirmed cleaning online.',
    metaKeywords: [
      'Toronto house cleaning',
      'GTA home cleaning',
      'condo cleaning Toronto',
      'deep cleaning Toronto',
      'move-out cleaning GTA',
      'small office cleaning Toronto',
      'flat-rate cleaning Toronto',
      'Airbnb cleaning Toronto',
    ],
    canonicalBaseUrl: 'https://torontohighservicecleaners.ca',
    pageCanonicals: {},
    pageMetaOverrides: {},
    ogTitle: 'Toronto High Service Cleaners | GTA Home & Office Cleaning',
    ogDescription:
      'Residential and small commercial cleaning across Toronto and the GTA. Preview CAD flat-rate estimates and request a confirmed cleaning online.',
    ogSiteName: 'Toronto High Service Cleaners',
    ogImage: SITE_IMAGES.heroCleanersBg,
    ogType: 'website',
    twitterCard: 'summary_large_image',
  },
  pricing: DEFAULT_PRICING_CONFIG,
  enabledServices: defaultEnabledServices,
  enabledLocations: defaultEnabledLocations,
  reviews: [
    {
      id: 'rev-1',
      customerName: 'Claire M.',
      area: 'Midtown Toronto',
      serviceSlug: 'condo-cleaning',
      serviceName: 'Condo Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 98,
      date: 'March 2026',
      text: 'The quote process was refreshingly clear from the first online estimate to the follow-up call. Our kitchen island, frameless glass shower, and engineered hardwood floors looked spotless.',
    },
    {
      id: 'rev-2',
      customerName: 'Daniel & Priya R.',
      area: 'North York',
      serviceSlug: 'deep-cleaning',
      serviceName: 'Deep Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 99,
      date: 'February 2026',
      text: 'We booked a deep clean before switching to biweekly visits. Every baseboard, light switch, and bathroom tile corner got real attention, and all supplies were brought right to the door.',
    },
    {
      id: 'rev-3',
      customerName: 'Hannah K.',
      area: 'Downtown Toronto',
      serviceSlug: 'move-out-cleaning',
      serviceName: 'Move-Out Cleaning',
      rating: 5,
      clientSatisfaction: 100,
      serviceQuality: 98,
      date: 'February 2026',
      text: 'Added inside oven and inside fridge for our CityPlace condo move-out. Having the exact final quote confirmed ahead of moving day removed all the stress from our landlord walk-through.',
    },
    {
      id: 'rev-4',
      customerName: 'Marcus T.',
      area: 'Etobicoke',
      serviceSlug: 'house-cleaning',
      serviceName: 'House Cleaning',
      rating: 5,
      clientSatisfaction: 97,
      serviceQuality: 97,
      date: 'March 2026',
      text: 'Simple booking request, prompt callback to confirm our preferred window, and consistently tidy results across three bedrooms, two bathrooms, and our front hall.',
    },
    {
      id: 'rev-5',
      customerName: 'Sonia L.',
      area: 'Markham',
      serviceSlug: 'small-office-cleaning',
      serviceName: 'Small Office Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 98,
      date: 'January 2026',
      text: 'Our boutique consulting office near Unionville stays crisp for client meetings every week. Reception glass, breakroom counters, and washrooms are handled cleanly without disturbing desk files.',
    },
    {
      id: 'rev-6',
      customerName: 'Devon P.',
      area: 'Mississauga',
      serviceSlug: 'airbnb-cleaning',
      serviceName: 'Airbnb Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 97,
      date: 'February 2026',
      text: 'Crisp hotel-style linen staging and thorough bathroom resets between guest departures near Square One. Scheduling communication has been steady and reliable.',
    },
    {
      id: 'rev-7',
      customerName: 'Nadia B.',
      area: 'East York',
      serviceSlug: 'spring-cleaning',
      serviceName: 'Spring Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 98,
      date: 'March 2026',
      text: 'After a long Toronto winter, our Leaside mudroom, baseboards, and kitchen cabinets needed a full reset. Adding interior windows made the entire main floor feel twice as bright.',
    },
    {
      id: 'rev-8',
      customerName: 'Owen & Tessa W.',
      area: 'Scarborough',
      serviceSlug: 'move-in-cleaning',
      serviceName: 'Move-In Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 99,
      date: 'January 2026',
      text: 'Scheduled a move-in clean the day after closing on our Guildwood house before movers unpacked a single box. Empty kitchen cupboards, closets, and baths were genuinely ready for our family.',
    },
    {
      id: 'rev-9',
      customerName: 'Rachel G.',
      area: 'Downtown Toronto',
      serviceSlug: 'apartment-cleaning',
      serviceName: 'Apartment Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 96,
      date: 'February 2026',
      text: 'I appreciate that there is no pushy subscription or card required upfront. Just a straightforward flat-rate estimate for my one-bedroom near St. Lawrence Market and thorough results.',
    },
    {
      id: 'rev-10',
      customerName: 'Victor C.',
      area: 'Vaughan',
      serviceSlug: 'post-construction-cleaning',
      serviceName: 'Post-Construction Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 98,
      date: 'January 2026',
      text: 'Following our Woodbridge kitchen and flooring renovation, fine drywall dust seemed to settle everywhere. They reviewed the scope upfront, confirmed a fair price, and cleared every ledge and cabinet interior.',
    },
    {
      id: 'rev-11',
      customerName: 'Amira H.',
      area: 'Brampton',
      serviceSlug: 'house-cleaning',
      serviceName: 'House Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 97,
      date: 'March 2026',
      text: 'We added our finished basement rec room as an extra on our biweekly plan. Everything matches the published checklist, and the flat rate keeps our monthly budget predictable.',
    },
    {
      id: 'rev-12',
      customerName: 'Gregory S.',
      area: 'Richmond Hill',
      serviceSlug: 'deep-cleaning',
      serviceName: 'Deep Cleaning',
      rating: 4,
      clientSatisfaction: 92,
      serviceQuality: 94,
      date: 'February 2026',
      text: 'Very thorough work across three bathrooms and our kitchen backsplash in Bayview Hill. Arrival was about fifteen minutes after the start of our window due to Yonge Street traffic, and the team communicated clearly.',
    },
    {
      id: 'rev-13',
      customerName: 'Elena V.',
      area: 'York',
      serviceSlug: 'apartment-cleaning',
      serviceName: 'Apartment Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 97,
      date: 'January 2026',
      text: 'Great attention to detail on older parquet floors and bathroom tile in our Humewood apartment. Knowing supplies were included saved me from lugging products home.',
    },
    {
      id: 'rev-14',
      customerName: 'Kenji N.',
      area: 'Toronto',
      serviceSlug: 'commercial-cleaning',
      serviceName: 'Commercial Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 98,
      date: 'March 2026',
      text: 'Our Queen West retail shop has light oak display tables and tall entry glass that show smudges quickly. Weekly visits keep the sales floor and staff washroom consistently spotless.',
    },
    {
      id: 'rev-15',
      customerName: 'Farah A.',
      area: 'Mississauga',
      serviceSlug: 'short-term-rental-cleaning',
      serviceName: 'Short-Term Rental Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 97,
      date: 'February 2026',
      text: 'We host furnished corporate stays near Port Credit and need reliable mid-stay and departure resets. Having one responsive contact who confirms each date clearly has made hosting far smoother.',
    },
    {
      id: 'rev-16',
      customerName: 'Liam & Chloe D.',
      area: 'Toronto',
      serviceSlug: 'house-cleaning',
      serviceName: 'House Cleaning',
      rating: 4,
      clientSatisfaction: 93,
      serviceQuality: 93,
      date: 'January 2026',
      text: 'Reliable biweekly cleaning for our semi-detached home in Leslieville. When we asked for extra attention on our kitchen stove grates during our second visit, they noted it right away.',
    },
    {
      id: 'rev-17',
      customerName: 'Meera S.',
      area: 'Midtown Toronto',
      serviceSlug: 'house-cleaning',
      serviceName: 'House Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 98,
      date: 'March 2026',
      text: 'Our Davisville Village home has two shedding cats and three flights of stairs. Every visit leaves the stair runners, baseboards, and white quartz island genuinely spotless.',
    },
    {
      id: 'rev-18',
      customerName: 'David K.',
      area: 'North York',
      serviceSlug: 'move-out-cleaning',
      serviceName: 'Move-Out Cleaning',
      rating: 5,
      clientSatisfaction: 100,
      serviceQuality: 99,
      date: 'March 2026',
      text: 'Booked a move-out clean for our Yonge & Sheppard 2-bedroom condo right after our freight elevator window closed. Our landlord praised how clean the oven, fridge, and shower glass looked.',
    },
    {
      id: 'rev-19',
      customerName: 'Sophie & Ben L.',
      area: 'Etobicoke',
      serviceSlug: 'spring-cleaning',
      serviceName: 'Spring Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 98,
      date: 'March 2026',
      text: 'Every trace of winter salt on our Kingsway foyer slate disappeared, and all window sills and kitchen cabinets were hand-wiped carefully without a single streak on our stainless appliances.',
    },
    {
      id: 'rev-20',
      customerName: 'Tariq M.',
      area: 'Scarborough',
      serviceSlug: 'deep-cleaning',
      serviceName: 'Deep Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 98,
      date: 'February 2026',
      text: 'Booked a full deep clean before family flew in for the weekend near Scarborough Bluffs. Shower tile grout, chrome taps, and kitchen backsplash looked newly installed afterward.',
    },
    {
      id: 'rev-21',
      customerName: 'Olivia R.',
      area: 'Downtown Toronto',
      serviceSlug: 'condo-cleaning',
      serviceName: 'Condo Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 97,
      date: 'March 2026',
      text: 'Consistent biweekly condo cleaning in Liberty Village. Concierge sign-in went smoothly on the very first visit, and walking home on Friday evening to gleaming floors is the best part of my week.',
    },
    {
      id: 'rev-22',
      customerName: 'Jason W.',
      area: 'Vaughan',
      serviceSlug: 'move-in-cleaning',
      serviceName: 'Move-In Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 98,
      date: 'February 2026',
      text: 'Our newly closed townhouse near Maple had fine builder dust inside every pantry drawer and closet shelf. One thorough move-in visit made unpacking with two toddlers completely stress-free.',
    },
    {
      id: 'rev-23',
      customerName: 'Aisha & Omar F.',
      area: 'Markham',
      serviceSlug: 'house-cleaning',
      serviceName: 'House Cleaning',
      rating: 5,
      clientSatisfaction: 98,
      serviceQuality: 97,
      date: 'March 2026',
      text: 'Transparent flat-rate CAD pricing made budgeting effortless for our four-bedroom Cornell home. They respect our stone countertops with pH-neutral products and never miss a bathroom mirror.',
    },
    {
      id: 'rev-24',
      customerName: 'Natalie P.',
      area: 'East York',
      serviceSlug: 'small-office-cleaning',
      serviceName: 'Small Office Cleaning',
      rating: 5,
      clientSatisfaction: 99,
      serviceQuality: 98,
      date: 'March 2026',
      text: 'Our Danforth wellness studio welcomes clients six days a week, so spotless floors, glass doors, and washrooms are essential. Dependable after-hours care and courteous communication every time.',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      category: 'Booking',
      question: 'Is my appointment confirmed immediately when I submit the form?',
      answer:
        'No. Submitting the booking form sends us your cleaning request. We review your details, contact you to verify requirements and collect your full street address, check availability, and share your final quote and payment arrangements. Your appointment is confirmed only once both parties agree.',
    },
    {
      id: 'faq-2',
      category: 'Pricing',
      question: 'How does pricing work: is it hourly or flat-rate?',
      answer:
        'We use flat-rate pricing with transparent optional charges for special extras like inside oven, inside refrigerator, interior windows, or finished basements. Our online calculator shows an indicative CAD estimate range, and your final price is confirmed before booking.',
    },
    {
      id: 'faq-3',
      category: 'Supplies',
      question: 'Do cleaners bring their own cleaning supplies and equipment?',
      answer:
        'Yes. Providers bring their own cleaning supplies and equipment. If you have specialty products you prefer for natural stone, oiled hardwood, or fragrance-sensitive surfaces, simply mention that in your request notes.',
    },
    {
      id: 'faq-4',
      category: 'Booking',
      question: 'Do I have to pay online when submitting a cleaning request?',
      answer:
        'No. We do not collect online payments or credit card details on the website. Final pricing and applicable payment arrangements are communicated clearly before you accept a confirmed booking.',
    },
    {
      id: 'faq-5',
      category: 'Coverage & Policy',
      question: 'Which areas of Toronto and the GTA do you serve?',
      answer:
        'We welcome requests across Toronto, Downtown Toronto, North York, Scarborough, Etobicoke, East York, Midtown Toronto, York, Mississauga, Brampton, Vaughan, Markham, and Richmond Hill, verifying availability for your area before confirming.',
    },
    {
      id: 'faq-6',
      category: 'Pricing',
      question: 'Are recurring discounts available for weekly or biweekly cleaning?',
      answer:
        'Yes. Weekly, biweekly, and monthly schedules include indicative recurring savings on eligible standard residential and small-office plans, shown live inside our Pricing Calculator.',
    },
    {
      id: 'faq-7',
      category: 'Coverage & Policy',
      question: 'What is your cancellation policy?',
      answer:
        'Unconfirmed requests can be adjusted or cancelled at any time at no cost. For confirmed appointments, please reach out as early as possible. Exact notice terms are always shared alongside your final confirmed quote.',
    },
    {
      id: 'faq-8',
      category: 'Coverage & Policy',
      question: 'What happens if something was missed during a cleaning?',
      answer:
        'If you spot an issue within 24 hours of service completion, let us know right away by phone or email. We will review your report promptly and determine an appropriate resolution in line with our published Satisfaction Guarantee policy.',
    },
  ],
  blogArticles: INITIAL_BLOG_ARTICLES,
  satisfactionGuaranteeWording: DEFAULT_SATISFACTION_GUARANTEE_SUMMARY,
  cancellationPolicyWording: DEFAULT_CANCELLATION_POLICY_SUMMARY,
};

function clampScore(value: unknown, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(1, Math.min(100, Math.round(num)));
}

function normalizeReview(raw: Partial<CustomerReview>): CustomerReview {
  const rating = Math.max(1, Math.min(5, Number(raw.rating) || 5));
  return {
    id: raw.id || `rev-${Date.now()}`,
    customerName: raw.customerName || 'GTA Client',
    area: raw.area || 'Toronto',
    serviceSlug: raw.serviceSlug || 'house-cleaning',
    serviceName: raw.serviceName || 'House Cleaning',
    rating,
    clientSatisfaction: clampScore(raw.clientSatisfaction, Math.round((rating / 5) * 100)),
    serviceQuality: clampScore(raw.serviceQuality, Math.min(100, Math.round((rating / 5) * 98))),
    date: raw.date || 'March 2026',
    text: raw.text || '',
  };
}

export function computeReviewMetrics(
  reviews: CustomerReview[],
  fallbackQualityScore = 97
): {
  averageRatingNumber: number;
  averageRating: string;
  averageClientSatisfaction: number;
  averageServiceQuality: number;
} {
  if (!reviews || reviews.length === 0) {
    return {
      averageRatingNumber: 5.0,
      averageRating: '5.0',
      averageClientSatisfaction: 98,
      averageServiceQuality: clampScore(fallbackQualityScore, 97),
    };
  }
  const avgRating = reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / reviews.length;
  const avgSat =
    reviews.reduce(
      (sum, r) =>
        sum +
        (typeof r.clientSatisfaction === 'number'
          ? r.clientSatisfaction
          : Math.round(((Number(r.rating) || 5) / 5) * 100)),
      0
    ) / reviews.length;
  const avgQual =
    reviews.reduce(
      (sum, r) =>
        sum + (typeof r.serviceQuality === 'number' ? r.serviceQuality : fallbackQualityScore),
      0
    ) / reviews.length;

  return {
    averageRatingNumber: avgRating,
    averageRating: avgRating.toFixed(1),
    averageClientSatisfaction: clampScore(avgSat, 98),
    averageServiceQuality: clampScore(avgQual, fallbackQualityScore),
  };
}

/**
 * Safely merges persisted configuration with latest defaults, automatically
 * upgrading built-in reviews and expanded long-form blog articles when
 * `contentRevision` advances while preserving user-added content and settings.
 */
export function mergeStoredConfig(parsed: Partial<SiteConfig> | null | undefined): SiteConfig {
  if (!parsed || typeof parsed !== 'object') {
    return DEFAULT_SITE_CONFIG;
  }

  const storedRevision = typeof parsed.contentRevision === 'number' ? parsed.contentRevision : 0;
  const needsContentUpgrade = storedRevision < CURRENT_CONTENT_REVISION;

  const defaultReviewIds = new Set(DEFAULT_SITE_CONFIG.reviews.map((r) => r.id));
  const defaultBlogSlugs = new Set(DEFAULT_SITE_CONFIG.blogArticles.map((b) => b.slug));

  let mergedReviews: CustomerReview[];
  if (needsContentUpgrade) {
    const customReviews = Array.isArray(parsed.reviews)
      ? parsed.reviews
          .filter((r) => r && r.id && !defaultReviewIds.has(r.id))
          .map((r) => normalizeReview(r))
      : [];
    mergedReviews = [...customReviews, ...DEFAULT_SITE_CONFIG.reviews];
  } else {
    mergedReviews = Array.isArray(parsed.reviews)
      ? parsed.reviews.map((r) => normalizeReview(r))
      : DEFAULT_SITE_CONFIG.reviews;
  }

  let mergedBlogArticles: BlogArticle[];
  if (needsContentUpgrade) {
    const customArticles = Array.isArray(parsed.blogArticles)
      ? parsed.blogArticles.filter((a) => a && a.slug && !defaultBlogSlugs.has(a.slug))
      : [];
    mergedBlogArticles = [...customArticles, ...DEFAULT_SITE_CONFIG.blogArticles];
  } else {
    mergedBlogArticles = Array.isArray(parsed.blogArticles)
      ? parsed.blogArticles
      : DEFAULT_SITE_CONFIG.blogArticles;
  }

  const parsedSeo = parsed.seo || ({} as Partial<SiteSeoConfig>);

  return {
    ...DEFAULT_SITE_CONFIG,
    ...parsed,
    contentRevision: CURRENT_CONTENT_REVISION,
    satisfiedClientsCount:
      typeof parsed.satisfiedClientsCount === 'number' && parsed.satisfiedClientsCount > 0
        ? Math.round(parsed.satisfiedClientsCount)
        : DEFAULT_SITE_CONFIG.satisfiedClientsCount,
    serviceQualityScore:
      typeof parsed.serviceQualityScore === 'number' &&
      parsed.serviceQualityScore >= 1 &&
      parsed.serviceQualityScore <= 100
        ? Math.round(parsed.serviceQualityScore)
        : DEFAULT_SITE_CONFIG.serviceQualityScore,
    seo: {
      ...DEFAULT_SITE_CONFIG.seo,
      ...parsedSeo,
      metaKeywords: Array.isArray(parsedSeo.metaKeywords)
        ? parsedSeo.metaKeywords
        : DEFAULT_SITE_CONFIG.seo.metaKeywords,
      canonicalBaseUrl:
        typeof parsedSeo.canonicalBaseUrl === 'string'
          ? parsedSeo.canonicalBaseUrl
          : DEFAULT_SITE_CONFIG.seo.canonicalBaseUrl,
      pageCanonicals:
        parsedSeo.pageCanonicals && typeof parsedSeo.pageCanonicals === 'object'
          ? { ...parsedSeo.pageCanonicals }
          : { ...DEFAULT_SITE_CONFIG.seo.pageCanonicals },
      pageMetaOverrides:
        parsedSeo.pageMetaOverrides && typeof parsedSeo.pageMetaOverrides === 'object'
          ? Object.fromEntries(
              Object.entries(parsedSeo.pageMetaOverrides).map(([k, v]) => [
                k,
                v && typeof v === 'object'
                  ? {
                      ...(typeof v.title === 'string' && v.title.trim() ? { title: v.title } : {}),
                      ...(typeof v.description === 'string' && v.description.trim()
                        ? { description: v.description }
                        : {}),
                    }
                  : {},
              ])
            )
          : { ...DEFAULT_SITE_CONFIG.seo.pageMetaOverrides },
    },
    pricing: {
      ...DEFAULT_SITE_CONFIG.pricing,
      ...(parsed.pricing || {}),
      propertyBasePrices: {
        ...DEFAULT_SITE_CONFIG.pricing.propertyBasePrices,
        ...(parsed.pricing?.propertyBasePrices || {}),
      },
      cleaningTypeMultipliers: {
        ...DEFAULT_SITE_CONFIG.pricing.cleaningTypeMultipliers,
        ...(parsed.pricing?.cleaningTypeMultipliers || {}),
      },
      frequencyDiscounts: {
        ...DEFAULT_SITE_CONFIG.pricing.frequencyDiscounts,
        ...(parsed.pricing?.frequencyDiscounts || {}),
      },
    },
    enabledServices: {
      ...DEFAULT_SITE_CONFIG.enabledServices,
      ...(parsed.enabledServices || {}),
    },
    enabledLocations: {
      ...DEFAULT_SITE_CONFIG.enabledLocations,
      ...(parsed.enabledLocations || {}),
    },
    reviews: mergedReviews,
    faqs: Array.isArray(parsed.faqs)
      ? parsed.faqs.filter(
          (f) =>
            f &&
            typeof f.id === 'string' &&
            typeof f.question === 'string' &&
            typeof f.answer === 'string'
        )
      : DEFAULT_SITE_CONFIG.faqs,
    blogArticles: mergedBlogArticles,
  };
}
