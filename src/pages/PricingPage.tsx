import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PricingBlueprintIllustration } from '../components/Illustrations';
import { PricingCalculator } from '../components/PricingCalculator';
import { Breadcrumbs, FaqAccordion } from '../components/SharedUi';
import { useSite } from '../context/SiteContext';
import { SERVICES } from '../data/services';
import { Link } from '../lib/router';
import { SeoHead } from '../lib/seo';
import { formatCAD, getIndicativeStartingPrice } from '../shared/pricing';

export const PricingPage: React.FC = () => {
  const { config } = useSite();
  const pricingFaqs = config.faqs.filter(
    (f) => f.category === 'Pricing' || f.category === 'Booking'
  );

  return (
    <>
      <SeoHead
        title="Cleaning Prices & CAD Estimate Calculator"
        description="View indicative flat-rate cleaning prices in Canadian Dollars (CAD) across Toronto and the GTA, compare recurring frequency savings, and calculate your estimate."
        path="/pricing"
      />

      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Pricing & Calculator' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">
                Flat-Rate Pricing Model &middot; Canadian Dollars (CAD)
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Clear pricing expectations before you book
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                We use indicative flat-rate pricing based on property size, bedrooms, bathrooms,
                cleaning depth, and any optional extras you choose. Final pricing and payment
                arrangements are always confirmed with you before an appointment is scheduled.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <PricingBlueprintIllustration className="w-full max-w-[320px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 border-b border-[#ECE6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingCalculator />
        </div>
      </section>

      {/* Indicative Starting Prices Table (pulled live from centralized config) */}
      <section className="bg-[#FFF3F7]/50 py-14 sm:py-18 border-b border-[#ECE6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
              Indicative starting prices by service
            </h2>
            <p className="mt-2 text-sm text-[#77727A]">
              All figures below are generated directly from our centralized pricing configuration and
              represent starting indicative CAD estimates for smaller baseline spaces.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#ECE6EA] bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#ECE6EA] bg-[#FFF3F7]/70 text-xs font-semibold text-[#25232A]">
                  <th className="px-5 py-3.5">Service</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Indicative Starting From</th>
                  <th className="px-5 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE6EA] text-sm">
                {SERVICES.filter((s) => config.enabledServices[s.slug] !== false).map((svc) => (
                  <tr key={svc.slug} className="hover:bg-[#FFF3F7]/40 transition-colors">
                    <td className="px-5 py-4 font-semibold text-[#25232A]">{svc.name}</td>
                    <td className="px-5 py-4 text-[#77727A]">{svc.category}</td>
                    <td className="px-5 py-4 font-semibold text-[#25232A] tabular-nums">
                      From {formatCAD(getIndicativeStartingPrice(svc.slug, config.pricing))} CAD
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to={`/services/${svc.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#D9364F] hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        <span>View scope</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[#77727A]">{config.pricing.disclaimer}</p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A] mb-8">
            Pricing &amp; payment questions
          </h2>
          <FaqAccordion items={pricingFaqs} />
        </div>
      </section>
    </>
  );
};
