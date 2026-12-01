import React, { useEffect } from 'react';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { GtaSkylineIllustration } from '../components/Illustrations';
import { Breadcrumbs, FaqAccordion } from '../components/SharedUi';
import { useSite } from '../context/SiteContext';
import { getLocationBySlug, LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import { trackEvent } from '../lib/analytics';
import { Link, useRouter } from '../lib/router';
import { SeoHead } from '../lib/seo';
import { formatCAD, getIndicativeStartingPrice } from '../shared/pricing';

export const LocationsIndexPage: React.FC = () => {
  const { config } = useSite();
  const activeLocations = LOCATIONS.filter((l) => config.enabledLocations[l.slug] !== false);
  const regions = ['City of Toronto', 'Peel Region', 'York Region'] as const;

  return (
    <>
      <SeoHead
        title="GTA Cleaning Service Areas | 13 Toronto & Surrounding Locations"
        description="Explore our 13 dedicated Greater Toronto Area cleaning service pages across Toronto, Downtown, North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan, Markham, and Richmond Hill."
        path="/locations"
      />

      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Locations' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">
                Greater Toronto Area Coverage
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Cleaning services across Toronto &amp; the GTA
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                Select your municipality or Toronto district below to view local housing notes,
                neighbourhoods served, available cleaning services, and local FAQs. Availability is
                always confirmed manually before your booking is finalised.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <GtaSkylineIllustration className="w-full max-w-[440px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {regions.map((region) => {
            const regionLocations = activeLocations.filter((l) => l.region === region);
            if (regionLocations.length === 0) return null;
            return (
              <div key={region}>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A] mb-6">
                  {region}
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {regionLocations.map((loc) => (
                    <Link
                      key={loc.slug}
                      to={`/locations/${loc.slug}`}
                      className="group rounded-xl border border-[#ECE6EA] bg-white p-6 hover:border-[#E85D91] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-2xl font-semibold text-[#25232A] group-hover:text-[#D9364F] transition-colors">
                            {loc.name}
                          </h3>
                          <MapPin className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#77727A]">
                          {loc.tagline}
                        </p>
                        <p className="mt-3 text-xs text-[#77727A]">
                          Includes {loc.neighbourhoods.slice(0, 4).join(', ')}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F]">
                        <span>Explore {loc.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export const LocationDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { config, updateBookingDraft } = useSite();
  const { navigate } = useRouter();
  const location = getLocationBySlug(slug);

  useEffect(() => {
    if (location) {
      trackEvent('location_page_view', { locationSlug: location.slug });
    }
  }, [location]);

  if (!location) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#25232A]">Location not found</h1>
        <Link
          to="/locations"
          className="mt-6 inline-flex rounded-lg bg-[#D9364F] px-6 py-3 text-sm font-semibold text-white"
        >
          View All GTA Locations
        </Link>
      </div>
    );
  }

  const isEnabled = config.enabledLocations[location.slug] !== false;
  const recommendedServices = SERVICES.filter(
    (s) =>
      location.recommendedServiceSlugs.includes(s.slug) && config.enabledServices[s.slug] !== false
  );
  const relatedLocations = LOCATIONS.filter(
    (l) =>
      location.relatedLocationSlugs.includes(l.slug) && config.enabledLocations[l.slug] !== false
  );

  const handleBookForArea = () => {
    updateBookingDraft({ area: location.name });
    navigate('/book');
  };

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
        { '@type': 'ListItem', position: 2, name: 'Locations', item: '/locations' },
        {
          '@type': 'ListItem',
          position: 3,
          name: location.name,
          item: `/locations/${location.slug}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: location.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return (
    <>
      <SeoHead
        title={`Cleaning Services in ${location.name} | GTA`}
        description={`${location.tagline} Calculate an indicative CAD estimate and submit a cleaning request for ${location.name}.`}
        path={`/locations/${location.slug}`}
        jsonLd={jsonLd}
      />

      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Locations', to: '/locations' },
              { label: location.name },
            ]}
          />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">
                {location.region} &middot; Ontario, Canada
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Cleaning Services in {location.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">{location.intro}</p>

              {!isEnabled && (
                <div className="mt-5 rounded-lg border border-[#D9364F]/40 bg-white p-3.5 text-xs text-[#D9364F]">
                  Note: Coverage in {location.name} is currently being expanded. Feel free to
                  contact us to ask about upcoming provider availability.
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleBookForArea}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D9364F] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors cursor-pointer"
                >
                  <span>Request Cleaning in {location.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/pricing"
                  className="inline-flex items-center rounded-lg border border-[#ECE6EA] bg-white px-5 py-3.5 text-sm font-semibold text-[#25232A] hover:border-[#E85D91]"
                >
                  Estimate CAD Price
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <GtaSkylineIllustration className="w-full max-w-[420px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Local Property Types & Area Context */}
      <section className="bg-white py-14 border-b border-[#ECE6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
                Local property types &amp; cleaning needs in {location.name}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#77727A]">
                {location.localNeeds}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#25232A]">
                {location.propertyTypes.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#E85D91] mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                Neighbourhoods &amp; local logistics
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#77727A]">
                {location.areaNotes}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-sm text-[#25232A]">
                {location.neighbourhoods.map((n, idx) => (
                  <span key={n} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span className="text-[#E85D91]" aria-hidden="true">
                        &middot;
                      </span>
                    )}
                    <span>{n}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                Pricing guidance for {location.name}
              </h2>
              <p className="text-sm leading-relaxed text-[#77727A]">{location.pricingGuidance}</p>
              <p className="text-xs leading-relaxed text-[#77727A] border-t border-[#F2D5E0] pt-3">
                {config.pricing.disclaimer}
              </p>
              <button
                type="button"
                onClick={handleBookForArea}
                className="w-full rounded-lg bg-[#D9364F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors cursor-pointer"
              >
                Book in {location.name}
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Recommended Services in this Location */}
      <section className="bg-[#FFF3F7]/60 py-14 border-b border-[#ECE6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A] mb-7">
            Popular services requested in {location.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommendedServices.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group rounded-xl border border-[#ECE6EA] bg-white p-5 hover:border-[#E85D91] transition-colors"
              >
                <p className="text-xs text-[#77727A]">
                  {svc.category} &middot;{' '}
                  <span className="font-semibold text-[#25232A] tabular-nums">
                    From {formatCAD(getIndicativeStartingPrice(svc.slug, config.pricing))} CAD
                  </span>
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#25232A] group-hover:text-[#D9364F]">
                  {svc.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#77727A]">{svc.shortSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Local FAQs + Nearby Locations */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A] mb-6">
              {location.name} cleaning FAQs
            </h2>
            <FaqAccordion items={location.faqs} />
          </div>
          <div className="lg:col-span-4">
            <h2 className="font-display text-xl font-semibold text-[#25232A] mb-4">
              Nearby GTA areas
            </h2>
            <div className="space-y-2.5">
              {relatedLocations.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/locations/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-[#ECE6EA] px-4 py-3 text-sm font-medium text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F]"
                >
                  <span>{rel.name}</span>
                  <ArrowRight className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
