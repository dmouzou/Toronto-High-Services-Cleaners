import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BookingJourneyIllustration,
  ContactChannelsIllustration,
  HomeCareEditorialIllustration,
  JournalReadingIllustration,
  SparkleClusterAnimated,
} from '../components/Illustrations';
import { Breadcrumbs, FaqAccordion, RatingStars, SafeImage } from '../components/SharedUi';
import { useSite } from '../context/SiteContext';
import { SITE_IMAGES } from '../data/images';
import { SERVICES } from '../data/services';
import { computeReviewMetrics } from '../data/siteConfig';
import { trackEvent } from '../lib/analytics';
import { Link } from '../lib/router';
import { SeoHead } from '../lib/seo';

export const AboutUsPage: React.FC = () => {
  const { config } = useSite();

  return (
    <>
      <SeoHead
        title="About Us | Toronto High Service Cleaners"
        description="Learn how Toronto High Service Cleaners serves residential and small commercial clients across the GTA with straightforward flat-rate estimates and personal confirmation."
        path="/about"
      />
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">About Us</p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Dependable home &amp; small-office cleaning, handled with clarity
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                {config.businessName} serves homeowners, condo residents, tenants, landlords,
                short-term rental hosts, and small business owners across the Greater Toronto Area.
                Our priority is a calm, unified experience with clear pricing upfront, careful
                follow-up, and confirmed appointments with supplies included.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#ECE6EA]">
                <SafeImage
                  src={SITE_IMAGES.teamSpecialist}
                  alt="Smiling Toronto High Service Cleaners specialist arriving with eco-friendly supplies"
                  fallbackTitle="Toronto High Service Cleaners"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Unified Customer Experience',
                body: 'From your first CAD estimate to post-clean follow-up, you deal with one responsive Toronto team and are never left guessing who to call.',
              },
              {
                title: 'Honest Expectations',
                body: 'We publish clear checklists, transparent exclusions, and realistic indicative price ranges instead of exaggerated marketing promises.',
              },
              {
                title: 'Verified Confirmation',
                body: 'Every cleaning request is reviewed personally to verify property details, check availability, and confirm final terms before booking.',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-[#ECE6EA] p-6">
                <h2 className="font-display text-xl font-semibold text-[#25232A]">{card.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#77727A]">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-[#ECE6EA] p-6 sm:p-8">
            <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[#ECE6EA]">
              <SafeImage
                src={SITE_IMAGES.officeSpecialist}
                alt="Toronto cleaning specialist preparing a sunlit downtown office meeting room"
                fallbackTitle="Residential and Small Office Specialists"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-[#E85D91]">Homes &amp; Small Workspaces</p>
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                Dedicated care for residential suites and client-ready offices
              </h2>
              <p className="text-sm leading-relaxed text-[#77727A]">
                Whether you need recurring family home upkeep in North York, a careful move-out
                reset in Downtown Toronto, or after-hours care for a boutique agency suite, we align
                every appointment to a clear checklist before arrival.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-7 sm:p-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                Ready to see what your cleaning would cost?
              </h2>
              <p className="mt-1.5 text-sm text-[#77727A]">
                Try our CAD calculator or submit a no-obligation cleaning request in minutes.
              </p>
              <Link
                to="/book"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#D9364F] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#BD2840] whitespace-nowrap"
              >
                <span>Book a Cleaning</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <HomeCareEditorialIllustration className="w-full max-w-[240px] h-auto" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const WhyChooseUsPage: React.FC = () => (
  <>
    <SeoHead
      title="Why Choose Toronto High Service Cleaners"
      description="Discover why Toronto homeowners, condo residents, and small offices choose our transparent CAD estimates, detailed checklists, and personal booking confirmation."
      path="/why-choose-us"
    />
    <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Why Choose Us' }]} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#E85D91] mb-2">Customer Benefits</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
              Practical reasons GTA clients choose us
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#77727A]">
              We focus on genuine, verifiable service advantages that make booking a cleaning simple,
              predictable, and respectful of your home and budget.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#ECE6EA] bg-white">
              <SafeImage
                src={SITE_IMAGES.happyHomeowners}
                alt="Happy Toronto couple relaxing in their freshly cleaned living room"
                fallbackTitle="Why Choose Toronto High Service Cleaners"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            title: 'Upfront Indicative Flat-Rate Calculator',
            body: 'Know your expected CAD price range before sending a request, with no waiting days just to learn a ballpark rate.',
          },
          {
            title: 'No Online Card Charges Before Confirmation',
            body: 'You never have to enter a credit card to enquire. Final pricing and payment arrangements are agreed upon before any appointment is confirmed.',
          },
          {
            title: 'Supplies & Equipment Brought to Every Visit',
            body: 'Providers arrive with standard cleaning tools and products, while welcoming any specialty stone or hardwood cleansers you prefer on hand.',
          },
          {
            title: 'Detailed Room-by-Room Checklists',
            body: 'Nine dedicated checklists clearly separate standard included tasks from optional extras like inside-oven or refrigerator cleaning.',
          },
          {
            title: 'Coverage Across 13 GTA Areas',
            body: 'Dedicated local guidance for Downtown Toronto condos, East York bungalows, North York homes, Mississauga, Brampton, Vaughan, Markham, and Richmond Hill.',
          },
          {
            title: 'Responsive 24-Hour Issue Review',
            body: 'If something in your agreed scope is missed, report it within 24 hours of completion so our team can review promptly and determine an appropriate resolution.',
          },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-[#ECE6EA] p-6 flex items-start gap-3.5">
            <Check className="h-5 w-5 shrink-0 text-[#E85D91] mt-1" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[#25232A]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#77727A]">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </>
);

export const HowItWorksPage: React.FC = () => (
  <>
    <SeoHead
      title="How It Works | Request to Confirmed Appointment"
      description="See our straightforward step-by-step cleaning request and manual confirmation workflow across Toronto and the Greater Toronto Area."
      path="/how-it-works"
    />
    <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'How It Works' }]} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#E85D91] mb-2">Step-by-Step Process</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
              From online estimate to confirmed cleaning day
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#77727A]">
              We use a personal booking-request workflow rather than automated blind scheduling, so
              scope, pricing, and timing are always verified before your appointment is finalised.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#F2D5E0] bg-white p-4">
              <BookingJourneyIllustration className="w-full h-auto" />
              <div className="mt-2 grid grid-cols-4 text-center text-[11px] font-medium text-[#77727A]">
                <span>Estimate</span>
                <span>Request</span>
                <span>Confirm</span>
                <span>Clean</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        {[
          {
            step: '01',
            title: 'Select your service & calculate an indicative CAD estimate',
            detail:
              'Choose your property type (house, condo, apartment, or small office), bedrooms, bathrooms, approximate square footage, frequency, and optional extras. You see an immediate estimated CAD range.',
          },
          {
            step: '02',
            title: 'Submit your cleaning request with no payment or full address needed yet',
            detail:
              'Pick a preferred date and time window and share your name, email, and phone number. You receive an immediate acknowledgement summarizing your request.',
          },
          {
            step: '03',
            title: 'We verify details, collect your address, and check availability',
            detail:
              'Our team contacts you directly to confirm room details, building access or parking notes, full street address, and suitable provider availability for your GTA location.',
          },
          {
            step: '04',
            title: 'Review your final quote & confirm your appointment',
            detail:
              'We communicate your final confirmed CAD price and applicable payment arrangements. Your appointment is officially scheduled only once you accept.',
          },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-[#ECE6EA] bg-white p-6 sm:p-8 flex flex-col sm:flex-row gap-5"
          >
            <span className="font-display text-3xl font-semibold text-[#E85D91] tabular-nums shrink-0">
              {item.step}.
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">{item.title}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#77727A]">{item.detail}</p>
            </div>
          </div>
        ))}

        <div className="pt-4 flex flex-wrap gap-3">
          <Link
            to="/pricing"
            className="rounded-lg bg-[#D9364F] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#BD2840]"
          >
            Calculate Your Estimate
          </Link>
          <Link
            to="/book"
            className="rounded-lg border border-[#ECE6EA] px-6 py-3.5 text-sm font-semibold text-[#25232A] hover:border-[#E85D91]"
          >
            Go Straight to Booking Request
          </Link>
        </div>
      </div>
    </section>
  </>
);

export const ReviewsPage: React.FC = () => {
  const { config } = useSite();
  const [serviceFilter, setServiceFilter] = useState<string>('all');

  const visibleReviews =
    serviceFilter === 'all'
      ? config.reviews
      : config.reviews.filter((r) => r.serviceSlug === serviceFilter);

  const {
    averageRatingNumber,
    averageRating,
    averageClientSatisfaction,
    averageServiceQuality,
  } = computeReviewMetrics(config.reviews, config.serviceQualityScore);
  const satisfiedClientsCount = config.satisfiedClientsCount ?? 1250;
  const distinctAreas = new Set(config.reviews.map((r) => r.area)).size;

  return (
    <>
      <SeoHead
        title="Customer Reviews | Toronto High Service Cleaners"
        description="Read customer feedback across house, condo, deep, move-out, Airbnb, and small office cleaning in the Greater Toronto Area."
        path="/reviews"
      />
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Customer Reviews' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-xs font-semibold text-[#E85D91]">
                  Customer Feedback &middot; Across {distinctAreas} GTA Areas
                </p>
                <SparkleClusterAnimated className="h-5 w-5 shrink-0" />
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Client reviews across the GTA
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                Read feedback from homeowners, condo residents, tenants, Airbnb hosts, and small
                office managers across Toronto, Peel, and York Region. Every review lists client
                name, service area, service category, rating, and date.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#F2D5E0] bg-white p-6 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4 sm:divide-x sm:divide-[#ECE6EA]">
                <div className="sm:pr-2">
                  <p className="text-xs font-medium text-[#77727A]">Average Rating</p>
                  <p className="mt-1.5 font-display text-3xl font-semibold text-[#25232A] tabular-nums">
                    {averageRating}
                    <span className="text-sm font-medium text-[#77727A]"> / 5</span>
                  </p>
                  <div className="mt-1.5">
                    <RatingStars rating={Math.round(averageRatingNumber)} />
                  </div>
                </div>
                <div className="sm:px-4">
                  <p className="text-xs font-medium text-[#77727A]">Clients Satisfied</p>
                  <p className="mt-1.5 font-display text-3xl font-semibold text-[#D9364F] tabular-nums">
                    {averageClientSatisfaction}%
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#77727A] tabular-nums">
                    {satisfiedClientsCount.toLocaleString()}+ satisfied GTA clients
                  </p>
                </div>
                <div className="sm:pl-4">
                  <p className="text-xs font-medium text-[#77727A]">Service Quality</p>
                  <p className="mt-1.5 font-display text-3xl font-semibold text-[#25232A] tabular-nums">
                    {averageServiceQuality}
                    <span className="text-sm font-medium text-[#77727A]"> / 100</span>
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F2D5E0]">
                    <div
                      className="h-full rounded-full bg-[#D9364F]"
                      style={{ width: `${averageServiceQuality}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setServiceFilter('all')}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                  serviceFilter === 'all'
                    ? 'border-[#E85D91] bg-[#FFF3F7] text-[#D9364F]'
                    : 'border-[#ECE6EA] text-[#77727A] hover:text-[#25232A]'
                }`}
              >
                All Services
              </button>
              {SERVICES.filter((s) => config.reviews.some((r) => r.serviceSlug === s.slug)).map(
                (svc) => (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => setServiceFilter(svc.slug)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                      serviceFilter === svc.slug
                        ? 'border-[#E85D91] bg-[#FFF3F7] text-[#D9364F]'
                        : 'border-[#ECE6EA] text-[#77727A] hover:text-[#25232A]'
                    }`}
                  >
                    {svc.name}
                  </button>
                )
              )}
            </div>

            <Link
              to="/book"
              className="text-xs font-semibold text-[#D9364F] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Request Your Cleaning Estimate &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-[#ECE6EA] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <RatingStars rating={review.rating} />
                    <span className="text-xs text-[#77727A]">{review.date}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#25232A]">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-[#ECE6EA] pt-4 text-xs">
                  <p className="font-semibold text-[#25232A]">
                    {review.customerName} &middot; {review.area}
                  </p>
                  <p className="mt-0.5 text-[#77727A]">{review.serviceName}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const FaqPage: React.FC = () => {
  const { config } = useSite();
  const [category, setCategory] = useState<string>('All');

  const uniqueCategories: string[] = [];
  for (const faq of config.faqs) {
    const cat = faq.category.trim();
    if (cat && !uniqueCategories.includes(cat)) {
      uniqueCategories.push(cat);
    }
  }
  const categories = ['All', ...uniqueCategories];
  const activeCategory = categories.includes(category) ? category : 'All';

  const visible =
    activeCategory === 'All'
      ? config.faqs
      : config.faqs.filter((f) => f.category.trim() === activeCategory);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions | Toronto Cleaning"
        description="Answers to common questions about CAD cleaning pricing, supplies, GTA coverage, booking confirmation, cancellations, and our satisfaction guarantee."
        path="/faq"
        jsonLd={faqSchema}
      />
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">Help Centre</p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Frequently asked questions
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                Straightforward answers covering indicative pricing, supplies, GTA locations, manual
                booking confirmation, cancellations, and service follow-up.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <JournalReadingIllustration className="w-full max-w-[270px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                  activeCategory === cat
                    ? 'border-[#E85D91] bg-[#FFF3F7] text-[#D9364F]'
                    : 'border-[#ECE6EA] text-[#77727A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <FaqAccordion items={visible} />
        </div>
      </section>
    </>
  );
};

export const ContactPage: React.FC = () => {
  const { config } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Cleaning Quote Question');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    referenceId: string;
    confirmationMessage: string;
    emailPreview?: { to: string; subject: string; bodyLines: string[] };
  } | null>(null);

  const whatsappUrl = `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    config.whatsappPrefill
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          topic,
          message,
          privacyAccepted,
          companyWebsite: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Please check all required fields and try again.');
        return;
      }
      setSubmitted(data);
      trackEvent('contact_form_submitted', { topic });
    } catch {
      setError('Unable to send message right now. Please call or email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us | Phone, Email & WhatsApp"
        description="Contact Toronto High Service Cleaners by phone, email, WhatsApp, or online enquiry form for residential and small commercial cleaning across the GTA."
        path="/contact"
      />
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">Get in Touch</p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Contact Toronto High Service Cleaners
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                Reach us by telephone, email, WhatsApp, or the enquiry form below. Looking for an
                indicative CAD quote first? Try our{' '}
                <Link to="/pricing" className="font-semibold text-[#D9364F] underline underline-offset-2">
                  Pricing Calculator
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <ContactChannelsIllustration className="w-full max-w-[270px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#ECE6EA] p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                Direct contact channels
              </h2>
              <div className="space-y-4 text-sm">
                <a
                  href={`tel:${config.phoneHref}`}
                  onClick={() => trackEvent('phone_click', { placement: 'contact_page' })}
                  className="flex items-start gap-3.5 rounded-xl border border-[#ECE6EA] p-4 hover:border-[#E85D91] transition-colors"
                >
                  <Phone className="h-5 w-5 text-[#E85D91] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold text-[#25232A]">Telephone</span>
                    <span className="text-[#77727A] tabular-nums">{config.phoneDisplay}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${config.email}`}
                  onClick={() => trackEvent('email_click', { placement: 'contact_page' })}
                  className="flex items-start gap-3.5 rounded-xl border border-[#ECE6EA] p-4 hover:border-[#E85D91] transition-colors"
                >
                  <Mail className="h-5 w-5 text-[#E85D91] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold text-[#25232A]">Email</span>
                    <span className="text-[#77727A] break-all">{config.email}</span>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { placement: 'contact_page' })}
                  className="flex items-start gap-3.5 rounded-xl border border-[#ECE6EA] p-4 hover:border-[#E85D91] transition-colors"
                >
                  <MessageCircle
                    className="h-5 w-5 text-[#E85D91] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-semibold text-[#25232A]">WhatsApp</span>
                    <span className="text-[#77727A]">Start a WhatsApp conversation</span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl bg-[#FFF3F7]/70 p-4">
                  <Clock className="h-5 w-5 text-[#E85D91] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold text-[#25232A]">Contact Hours</span>
                    <span className="text-[#77727A]">{config.businessHours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-7 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-7 w-7 text-[#D9364F] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#E85D91] tabular-nums">
                      Enquiry Received &middot; {submitted.referenceId}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#25232A] mt-1">
                      Message sent
                    </h2>
                    <p className="mt-2 text-sm text-[#25232A]">{submitted.confirmationMessage}</p>
                  </div>
                </div>
                {submitted.emailPreview && (
                  <pre className="whitespace-pre-wrap rounded-xl border border-[#ECE6EA] bg-white p-4 font-sans text-xs text-[#25232A]">
                    {`To: ${submitted.emailPreview.to}\nSubject: ${submitted.emailPreview.subject}\n\n${submitted.emailPreview.bodyLines.join('\n')}`}
                  </pre>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setMessage('');
                  }}
                  className="rounded-lg border border-[#ECE6EA] bg-white px-4 py-2 text-xs font-semibold text-[#25232A] cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#ECE6EA] bg-white p-6 sm:p-8 space-y-5"
              >
                <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                  Send an online enquiry
                </h2>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-[#D9364F]/40 bg-[#FFF3F7] p-3.5 text-sm text-[#D9364F]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold mb-1.5">
                      Full Name <span className="text-[#D9364F]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-11 w-full rounded-lg border border-[#ECE6EA] px-3.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold mb-1.5">
                      Email Address <span className="text-[#D9364F]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 w-full rounded-lg border border-[#ECE6EA] px-3.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold mb-1.5">
                      Telephone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-11 w-full rounded-lg border border-[#ECE6EA] px-3.5 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="block text-sm font-semibold mb-1.5">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                    >
                      <option>Cleaning Quote Question</option>
                      <option>Service Area Coverage</option>
                      <option>Commercial / Small Office Enquiry</option>
                      <option>Existing Request Follow-Up</option>
                      <option>Privacy or Policy Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold mb-1.5">
                    Message <span className="text-[#D9364F]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our Toronto team help?"
                    className="w-full rounded-lg border border-[#ECE6EA] p-3.5 text-sm"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#77727A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#D9364F]"
                  />
                  <span>
                    I agree that my contact information will be used solely to respond to this
                    enquiry in accordance with the{' '}
                    <Link to="/privacy-policy" className="font-semibold text-[#D9364F] underline">
                      Privacy Policy
                    </Link>
                    . No marketing consent is bundled. <span className="text-[#D9364F]">*</span>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-[#D9364F] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#BD2840] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export const NotFoundPage: React.FC = () => (
  <>
    <SeoHead
      title="Page Not Found (404)"
      description="The requested page could not be found. Browse our GTA cleaning services, pricing calculator, or booking request form."
      path="/404"
    />
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-sm font-semibold text-[#E85D91] tabular-nums">404 &middot; Page Not Found</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-[#25232A]">
        We couldn&rsquo;t find that page
      </h1>
      <p className="mt-4 text-base text-[#77727A]">
        The link may have moved, or the address may contain a typo. Explore our cleaning services,
        GTA locations, or CAD pricing calculator below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-lg bg-[#D9364F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#BD2840]"
        >
          Back to Home
        </Link>
        <Link
          to="/services"
          className="rounded-lg border border-[#ECE6EA] px-6 py-3 text-sm font-semibold text-[#25232A] hover:border-[#E85D91]"
        >
          View Services
        </Link>
        <Link
          to="/pricing"
          className="rounded-lg border border-[#ECE6EA] px-6 py-3 text-sm font-semibold text-[#25232A] hover:border-[#E85D91]"
        >
          Pricing Calculator
        </Link>
      </div>
    </section>
  </>
);
