import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ClipboardList,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  BookingJourneyIllustration,
  ChecklistRevealIllustration,
  GtaSkylineIllustration,
  SparkleClusterAnimated,
} from '../components/Illustrations';
import { PricingCalculator } from '../components/PricingCalculator';
import { RevealSection } from '../components/RevealSection';
import { FaqAccordion, RatingStars, SafeImage } from '../components/SharedUi';
import { useSite } from '../context/SiteContext';
import { CHECKLISTS } from '../data/checklists';
import { GUIDES } from '../data/guides';
import { SITE_IMAGES } from '../data/images';
import { LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import { computeReviewMetrics } from '../data/siteConfig';
import { trackEvent } from '../lib/analytics';
import { Link } from '../lib/router';
import { SeoHead } from '../lib/seo';
import { formatCAD, getIndicativeStartingPrice } from '../shared/pricing';

export const HomePage: React.FC = () => {
  const { config } = useSite();
  const [serviceTab, setServiceTab] = useState<'All' | 'Residential' | 'Commercial'>('All');
  const [showMoreReviews, setShowMoreReviews] = useState(false);

  const enabledServices = SERVICES.filter((s) => config.enabledServices[s.slug] !== false);
  const filteredServices =
    serviceTab === 'All'
      ? enabledServices.slice(0, 8)
      : enabledServices.filter((s) => s.category === serviceTab);

  const enabledLocations = LOCATIONS.filter((l) => config.enabledLocations[l.slug] !== false);
  const featuredReviews = config.reviews.slice(0, showMoreReviews ? 12 : 6);
  const {
    averageRatingNumber,
    averageRating,
    averageClientSatisfaction,
    averageServiceQuality,
  } = computeReviewMetrics(config.reviews, config.serviceQualityScore);
  const satisfiedClientsCount = config.satisfiedClientsCount ?? 1250;
  const homeFaqs = config.faqs.slice(0, 6);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Toronto High Service Cleaners | Residential & Small Office Cleaning in the GTA"
        description="Residential and small commercial cleaning across Toronto and the GTA. Calculate an indicative CAD price estimate and request a confirmed cleaning appointment online."
        path="/"
        jsonLd={faqSchema}
      />

      {/* 1. Full-Bleed Background Hero Header */}
      <section className="relative overflow-hidden border-b border-[#ECE6EA] bg-white">
        <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[630px] flex items-center">
          <div className="absolute inset-0">
            <SafeImage
              src={SITE_IMAGES.heroCleanersBg}
              alt="Uniformed Toronto High Service Cleaners team polishing a sunlit Toronto kitchen island"
              fallbackTitle="Toronto High Service Cleaners"
              eager
              className="h-full w-full object-cover object-center lg:object-right"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/88 to-white/45 lg:from-white/95 lg:via-white/82 lg:to-white/10"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <RevealSection immediate distance={12} className="max-w-xl lg:max-w-[560px]">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-[#D9364F]">
                  Toronto &amp; Greater Toronto Area &middot; Residential &amp; Small Commercial
                </p>
                <SparkleClusterAnimated className="h-6 w-6 shrink-0" />
              </div>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.65rem)] font-semibold leading-[1.08] tracking-tight text-[#25232A]">
                {config.tagline}
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#3F3B45]">
                Explore clear flat-rate CAD estimates for houses, condos, apartments,
                move-in/move-out turnovers, and small offices. Submit your request in minutes, and
                we will verify every detail and confirm your final quote before scheduling.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/#calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9364F] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors whitespace-nowrap"
                >
                  <span>Get a Free Estimate</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${config.phoneHref}`}
                  onClick={() => trackEvent('phone_click', { placement: 'hero' })}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#ECE6EA] bg-white/95 px-5 py-3.5 text-sm font-semibold text-[#25232A] hover:border-[#E85D91] hover:bg-[#FFF3F7] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-medium text-[#3F3B45]">
                <span>Supplies &amp; equipment included</span>
                <span aria-hidden="true">&middot;</span>
                <span>No online payment upfront</span>
                <span aria-hidden="true">&middot;</span>
                <span>Manual quote &amp; availability confirmation</span>
              </div>
            </RevealSection>
          </div>
        </div>

        {/* 2. Performance & Service Quality Banner (Average Rating, Clients Satisfied, Service Quality / 100) */}
        <div className="bg-white border-t border-[#ECE6EA]">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <RevealSection immediate delay={0.14} distance={12}>
              <div className="overflow-hidden rounded-2xl border border-[#ECE6EA] bg-[#FFF3F7]/55">
                <div className="grid grid-cols-1 divide-y divide-[#ECE6EA] md:grid-cols-3 md:divide-y-0 md:divide-x">
                  {/* Metric 1: Average Rating */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between">
                    <p className="text-xs font-semibold text-[#77727A]">Average Rating</p>
                    <div className="mt-2.5 flex items-baseline gap-2.5">
                      <span className="font-display text-4xl font-semibold tracking-tight text-[#25232A] tabular-nums">
                        {averageRating}
                      </span>
                      <span className="text-sm font-medium text-[#77727A] tabular-nums">/ 5.0</span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      <RatingStars rating={Math.round(averageRatingNumber)} />
                      <span className="text-xs text-[#77727A]">
                        Rated by GTA homeowners &amp; offices
                      </span>
                    </div>
                  </div>

                  {/* Metric 2: Clients Satisfied */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between">
                    <p className="text-xs font-semibold text-[#77727A]">Clients Satisfied</p>
                    <div className="mt-2.5 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-semibold tracking-tight text-[#D9364F] tabular-nums">
                        {averageClientSatisfaction}%
                      </span>
                      <span className="text-xs font-medium text-[#77727A]">client satisfaction</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#77727A] tabular-nums">
                      {satisfiedClientsCount.toLocaleString()}+ satisfied clients across Toronto and
                      the GTA
                    </p>
                  </div>

                  {/* Metric 3: Service Quality (out of 100) */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between">
                    <p className="text-xs font-semibold text-[#77727A]">Service Quality</p>
                    <div className="mt-2.5 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-semibold tracking-tight text-[#25232A] tabular-nums">
                        {averageServiceQuality}
                      </span>
                      <span className="text-sm font-medium text-[#77727A] tabular-nums">/ 100</span>
                    </div>
                    <div className="mt-3 space-y-1.5">
                      <div
                        className="h-1.5 w-full overflow-hidden rounded-full bg-[#F2D5E0]"
                        role="progressbar"
                        aria-valuenow={averageServiceQuality}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Service quality score ${averageServiceQuality} out of 100`}
                      >
                        <div
                          className="h-full rounded-full bg-[#D9364F] transition-all duration-300"
                          style={{ width: `${averageServiceQuality}%` }}
                        />
                      </div>
                      <p className="text-xs text-[#77727A]">
                        Room-by-room checklist inspection standard
                      </p>
                    </div>
                  </div>
                </div>

                {/* Supporting Operational Standards Strip */}
                <div className="grid grid-cols-1 gap-4 border-t border-[#ECE6EA] bg-white px-6 py-5 sm:grid-cols-2 lg:grid-cols-4 sm:px-7">
                  {[
                    {
                      title: `${enabledLocations.length} GTA Service Areas`,
                      desc: 'Toronto districts, Peel Region, and York Region subject to availability.',
                    },
                    {
                      title: 'Transparent CAD Estimates',
                      desc: 'Indicative flat-rate calculator upfront, confirmed before booking.',
                    },
                    {
                      title: 'Supplies Brought Along',
                      desc: 'Standard residential and light-commercial tools included on every visit.',
                    },
                    {
                      title: '24-Hour Issue Follow-Up',
                      desc: 'Report any concern within 24 hours for prompt resolution review.',
                    },
                  ].map((item) => (
                    <div key={item.title} className="space-y-0.5">
                      <h2 className="font-sans text-xs font-semibold text-[#25232A]">{item.title}</h2>
                      <p className="text-[11px] leading-relaxed text-[#77727A]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 3. Services Showcase */}
      <section className="bg-[#FFF3F7]/65 py-16 sm:py-20 border-b border-[#ECE6EA]">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">
                12 Approved Cleaning Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#25232A] tracking-tight">
                Cleaning tailored to every Toronto home and small workspace
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 self-start rounded-lg bg-white border border-[#ECE6EA] p-1">
              {(['All', 'Residential', 'Commercial'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setServiceTab(tab)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    serviceTab === tab
                      ? 'bg-[#FFF3F7] text-[#D9364F]'
                      : 'text-[#77727A] hover:text-[#25232A]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredServices.map((svc, idx) => {
              const startPrice = getIndicativeStartingPrice(svc.slug, config.pricing);
              const isFeatureCard = serviceTab === 'All' && idx < 2;
              return (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className={`group flex flex-col overflow-hidden rounded-xl border border-[#ECE6EA] bg-white hover:border-[#E85D91] transition-colors ${
                    isFeatureCard ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {isFeatureCard && (
                    <div className="h-52 overflow-hidden border-b border-[#ECE6EA]">
                      <SafeImage
                        src={svc.heroImage}
                        alt={svc.heroImageAlt}
                        fallbackTitle={svc.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs text-[#77727A]">
                        {svc.category} &middot;{' '}
                        <span className="tabular-nums font-medium text-[#25232A]">
                          Est. from {formatCAD(startPrice)}
                        </span>
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#25232A] group-hover:text-[#D9364F] transition-colors">
                        {svc.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#77727A]">
                        {svc.shortSummary}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F]">
                      <span>View service details</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2D5E0] pt-6">
            <p className="text-sm text-[#77727A]">
              Showing {filteredServices.length} of {enabledServices.length} active residential and
              small commercial services.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
            >
              <span>Browse all 12 services &amp; scope exclusions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealSection>
      </section>

      {/* 4. Interactive Pricing Calculator Section */}
      <section id="calculator" className="bg-white py-16 sm:py-20 border-b border-[#ECE6EA]">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingCalculator compact />
        </RevealSection>
      </section>

      {/* 5. How It Works: 4 Clear Steps */}
      <section className="bg-[#FFF3F7]/65 py-16 sm:py-20 border-b border-[#ECE6EA]">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center mb-10">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">
                Clear Request-to-Confirmation Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#25232A] tracking-tight">
                How booking with Toronto High Service Cleaners works
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#77727A]">
                No confusing hourly estimates and no card charges before your details are reviewed.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#F2D5E0] bg-white p-4 sm:p-5">
                <BookingJourneyIllustration className="w-full h-auto" />
                <div className="mt-2 grid grid-cols-4 text-center text-xs font-medium text-[#77727A]">
                  <span>1. Estimate</span>
                  <span>2. Request</span>
                  <span>3. Confirm</span>
                  <span>4. Sparkle</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Choose Your Service',
                body: 'Select your property type, cleaning scope, frequency, and any optional extras using our calculator or service pages.',
              },
              {
                step: '02',
                title: 'Submit Your Details',
                body: 'Share your preferred date, time window, and contact info. No full street address or online payment is required upfront.',
              },
              {
                step: '03',
                title: 'Receive Confirmed Quote',
                body: 'We contact you to verify requirements, check provider availability, and share your final confirmed CAD price and payment terms.',
              },
              {
                step: '04',
                title: 'Finalise Appointment',
                body: 'Once you approve the final details, your appointment is scheduled and confirmed with supplies brought directly to your door.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#ECE6EA] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-2xl font-semibold text-[#E85D91] tabular-nums">
                    {item.step}.
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#25232A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#77727A]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
            >
              <span>Read the full step-by-step guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealSection>
      </section>

      {/* 6. Why Choose Us */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#ECE6EA]">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#ECE6EA]">
                <SafeImage
                  src={SITE_IMAGES.teamSpecialist}
                  alt="Smiling Toronto High Service Cleaners specialist holding eco-friendly supplies in a Toronto home"
                  fallbackTitle="Consistent Care"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#E85D91] mb-2">Why Choose Us</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#25232A] tracking-tight">
                  One straightforward point of contact from estimate to clean finish
                </h2>
              </div>
              <p className="text-[15px] leading-relaxed text-[#77727A]">
                We focus on clear communication, honest pricing expectations, and practical
                checklists without overpromising or surprising you on appointment day.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: 'Upfront Indicative Flat Rates',
                    desc: 'Preview CAD pricing by bedrooms, bathrooms, square footage, and extras before you enquire.',
                  },
                  {
                    title: 'Supplies & Equipment Included',
                    desc: 'No need to shop for cloths, solutions, or vacuums ahead of your confirmed appointment.',
                  },
                  {
                    title: 'Clear Room-by-Room Checklists',
                    desc: 'Know exactly what standard tasks are covered versus optional extras across all 9 checklists.',
                  },
                  {
                    title: 'Human Confirmation Before Booking',
                    desc: 'Every request is personally reviewed so scope, access notes, and final terms match your home.',
                  },
                ].map((point) => (
                  <li key={point.title} className="flex items-start gap-3">
                    <Check
                      className="h-5 w-5 shrink-0 text-[#E85D91] mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#25232A]">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#77727A]">{point.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/why-choose-us"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
                >
                  <span>Learn more about our standards</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 7. Customer Reviews */}
      <section className="bg-[#FFF3F7]/65 py-16 sm:py-20 border-b border-[#ECE6EA]">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2 tabular-nums">
                Customer Feedback &middot; {satisfiedClientsCount.toLocaleString()}+ Satisfied GTA
                Clients
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#25232A] tracking-tight">
                What GTA clients appreciate most
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#77727A]">
                Homeowners, condo residents, tenants, Airbnb hosts, and small office managers rely
                on our predictable flat-rate care so they can spend their weekends enjoying a fresh
                space.
              </p>
              <Link
                to="/reviews"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Read client stories across the GTA</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#F2D5E0] bg-white">
                <SafeImage
                  src={SITE_IMAGES.happyHomeowners}
                  alt="Relaxed Toronto homeowners enjoying coffee in their freshly cleaned living room"
                  fallbackTitle="Satisfied GTA Homeowners"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredReviews.map((review) => (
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

          {config.reviews.length > 6 && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2D5E0] pt-6">
              <p className="text-xs text-[#77727A]">
                Client experiences from households and small offices across Toronto, Peel, and York
                Region.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowMoreReviews((prev) => !prev)}
                  className="rounded-lg border border-[#ECE6EA] bg-white px-4 py-2 text-xs font-semibold text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {showMoreReviews ? 'Show fewer reviews' : 'Load more reviews'}
                </button>
                <Link
                  to="/reviews"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9364F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BD2840] transition-colors whitespace-nowrap"
                >
                  <span>View all client reviews</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </RevealSection>
      </section>

      {/* 8. Areas We Serve: All 13 GTA Locations */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#ECE6EA]">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#E85D91] mb-2">Greater Toronto Area</p>
                <h2 className="font-display text-3xl font-semibold text-[#25232A] tracking-tight">
                  Areas we serve across Toronto &amp; the GTA
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#77727A]">
                  Explore dedicated local pages for neighbourhood housing profiles, parking &amp;
                  concierge guidance, and available cleaning services.
                </p>
                <Link
                  to="/locations"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
                >
                  <span>Explore all {enabledLocations.length} location pages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="rounded-2xl border border-[#ECE6EA] bg-[#FFF3F7]/40 p-4">
                <GtaSkylineIllustration className="w-full h-auto" />
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {enabledLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-[#ECE6EA] bg-white px-4 py-3.5 hover:border-[#E85D91] hover:bg-[#FFF3F7]/60 transition-colors"
                >
                  <div>
                    <span className="block text-sm font-semibold text-[#25232A] group-hover:text-[#D9364F]">
                      {loc.name}
                    </span>
                    <span className="block text-[11px] text-[#77727A]">{loc.region}</span>
                  </div>
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#E85D91] opacity-75 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 9. Cleaning Checklists & Practical Guides Strip */}
      <section className="bg-[#FFF3F7]/65 py-16 sm:py-20 border-b border-[#ECE6EA]">
        <RevealSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-[#ECE6EA] bg-white p-7 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E85D91]">
                    <ClipboardList className="h-4 w-4" aria-hidden="true" />
                    <span>Room-by-Room Checklists</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
                    Know exactly what is included in every visit
                  </h2>
                  <p className="mt-2 text-sm text-[#77727A]">
                    Review standard included tasks alongside optional extras across all nine checklists.
                  </p>
                </div>
                <ChecklistRevealIllustration className="w-28 sm:w-32 h-auto shrink-0 self-start" />
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {CHECKLISTS.map((cl) => (
                  <Link
                    key={cl.slug}
                    to={`/checklists/${cl.slug}`}
                    className="rounded-lg border border-[#ECE6EA] px-3.5 py-2.5 text-xs font-medium text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F] transition-colors"
                  >
                    {cl.title.replace(' Checklist', '')}
                  </Link>
                ))}
              </div>
              <Link
                to="/checklists"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
              >
                <span>View all 9 checklists</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#ECE6EA] bg-white p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E85D91]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Practical Guides &amp; Blog</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#25232A]">
                  Toronto cleaning guides &amp; advice
                </h2>
                <ul className="mt-5 divide-y divide-[#ECE6EA]">
                  {GUIDES.map((g) => (
                    <li key={g.slug} className="py-3 first:pt-0">
                      <Link
                        to={`/guides/${g.slug}`}
                        className="group flex items-center justify-between gap-3"
                      >
                        <div>
                          <span className="block text-sm font-semibold text-[#25232A] group-hover:text-[#D9364F]">
                            {g.title}
                          </span>
                          <span className="text-xs text-[#77727A]">{g.readTime}</span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#E85D91] shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/blog"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
              >
                <span>Read all {config.blogArticles.length} Toronto blog articles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 10. Homepage FAQs */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#ECE6EA]">
        <RevealSection className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <p className="text-xs font-semibold text-[#E85D91] mb-2">Common Questions</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#25232A] tracking-tight">
                Frequently asked questions
              </h2>
            </div>
            <Link
              to="/faq"
              className="text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4 whitespace-nowrap"
            >
              View all FAQs &rarr;
            </Link>
          </div>
          <FaqAccordion items={homeFaqs} />
        </RevealSection>
      </section>

      {/* 11. Final Estimate CTA Banner */}
      <section className="bg-[#E85D91] text-white py-16 sm:py-20">
        <RevealSection className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-wide text-[#FFF3F7]">
            Greater Toronto Area &middot; Transparent CAD Quotes
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Ready to request your cleaning estimate?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#FFF3F7]">
            Submit your property details and preferred window in under two minutes. No online
            payment is required: we review every request personally and confirm final pricing before
            scheduling.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D9364F] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors whitespace-nowrap"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book a Cleaning</span>
            </Link>
            <a
              href={`tel:${config.phoneHref}`}
              onClick={() => trackEvent('phone_click', { placement: 'final_cta' })}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#25232A] hover:bg-[#FFF3F7] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#D9364F]" aria-hidden="true" />
              <span>Call {config.phoneDisplay}</span>
            </a>
          </div>
        </RevealSection>
      </section>
    </>
  );
};
