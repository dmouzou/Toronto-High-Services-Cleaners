import React, { useMemo } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { trackEvent } from '../lib/analytics';
import { useRouter } from '../lib/router';
import {
  ALLOWED_CLEANING_TYPES_BY_PROPERTY,
  calculateEstimate,
  formatCAD,
  PROPERTY_TYPE_LABELS,
  type CleaningFrequency,
  type CleaningType,
  type PropertyType,
} from '../shared/pricing';

interface PricingCalculatorProps {
  compact?: boolean;
  heading?: string;
  subheading?: string;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({
  compact = false,
  heading = 'Calculate an Indicative Cleaning Estimate',
  subheading = 'Configure your property details and cleaning scope below to preview an estimated CAD price range before requesting confirmation.',
}) => {
  const { config, bookingDraft, updateBookingDraft } = useSite();
  const { navigate } = useRouter();
  const pricing = config.pricing;

  const allowedCleaningTypes = ALLOWED_CLEANING_TYPES_BY_PROPERTY[bookingDraft.propertyType];
  const activeCleaningType: CleaningType = allowedCleaningTypes.includes(bookingDraft.cleaningType)
    ? bookingDraft.cleaningType
    : allowedCleaningTypes[0];

  const applicableExtras = useMemo(
    () => pricing.extras.filter((extra) => extra.applicableTo.includes(bookingDraft.propertyType)),
    [pricing.extras, bookingDraft.propertyType]
  );

  const estimate = useMemo(
    () =>
      calculateEstimate(
        {
          propertyType: bookingDraft.propertyType,
          bedrooms: bookingDraft.bedrooms,
          bathrooms: bookingDraft.bathrooms,
          sqFtTierId: bookingDraft.sqFtTierId,
          customSqFt: bookingDraft.customSqFt,
          cleaningType: activeCleaningType,
          frequency: bookingDraft.frequency,
          selectedExtras: bookingDraft.selectedExtras,
        },
        pricing
      ),
    [bookingDraft, activeCleaningType, pricing]
  );

  const handlePropertyChange = (propertyType: PropertyType) => {
    const nextAllowed = ALLOWED_CLEANING_TYPES_BY_PROPERTY[propertyType];
    const nextCleaningType = nextAllowed.includes(bookingDraft.cleaningType)
      ? bookingDraft.cleaningType
      : nextAllowed[0];
    const nextExtras = bookingDraft.selectedExtras.filter((id) => {
      const rule = pricing.extras.find((e) => e.id === id);
      return rule ? rule.applicableTo.includes(propertyType) : false;
    });
    updateBookingDraft({
      propertyType,
      cleaningType: nextCleaningType,
      selectedExtras: nextExtras,
      bedrooms: propertyType === 'small-office' ? 0 : Math.max(1, bookingDraft.bedrooms || 2),
    });
    trackEvent('calculator_estimate_updated', { propertyType, cleaningType: nextCleaningType });
  };

  const toggleExtra = (id: string) => {
    const exists = bookingDraft.selectedExtras.includes(id);
    const next = exists
      ? bookingDraft.selectedExtras.filter((x) => x !== id)
      : [...bookingDraft.selectedExtras, id];
    updateBookingDraft({ selectedExtras: next });
    trackEvent('calculator_estimate_updated', { extraToggled: id, selectedCount: next.length });
  };

  const handleProceed = () => {
    updateBookingDraft({ cleaningType: activeCleaningType });
    trackEvent('calculator_proceed_to_book', {
      propertyType: bookingDraft.propertyType,
      cleaningType: activeCleaningType,
      frequency: bookingDraft.frequency,
      estimateLow: estimate.low,
      estimateHigh: estimate.high,
    });
    navigate('/book');
  };

  const frequencies: CleaningFrequency[] = ['one-time', 'weekly', 'biweekly', 'monthly'];
  const propertyTypes: PropertyType[] = ['house', 'condo', 'apartment', 'small-office'];
  const nonRecurringTypes: CleaningType[] = ['move-in', 'move-out', 'post-construction', 'spring'];
  const recurringEligible = !nonRecurringTypes.includes(activeCleaningType);

  return (
    <div className="rounded-2xl border border-[#ECE6EA] bg-white p-5 sm:p-8 lg:p-10">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold text-[#E85D91] mb-2">
          Indicative Flat-Rate Pricing · Canadian Dollars (CAD)
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A] tracking-tight">
          {heading}
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#77727A]">{subheading}</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Inputs Column */}
        <div className="lg:col-span-7 space-y-7">
          {/* 1. Property Type */}
          <div>
            <label className="block text-sm font-semibold text-[#25232A] mb-2.5">
              1. Property Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {propertyTypes.map((pt) => {
                const active = bookingDraft.propertyType === pt;
                return (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => handlePropertyChange(pt)}
                    className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#E85D91] bg-[#FFF3F7] text-[#D9364F]'
                        : 'border-[#ECE6EA] bg-white text-[#25232A] hover:border-[#E85D91]/50'
                    }`}
                  >
                    {PROPERTY_TYPE_LABELS[pt]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2 & 3. Bedrooms, Bathrooms, Approx Sq Ft */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {bookingDraft.propertyType !== 'small-office' && (
              <div>
                <label
                  htmlFor="calc-bedrooms"
                  className="block text-sm font-semibold text-[#25232A] mb-2"
                >
                  2. Bedrooms
                </label>
                <select
                  id="calc-bedrooms"
                  value={bookingDraft.bedrooms}
                  onChange={(e) => {
                    updateBookingDraft({ bedrooms: Number(e.target.value) });
                    trackEvent('calculator_estimate_updated', { bedrooms: Number(e.target.value) });
                  }}
                  className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm text-[#25232A] tabular-nums"
                >
                  <option value={0}>Studio (0 Bed)</option>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Bedroom' : 'Bedrooms'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="calc-bathrooms"
                className="block text-sm font-semibold text-[#25232A] mb-2"
              >
                {bookingDraft.propertyType === 'small-office' ? '2. Washrooms' : '3. Bathrooms'}
              </label>
              <select
                id="calc-bathrooms"
                value={bookingDraft.bathrooms}
                onChange={(e) => {
                  updateBookingDraft({ bathrooms: Number(e.target.value) });
                  trackEvent('calculator_estimate_updated', { bathrooms: Number(e.target.value) });
                }}
                className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm text-[#25232A] tabular-nums"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Bathroom' : 'Bathrooms'}
                  </option>
                ))}
              </select>
            </div>

            <div className={bookingDraft.propertyType === 'small-office' ? 'sm:col-span-2' : ''}>
              <label
                htmlFor="calc-sqft-tier"
                className="block text-sm font-semibold text-[#25232A] mb-2"
              >
                Approx. Property Size
              </label>
              <select
                id="calc-sqft-tier"
                value={bookingDraft.sqFtTierId}
                onChange={(e) => {
                  updateBookingDraft({ sqFtTierId: e.target.value, customSqFt: undefined });
                  trackEvent('calculator_estimate_updated', { sqFtTierId: e.target.value });
                }}
                className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm text-[#25232A]"
              >
                {pricing.sqFtTiers.map((tier) => (
                  <option key={tier.id} value={tier.id}>
                    {tier.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!compact && (
            <div className="max-w-xs">
              <label
                htmlFor="calc-custom-sqft"
                className="block text-xs font-medium text-[#77727A] mb-1.5"
              >
                Or enter exact approximate square footage (optional)
              </label>
              <input
                id="calc-custom-sqft"
                type="number"
                min={250}
                max={12000}
                step={50}
                placeholder="e.g. 1250"
                value={bookingDraft.customSqFt ?? ''}
                onChange={(e) => {
                  const val = e.target.value ? Number(e.target.value) : undefined;
                  updateBookingDraft({ customSqFt: val });
                }}
                className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm text-[#25232A] tabular-nums"
              />
            </div>
          )}

          {/* 4. Cleaning Type */}
          <div>
            <label
              htmlFor="calc-cleaning-type"
              className="block text-sm font-semibold text-[#25232A] mb-2.5"
            >
              Cleaning Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {allowedCleaningTypes.map((ct) => {
                const active = activeCleaningType === ct;
                return (
                  <button
                    key={ct}
                    type="button"
                    onClick={() => {
                      updateBookingDraft({ cleaningType: ct });
                      trackEvent('calculator_estimate_updated', { cleaningType: ct });
                    }}
                    className={`min-h-[44px] flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#E85D91] bg-[#FFF3F7] text-[#D9364F]'
                        : 'border-[#ECE6EA] bg-white text-[#25232A] hover:border-[#E85D91]/50'
                    }`}
                  >
                    <span>{pricing.cleaningTypeLabels[ct]}</span>
                    {active && <Check className="h-4 w-4 shrink-0 text-[#D9364F]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Frequency */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-2.5">
              <label className="block text-sm font-semibold text-[#25232A]">
                Cleaning Frequency
              </label>
              {!recurringEligible && (
                <span className="text-xs text-[#77727A]">
                  Recurring discounts apply to ongoing standard/office visits
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {frequencies.map((freq) => {
                const active = bookingDraft.frequency === freq;
                const discount = recurringEligible ? pricing.frequencyDiscounts[freq] : 0;
                return (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => {
                      updateBookingDraft({ frequency: freq });
                      trackEvent('calculator_estimate_updated', { frequency: freq });
                    }}
                    className={`min-h-[48px] flex flex-col items-center justify-center rounded-lg border px-3 py-2 text-center transition-colors cursor-pointer ${
                      active
                        ? 'border-[#E85D91] bg-[#FFF3F7] text-[#D9364F]'
                        : 'border-[#ECE6EA] bg-white text-[#25232A] hover:border-[#E85D91]/50'
                    }`}
                  >
                    <span className="text-sm font-medium whitespace-nowrap">
                      {pricing.frequencyLabels[freq]}
                    </span>
                    {discount > 0 && (
                      <span className="text-[11px] font-medium text-[#77727A] tabular-nums">
                        Save {discount}%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. Additional Requirements / Extras */}
          <div>
            <label className="block text-sm font-semibold text-[#25232A] mb-2.5">
              Optional Extras (Additional Charges)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {applicableExtras.map((extra) => {
                const checked = bookingDraft.selectedExtras.includes(extra.id);
                return (
                  <button
                    key={extra.id}
                    type="button"
                    onClick={() => toggleExtra(extra.id)}
                    aria-pressed={checked}
                    className={`flex items-start justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                      checked
                        ? 'border-[#E85D91] bg-[#FFF3F7]'
                        : 'border-[#ECE6EA] bg-white hover:border-[#E85D91]/50'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-medium text-[#25232A]">{extra.label}</span>
                      <span className="mt-0.5 block text-xs text-[#77727A]">{extra.description}</span>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[#D9364F] tabular-nums">
                      +{formatCAD(extra.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Estimate Summary Card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-xl border border-[#F2D5E0] bg-[#FFF3F7] p-6 sm:p-7">
          <p className="text-xs font-semibold text-[#D9364F]">Estimated Price Range (CAD)</p>
          <div className="mt-2 flex items-baseline gap-2 flex-wrap">
            <span className="font-display text-3xl sm:text-4xl font-semibold text-[#25232A] tabular-nums">
              {formatCAD(estimate.low)} – {formatCAD(estimate.high)}
            </span>
            <span className="text-xs font-medium text-[#77727A]">CAD / visit</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#77727A]">
            <span className="font-medium text-[#25232A]">{estimate.serviceLabel}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{estimate.propertyLabel}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{estimate.frequencyLabel}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{estimate.sqFtLabel}</span>
          </div>

          <div className="mt-5 border-t border-[#F2D5E0] pt-4 space-y-2.5">
            {estimate.breakdown.map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-4 text-sm text-[#25232A]"
              >
                <span className="text-[#77727A]">{row.label}</span>
                <span
                  className={`shrink-0 font-medium tabular-nums ${
                    row.amount < 0 ? 'text-[#D9364F]' : 'text-[#25232A]'
                  }`}
                >
                  {formatCAD(row.amount)}
                </span>
              </div>
            ))}
          </div>

          {estimate.isCustomScopeRecommended && (
            <div className="mt-4 rounded-lg border border-[#E85D91]/30 bg-white p-3 text-xs leading-relaxed text-[#25232A]">
              Because of the property size or renovation scope selected, our team will review full
              details closely with you before confirming final pricing.
            </div>
          )}

          <button
            type="button"
            onClick={handleProceed}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#D9364F] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors cursor-pointer"
          >
            <span>Request This Cleaning</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="mt-3 text-center text-xs text-[#77727A]">
            No online payment required &middot; Final quote confirmed before booking
          </p>

          <div className="mt-5 flex items-start gap-2.5 border-t border-[#F2D5E0] pt-4 text-xs leading-relaxed text-[#77727A]">
            <Info className="h-4 w-4 shrink-0 text-[#E85D91] mt-0.5" aria-hidden="true" />
            <p>{estimate.disclaimer}</p>
          </div>
        </aside>
      </div>
    </div>
  );
};
