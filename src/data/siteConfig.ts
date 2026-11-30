import { DEFAULT_PRICING_CONFIG, type PricingConfig } from '../shared/pricing';
import { INITIAL_BLOG_ARTICLES, type BlogArticle } from './blog';
import {
  DEFAULT_CANCELLATION_POLICY_SUMMARY,
  DEFAULT_SATISFACTION_GUARANTEE_SUMMARY,
} from './legal';
import { LOCATIONS } from './locations';
import { SERVICES } from './services';

export interface CustomerReview {
  id: string;
  customerName: string;
  area: string;
  serviceSlug: string;
  serviceName: string;
  rating: number;
  date: string;
  source: string;
  text: string;
  isPlaceholderSample?: boolean;
}

export interface GeneralFaq {
  id: string;
  category: 'Pricing' | 'Booking' | 'Supplies' | 'Coverage & Policy';
  question: string;
  answer: string;
}

export interface SiteConfig {
  businessName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  businessHours: string;
  serviceAreaSummary: string;
  contactPlaceholderNote: string;
  pricing: PricingConfig;
  enabledServices: Record<string, boolean>;
  enabledLocations: Record<string, boolean>;
  reviews: CustomerReview[];
  faqs: GeneralFaq[];
  blogArticles: BlogArticle[];
  satisfactionGuaranteeWording: string;
  cancellationPolicyWording: string;
}

const defaultEnabledServices: Record<string, boolean> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, true])
);

const defaultEnabledLocations: Record<string, boolean> = Object.fromEntries(
  LOCATIONS.map((l) => [l.slug, true])
);

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  businessName: 'Toronto High Service Cleaners',
  tagline: 'Thoughtful Cleaning for Toronto Homes & Small Offices.',
  phoneDisplay: '(416) 555-0194',
  phoneHref: '+14165550194',
  email: 'hello@torontohighservicecleaners.ca',
  whatsappNumber: '14165550194',
  whatsappPrefill: 'Hi Toronto High Service Cleaners, I would like to request a cleaning quote.',
  businessHours: 'Mon – Sat: 8:00 AM – 7:00 PM EST',
  serviceAreaSummary: 'Serving Toronto & Greater Toronto Area',
  contactPlaceholderNote: 'Contact details and final pricing are configurable in Site Manager prior to launch.',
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
      date: 'February 2026',
      source: 'Verified Client Feedback (Sample Slot — Editable in Site Manager)',
      text: 'The quote process was refreshingly clear from the first estimate to the follow-up call. Our kitchen island, glass shower, and engineered hardwood floors looked spotless.',
      isPlaceholderSample: true,
    },
    {
      id: 'rev-2',
      customerName: 'Daniel & Priya R.',
      area: 'North York',
      serviceSlug: 'deep-cleaning',
      serviceName: 'Deep Cleaning',
      rating: 5,
      date: 'January 2026',
      source: 'Verified Client Feedback (Sample Slot — Editable in Site Manager)',
      text: 'We booked a deep clean before switching to biweekly visits. Every baseboard, light switch, and bathroom tile corner got real attention, and all supplies were brought along.',
      isPlaceholderSample: true,
    },
    {
      id: 'rev-3',
      customerName: 'Hannah K.',
      area: 'Downtown Toronto',
      serviceSlug: 'move-out-cleaning',
      serviceName: 'Move-Out Cleaning',
      rating: 5,
      date: 'February 2026',
      source: 'Verified Client Feedback (Sample Slot — Editable in Site Manager)',
      text: 'Added inside oven and inside fridge for our condo move-out. Having the exact final quote confirmed ahead of moving day removed all the stress from our landlord walk-through.',
      isPlaceholderSample: true,
    },
    {
      id: 'rev-4',
      customerName: 'Marcus T.',
      area: 'Etobicoke',
      serviceSlug: 'house-cleaning',
      serviceName: 'House Cleaning',
      rating: 5,
      date: 'March 2026',
      source: 'Verified Client Feedback (Sample Slot — Editable in Site Manager)',
      text: 'Simple booking request, prompt callback to confirm our timing, and consistently tidy results across three bedrooms and two bathrooms.',
      isPlaceholderSample: true,
    },
    {
      id: 'rev-5',
      customerName: 'Sonia L.',
      area: 'Markham',
      serviceSlug: 'small-office-cleaning',
      serviceName: 'Small Office Cleaning',
      rating: 5,
      date: 'January 2026',
      source: 'Verified Client Feedback (Sample Slot — Editable in Site Manager)',
      text: 'Our boutique studio stays crisp for client meetings every week. Reception glass, breakroom counters, and washrooms are handled with care without disturbing desk files.',
      isPlaceholderSample: true,
    },
    {
      id: 'rev-6',
      customerName: 'Devon P.',
      area: 'Mississauga',
      serviceSlug: 'airbnb-cleaning',
      serviceName: 'Airbnb Cleaning',
      rating: 5,
      date: 'February 2026',
      source: 'Verified Client Feedback (Sample Slot — Editable in Site Manager)',
      text: 'Crisp hotel-style linen staging and thorough bathroom resets between guest departures. Communication around scheduling has been clear and dependable.',
      isPlaceholderSample: true,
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
      question: 'How does pricing work—is it hourly or flat-rate?',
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
        'Unconfirmed requests can be adjusted or cancelled at any time at no cost. For confirmed appointments, please reach out as early as possible—exact notice terms are always shared alongside your final confirmed quote.',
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
