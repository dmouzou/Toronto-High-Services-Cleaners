import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ClipboardList, Info, PlusCircle } from 'lucide-react';
import {
  ChecklistRevealIllustration,
  HomeCareEditorialIllustration,
} from '../components/Illustrations';
import { Breadcrumbs, FaqAccordion, RatingStars, SafeImage } from '../components/SharedUi';
import { useSite } from '../context/SiteContext';
import { LOCATIONS } from '../data/locations';
import { EXCLUDED_SERVICES, getServiceBySlug, SERVICES } from '../data/services';
import { trackEvent } from '../lib/analytics';
import { Link, useRouter } from '../lib/router';
import { SeoHead } from '../lib/seo';
import { formatCAD, getIndicativeStartingPrice } from '../shared/pricing';

export const ServicesIndexPage: React.FC = () => {
  const { config } = useSite();
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');

  const enabled = SERVICES.filter((s) => config.enabledServices[s.slug] !== false);
  const visible = filter === 'All' ? enabled : enabled.filter((s) => s.category === filter);

  return (
    <>
      <SeoHead
        title="Residential & Commercial Cleaning Services in Toronto"
        description="Explore all 12 residential and small commercial cleaning services across Toronto and the GTA, from house and condo cleaning to move-out, Airbnb, and small office care."
        path="/services"
      />

      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">Service Catalogue</p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Residential &amp; small commercial cleaning services
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                Choose a service below to explore included tasks, optional extras, indicative CAD
                starting estimates, and room-by-room checklists.
              </p>
              <div className="mt-6 inline-flex rounded-lg border border-[#ECE6EA] bg-white p-1">
                {(['All', 'Residential', 'Commercial'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`rounded-md px-4 py-2 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                      filter === tab
                        ? 'bg-[#FFF3F7] text-[#D9364F]'
                        : 'text-[#77727A] hover:text-[#25232A]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <HomeCareEditorialIllustration className="w-full max-w-[330px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18 border-b border-[#ECE6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((svc) => {
              const startPrice = getIndicativeStartingPrice(svc.slug, config.pricing);
              return (
                <article
                  key={svc.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#ECE6EA] bg-white hover:border-[#E85D91] transition-colors"
                >
                  <div className="h-48 overflow-hidden border-b border-[#ECE6EA]">
                    <SafeImage
                      src={svc.heroImage}
                      alt={svc.heroImageAlt}
                      fallbackTitle={svc.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs text-[#77727A]">
                        {svc.category} &middot;{' '}
                        <span className="font-semibold text-[#25232A] tabular-nums">
                          Est. from {formatCAD(startPrice)} CAD
                        </span>
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-semibold text-[#25232A] group-hover:text-[#D9364F] transition-colors">
                        <Link to={`/services/${svc.slug}`}>{svc.name}</Link>
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#77727A]">
                        {svc.shortSummary}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#ECE6EA] pt-4 text-sm">
                      <Link
                        to={`/services/${svc.slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#D9364F] hover:underline underline-offset-4"
                      >
                        <span>View details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/checklists/${svc.checklistSlug}`}
                        className="text-xs font-medium text-[#77727A] hover:text-[#25232A]"
                      >
                        Checklist
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Excluded Services Clarity (PRD Section 4.3) */}
      <section className="bg-[#FFF3F7]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E85D91] mb-2">
              <Info className="h-4 w-4" aria-hidden="true" />
              <span>Scope Transparency</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
              Services we do not offer
            </h2>
            <p className="mt-2 text-sm text-[#77727A]">
              To set accurate expectations before you submit a request, the following specialist
              categories fall outside our residential and small-commercial scope:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXCLUDED_SERVICES.map((ex) => (
              <div key={ex.title} className="rounded-xl border border-[#ECE6EA] bg-white p-5">
                <h3 className="font-sans text-sm font-semibold text-[#25232A]">{ex.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#77727A]">{ex.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const ServiceDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { config, updateBookingDraft } = useSite();
  const { navigate } = useRouter();
  const service = getServiceBySlug(slug);

  useEffect(() => {
    if (service) {
      trackEvent('service_page_view', { serviceSlug: service.slug });
    }
  }, [service]);

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#25232A]">Service not found</h1>
        <p className="mt-3 text-sm text-[#77727A]">
          Please browse our full list of approved residential and commercial services.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex rounded-lg bg-[#D9364F] px-6 py-3 text-sm font-semibold text-white"
        >
          View All Services
        </Link>
      </div>
    );
  }

  const isCurrentlyEnabled = config.enabledServices[service.slug] !== false;
  const startingPrice = getIndicativeStartingPrice(service.slug, config.pricing);
  const relatedServices = SERVICES.filter(
    (s) => service.relatedServiceSlugs.includes(s.slug) && config.enabledServices[s.slug] !== false
  );
  const matchingReviews = config.reviews.filter((r) => r.serviceSlug === service.slug);
  const displayReviews = matchingReviews.length > 0 ? matchingReviews : config.reviews.slice(0, 2);
  const topLocations = LOCATIONS.filter((l) => config.enabledLocations[l.slug] !== false).slice(
    0,
    6
  );

  const handleRequestThisService = () => {
    updateBookingDraft({
      propertyType: service.defaultPropertyType,
      cleaningType: service.defaultCleaningType,
      bedrooms: service.defaultPropertyType === 'small-office' ? 0 : 2,
    });
    navigate('/book');
  };

  const serviceJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      serviceType: `${service.category} Cleaning`,
      description: service.heroDescription,
      areaServed: 'Greater Toronto Area, Ontario, Canada',
      provider: {
        '@type': 'Organization',
        name: config.businessName,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: '/services' },
        { '@type': 'ListItem', position: 3, name: service.name, item: `/services/${service.slug}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return (
    <>
      <SeoHead
        title={`${service.name} in Toronto & the GTA`}
        description={service.shortSummary}
        path={`/services/${service.slug}`}
        jsonLd={serviceJsonLd}
      />

      {/* Service Hero */}
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.name },
            ]}
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#E85D91]">
                {service.category} Cleaning &middot; Indicative starting from{' '}
                <span className="tabular-nums">{formatCAD(startingPrice)} CAD</span>
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                {service.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                {service.heroDescription}
              </p>

              {!isCurrentlyEnabled && (
                <div className="mt-5 rounded-lg border border-[#D9364F]/40 bg-white p-3.5 text-xs text-[#D9364F]">
                  Note: Scheduling for this service is currently paused. Please contact us to ask
                  about upcoming availability.
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleRequestThisService}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D9364F] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors cursor-pointer"
                >
                  <span>Request {service.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/pricing"
                  className="inline-flex items-center rounded-lg border border-[#ECE6EA] bg-white px-5 py-3.5 text-sm font-semibold text-[#25232A] hover:border-[#E85D91]"
                >
                  Open Pricing Calculator
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#ECE6EA]">
                <SafeImage
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  fallbackTitle={service.name}
                  eager
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For, Included Tasks, Optional Extras */}
      <section className="bg-white py-14 sm:py-18 border-b border-[#ECE6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
                Who {service.name.toLowerCase()} is ideal for
              </h2>
              <ul className="mt-4 space-y-2.5 text-[15px] text-[#77727A]">
                {service.suitableFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-5 w-5 shrink-0 text-[#E85D91] mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
                Typical tasks included
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] text-[#25232A]">
                {service.includedTasks.map((task) => (
                  <li
                    key={task}
                    className="flex items-start gap-3 rounded-lg border border-[#ECE6EA] p-4"
                  >
                    <Check className="h-5 w-5 shrink-0 text-[#D9364F] mt-0.5" aria-hidden="true" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <Link
                  to={`/checklists/${service.checklistSlug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
                >
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                  <span>View full room-by-room checklist</span>
                </Link>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                Pricing guidance
              </h2>
              <p className="mt-2 font-display text-3xl font-semibold text-[#D9364F] tabular-nums">
                From {formatCAD(startingPrice)}{' '}
                <span className="font-sans text-xs font-normal text-[#77727A]">CAD indicative</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#77727A]">
                {service.pricingGuidance}
              </p>
              <p className="mt-4 border-t border-[#F2D5E0] pt-3 text-xs text-[#77727A]">
                {config.pricing.disclaimer}
              </p>
              <button
                type="button"
                onClick={handleRequestThisService}
                className="mt-5 w-full rounded-lg bg-[#D9364F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors cursor-pointer"
              >
                Get Your Estimate &amp; Request Quote
              </button>
            </div>

            <div className="rounded-2xl border border-[#ECE6EA] bg-white p-6">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#25232A]">
                  <PlusCircle className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                  <span>Optional Extras Available</span>
                </div>
                <ChecklistRevealIllustration className="w-16 h-auto shrink-0" />
              </div>
              <ul className="space-y-2.5 text-sm text-[#77727A]">
                {service.optionalExtras.map((extra) => (
                  <li key={extra} className="flex items-start gap-2">
                    <span className="text-[#E85D91]" aria-hidden="true">
                      &bull;
                    </span>
                    <span>{extra}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Relevant Reviews */}
      <section className="bg-[#FFF3F7]/60 py-14 border-b border-[#ECE6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A] mb-8">
            Customer feedback
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayReviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-xl border border-[#ECE6EA] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <RatingStars rating={rev.rating} />
                    <span className="text-xs text-[#77727A]">{rev.date}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#25232A]">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#ECE6EA] text-xs text-[#77727A]">
                  <strong className="text-[#25232A]">{rev.customerName}</strong> &middot; {rev.area}{' '}
                  &middot; {rev.serviceName}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="bg-white py-14 border-b border-[#ECE6EA]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A] mb-8">
            {service.name} FAQs
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* Related Services & Locations */}
      <section className="bg-[#FFF3F7]/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#25232A] mb-4">
              Related cleaning services
            </h2>
            <div className="space-y-2.5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-[#ECE6EA] bg-white px-4 py-3 text-sm font-medium text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F]"
                >
                  <span>{rel.name}</span>
                  <ArrowRight className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#25232A] mb-4">
              Available across GTA locations
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {topLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="rounded-xl border border-[#ECE6EA] bg-white px-3.5 py-2.5 text-sm font-medium text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F]"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
