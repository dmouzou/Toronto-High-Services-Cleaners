import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BookingJourneyIllustration, SparkleClusterAnimated } from '../components/Illustrations';
import { Breadcrumbs } from '../components/SharedUi';
import { useSite } from '../context/SiteContext';
import { LOCATIONS } from '../data/locations';
import { trackEvent } from '../lib/analytics';
import { Link } from '../lib/router';
import { SeoHead } from '../lib/seo';
import {
  ALLOWED_CLEANING_TYPES_BY_PROPERTY,
  calculateEstimate,
  formatCAD,
  PROPERTY_TYPE_LABELS,
  type CleaningFrequency,
  type CleaningType,
  type PropertyType,
} from '../shared/pricing';

interface EmailPreviewPayload {
  to: string;
  subject: string;
  sentAt: string;
  bodyLines: string[];
}

interface BookingResponse {
  ok: boolean;
  referenceId: string;
  submittedAt: string;
  deliveryMode: 'preview' | 'smtp-ready';
  confirmationMessage: string;
  estimate?: {
    low: number;
    high: number;
    rangeText: string;
    disclaimer: string;
  };
  emails?: {
    internal: EmailPreviewPayload;
    customer: EmailPreviewPayload;
  };
}

const TIME_WINDOWS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Midday (12:00 PM – 3:00 PM)',
  'Afternoon (3:00 PM – 6:00 PM)',
  'Flexible / Any Available Window',
];

export const BookingPage: React.FC = () => {
  const { config, bookingDraft, updateBookingDraft } = useSite();
  const pricing = config.pricing;

  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<BookingResponse | null>(null);
  const [emailTab, setEmailTab] = useState<'customer' | 'internal'>('customer');
  const formStartedRef = useRef(false);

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

  const markStarted = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent('booking_form_started', {
        propertyType: bookingDraft.propertyType,
        cleaningType: activeCleaningType,
      });
    }
  };

  const toggleExtra = (id: string) => {
    markStarted();
    const exists = bookingDraft.selectedExtras.includes(id);
    updateBookingDraft({
      selectedExtras: exists
        ? bookingDraft.selectedExtras.filter((x) => x !== id)
        : [...bookingDraft.selectedExtras, id],
    });
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const localErrors: Record<string, string> = {};
    if (bookingDraft.fullName.trim().length < 2) localErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(bookingDraft.email.trim())) {
      localErrors.email = 'Please enter a valid email address.';
    }
    if (bookingDraft.phone.replace(/\D/g, '').length < 10) {
      localErrors.phone = 'Please enter a valid 10-digit telephone number.';
    }
    if (!bookingDraft.preferredDate) {
      localErrors.preferredDate = 'Please pick a preferred date.';
    }
    if (!privacyAccepted) {
      localErrors.privacyAccepted = 'Please acknowledge our privacy notice to submit your request.';
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setErrorMessage('Please complete the required fields highlighted below.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/booking-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...bookingDraft,
          cleaningType: activeCleaningType,
          privacyAccepted,
          website: honeypot,
          businessPhone: config.phoneDisplay,
          businessEmail: config.email,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || 'Unable to submit your request right now.');
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }
      setResult(data as BookingResponse);
      trackEvent('booking_form_submitted', {
        propertyType: bookingDraft.propertyType,
        cleaningType: activeCleaningType,
        frequency: bookingDraft.frequency,
        estimateLow: estimate.low,
        estimateHigh: estimate.high,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErrorMessage(
        'We could not reach our booking server. Please try again or call/WhatsApp us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const activeLocations = LOCATIONS.filter((l) => config.enabledLocations[l.slug] !== false);
  const whatsappUrl = `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    config.whatsappPrefill
  )}`;

  return (
    <>
      <SeoHead
        title="Book a Cleaning | Submit a Quote & Availability Request"
        description="Submit a no-obligation cleaning request for Toronto and the GTA. No online payment required; we review your requirements and confirm final pricing before booking."
        path="/book"
      />

      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Book a Cleaning' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-xs font-semibold text-[#E85D91]">
                  No Online Payment Required &middot; Manual Confirmation
                </p>
                <SparkleClusterAnimated className="h-6 w-6 shrink-0" />
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Request a cleaning appointment
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#77727A]">
                Submitting this form sends your cleaning request to our team; it does not lock in an
                instant booking. We will contact you to verify details, collect your full property
                address, check availability, and provide your final quote before confirming.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#F2D5E0] bg-white/80 p-4">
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

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {result ? (
            <div className="mx-auto max-w-4xl space-y-8">
              <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-7 sm:p-10">
                <div className="flex items-start gap-4">
                  <CheckCircle2
                    className="h-8 w-8 shrink-0 text-[#D9364F] mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#E85D91] tabular-nums">
                      Request Received &middot; Reference {result.referenceId}
                    </p>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
                      Cleaning request submitted
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#25232A]">
                      {result.confirmationMessage}
                    </p>
                    {result.estimate && (
                      <div className="mt-5 rounded-xl border border-[#ECE6EA] bg-white p-4 text-sm">
                        <p className="font-semibold text-[#25232A] tabular-nums">
                          Indicative Estimate: {result.estimate.rangeText}
                        </p>
                        <p className="mt-1 text-xs text-[#77727A]">{result.estimate.disclaimer}</p>
                      </div>
                    )}
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setResult(null)}
                        className="rounded-lg border border-[#ECE6EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#25232A] hover:border-[#E85D91] cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                      <Link
                        to="/"
                        className="rounded-lg bg-[#D9364F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BD2840]"
                      >
                        Return Home
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dual Email Dispatch Preview (PRD Section 9.5 & 9.6) */}
              {result.emails && (
                <div className="rounded-2xl border border-[#ECE6EA] bg-white p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#ECE6EA] pb-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#25232A]">
                        Generated Email Notifications Preview
                      </h3>
                      <p className="text-xs text-[#77727A] mt-0.5">
                        Showing the exact Customer Acknowledgement Email and Internal Business
                        Notification prepared by the Express API.
                      </p>
                    </div>
                    <div className="inline-flex rounded-lg border border-[#ECE6EA] bg-[#FFF3F7]/60 p-1 self-start">
                      <button
                        type="button"
                        onClick={() => setEmailTab('customer')}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                          emailTab === 'customer'
                            ? 'bg-white text-[#D9364F] shadow-xs'
                            : 'text-[#77727A]'
                        }`}
                      >
                        Customer Acknowledgement
                      </button>
                      <button
                        type="button"
                        onClick={() => setEmailTab('internal')}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                          emailTab === 'internal'
                            ? 'bg-white text-[#D9364F] shadow-xs'
                            : 'text-[#77727A]'
                        }`}
                      >
                        Internal Business Notification
                      </button>
                    </div>
                  </div>

                  {(() => {
                    const activeEmail =
                      emailTab === 'customer' ? result.emails!.customer : result.emails!.internal;
                    return (
                      <div className="mt-5 space-y-3 text-sm">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-lg bg-[#FFF3F7]/50 p-3.5 text-xs">
                          <p>
                            <span className="font-semibold text-[#25232A]">To:</span>{' '}
                            <span className="text-[#77727A]">{activeEmail.to}</span>
                          </p>
                          <p>
                            <span className="font-semibold text-[#25232A]">Timestamp:</span>{' '}
                            <span className="text-[#77727A] tabular-nums">{activeEmail.sentAt}</span>
                          </p>
                          <p className="sm:col-span-2">
                            <span className="font-semibold text-[#25232A]">Subject:</span>{' '}
                            <span className="text-[#25232A]">{activeEmail.subject}</span>
                          </p>
                        </div>
                        <pre className="whitespace-pre-wrap rounded-xl border border-[#ECE6EA] bg-[#FAF8F9] p-4 font-sans text-xs sm:text-[13px] leading-relaxed text-[#25232A]">
                          {activeEmail.bodyLines.join('\n')}
                        </pre>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
            >
              {/* Left Form Fields */}
              <div className="lg:col-span-7 space-y-8">
                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-[#D9364F]/40 bg-[#FFF3F7] p-4 text-sm text-[#D9364F]"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Hidden Honeypot Anti-Spam Field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="booking-website">Leave blank</label>
                  <input
                    id="booking-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Group 1: Service & Property Details */}
                <fieldset className="rounded-2xl border border-[#ECE6EA] p-6 space-y-5">
                  <legend className="font-display text-xl font-semibold text-[#25232A] px-1">
                    1. Service &amp; Property Information
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="book-property-type"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Property Type <span className="text-[#D9364F]">*</span>
                      </label>
                      <select
                        id="book-property-type"
                        value={bookingDraft.propertyType}
                        onChange={(e) => {
                          markStarted();
                          const pt = e.target.value as PropertyType;
                          const nextAllowed = ALLOWED_CLEANING_TYPES_BY_PROPERTY[pt];
                          updateBookingDraft({
                            propertyType: pt,
                            cleaningType: nextAllowed.includes(bookingDraft.cleaningType)
                              ? bookingDraft.cleaningType
                              : nextAllowed[0],
                            bedrooms: pt === 'small-office' ? 0 : Math.max(1, bookingDraft.bedrooms || 2),
                          });
                        }}
                        className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                      >
                        {(Object.keys(PROPERTY_TYPE_LABELS) as PropertyType[]).map((pt) => (
                          <option key={pt} value={pt}>
                            {PROPERTY_TYPE_LABELS[pt]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="book-cleaning-type"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Service Type <span className="text-[#D9364F]">*</span>
                      </label>
                      <select
                        id="book-cleaning-type"
                        value={activeCleaningType}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ cleaningType: e.target.value as CleaningType });
                        }}
                        className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                      >
                        {allowedCleaningTypes.map((ct) => (
                          <option key={ct} value={ct}>
                            {pricing.cleaningTypeLabels[ct]}
                          </option>
                        ))}
                      </select>
                    </div>

                    {bookingDraft.propertyType !== 'small-office' && (
                      <div>
                        <label
                          htmlFor="book-bedrooms"
                          className="block text-sm font-semibold text-[#25232A] mb-1.5"
                        >
                          Bedrooms <span className="text-[#D9364F]">*</span>
                        </label>
                        <select
                          id="book-bedrooms"
                          value={bookingDraft.bedrooms}
                          onChange={(e) => {
                            markStarted();
                            updateBookingDraft({ bedrooms: Number(e.target.value) });
                          }}
                          className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm tabular-nums"
                        >
                          <option value={0}>Studio (0)</option>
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
                        htmlFor="book-bathrooms"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        {bookingDraft.propertyType === 'small-office' ? 'Washrooms' : 'Bathrooms'}{' '}
                        <span className="text-[#D9364F]">*</span>
                      </label>
                      <select
                        id="book-bathrooms"
                        value={bookingDraft.bathrooms}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ bathrooms: Number(e.target.value) });
                        }}
                        className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm tabular-nums"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Bathroom' : 'Bathrooms'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="book-sqft"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Approximate Square Footage <span className="text-[#D9364F]">*</span>
                      </label>
                      <select
                        id="book-sqft"
                        value={bookingDraft.sqFtTierId}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ sqFtTierId: e.target.value, customSqFt: undefined });
                        }}
                        className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                      >
                        {pricing.sqFtTiers.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="book-frequency"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Cleaning Frequency <span className="text-[#D9364F]">*</span>
                      </label>
                      <select
                        id="book-frequency"
                        value={bookingDraft.frequency}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ frequency: e.target.value as CleaningFrequency });
                        }}
                        className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                      >
                        {(['one-time', 'weekly', 'biweekly', 'monthly'] as CleaningFrequency[]).map(
                          (f) => (
                            <option key={f} value={f}>
                              {pricing.frequencyLabels[f]}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="book-area"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        GTA Area / Municipality (Optional; full street address collected later)
                      </label>
                      <select
                        id="book-area"
                        value={bookingDraft.area}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ area: e.target.value });
                        }}
                        className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                      >
                        {activeLocations.map((loc) => (
                          <option key={loc.slug} value={loc.name}>
                            {loc.name} ({loc.region})
                          </option>
                        ))}
                        <option value="Other Greater Toronto Area">Other Greater Toronto Area</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#25232A] mb-2">
                      Additional Requirements / Optional Extras
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {applicableExtras.map((extra) => {
                        const checked = bookingDraft.selectedExtras.includes(extra.id);
                        return (
                          <label
                            key={extra.id}
                            className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer ${
                              checked
                                ? 'border-[#E85D91] bg-[#FFF3F7]'
                                : 'border-[#ECE6EA] hover:border-[#E85D91]/50'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleExtra(extra.id)}
                                className="h-4 w-4 accent-[#D9364F]"
                              />
                              <span>{extra.label}</span>
                            </span>
                            <span className="text-xs font-semibold text-[#D9364F] tabular-nums">
                              +{formatCAD(extra.price)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </fieldset>

                {/* Group 2: Preferred Appointment Window */}
                <fieldset className="rounded-2xl border border-[#ECE6EA] p-6 space-y-4">
                  <legend className="font-display text-xl font-semibold text-[#25232A] px-1">
                    2. Preferred Date &amp; Time Window
                  </legend>
                  <p className="text-xs text-[#77727A]">
                    Your date and time selections are preferences, not guaranteed real-time
                    availability. We confirm exact timing when we contact you.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="book-date"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Preferred Date <span className="text-[#D9364F]">*</span>
                      </label>
                      <input
                        id="book-date"
                        type="date"
                        min={todayIso}
                        required
                        value={bookingDraft.preferredDate}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ preferredDate: e.target.value });
                        }}
                        className={`h-11 w-full rounded-lg border bg-white px-3 text-sm tabular-nums ${
                          fieldErrors.preferredDate ? 'border-[#D9364F]' : 'border-[#ECE6EA]'
                        }`}
                      />
                      {fieldErrors.preferredDate && (
                        <p className="mt-1 text-xs text-[#D9364F]">{fieldErrors.preferredDate}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="book-time"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Preferred Time Window <span className="text-[#D9364F]">*</span>
                      </label>
                      <select
                        id="book-time"
                        value={bookingDraft.preferredTimeWindow}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ preferredTimeWindow: e.target.value });
                        }}
                        className="h-11 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                      >
                        {TIME_WINDOWS.map((win) => (
                          <option key={win} value={win}>
                            {win}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </fieldset>

                {/* Group 3: Contact Details */}
                <fieldset className="rounded-2xl border border-[#ECE6EA] p-6 space-y-4">
                  <legend className="font-display text-xl font-semibold text-[#25232A] px-1">
                    3. Your Contact Details
                  </legend>
                  <p className="text-xs text-[#77727A]">
                    No full street address is required right now; we collect your exact address once
                    we contact you to confirm availability.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="book-name"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Full Name <span className="text-[#D9364F]">*</span>
                      </label>
                      <input
                        id="book-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Jordan Taylor"
                        value={bookingDraft.fullName}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ fullName: e.target.value });
                        }}
                        className={`h-11 w-full rounded-lg border bg-white px-3.5 text-sm ${
                          fieldErrors.fullName ? 'border-[#D9364F]' : 'border-[#ECE6EA]'
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-xs text-[#D9364F]">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="book-email"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Email Address <span className="text-[#D9364F]">*</span>
                      </label>
                      <input
                        id="book-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={bookingDraft.email}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ email: e.target.value });
                        }}
                        className={`h-11 w-full rounded-lg border bg-white px-3.5 text-sm ${
                          fieldErrors.email ? 'border-[#D9364F]' : 'border-[#ECE6EA]'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-[#D9364F]">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="book-phone"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Telephone Number <span className="text-[#D9364F]">*</span>
                      </label>
                      <input
                        id="book-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="(416) 555-0123"
                        value={bookingDraft.phone}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ phone: e.target.value });
                        }}
                        className={`h-11 w-full rounded-lg border bg-white px-3.5 text-sm tabular-nums ${
                          fieldErrors.phone ? 'border-[#D9364F]' : 'border-[#ECE6EA]'
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs text-[#D9364F]">{fieldErrors.phone}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="book-notes"
                        className="block text-sm font-semibold text-[#25232A] mb-1.5"
                      >
                        Additional Instructions or Special Requests (Optional)
                      </label>
                      <textarea
                        id="book-notes"
                        rows={4}
                        placeholder="Mention pets, condo concierge/parking notes, priority rooms, or specialty stone/wood surfaces..."
                        value={bookingDraft.additionalInstructions}
                        onChange={(e) => {
                          markStarted();
                          updateBookingDraft({ additionalInstructions: e.target.value });
                        }}
                        className="w-full rounded-lg border border-[#ECE6EA] bg-white p-3.5 text-sm"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Privacy Disclosure (Unbundled per PIPEDA / PRD Section 14.2) */}
                <div className="rounded-xl border border-[#ECE6EA] bg-[#FFF3F7]/50 p-5 space-y-3">
                  <label className="flex items-start gap-3 text-sm text-[#25232A] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#D9364F]"
                    />
                    <span className="leading-relaxed">
                      I understand that this form submits a non-binding cleaning request (not a
                      confirmed appointment) and that my details will be used solely to review my
                      request, prepare a quote, and coordinate service in accordance with the{' '}
                      <Link
                        to="/privacy-policy"
                        className="font-semibold text-[#D9364F] underline underline-offset-2"
                      >
                        Privacy Policy
                      </Link>
                      . Submitting this request does not opt me into marketing emails.{' '}
                      <span className="text-[#D9364F]">*</span>
                    </span>
                  </label>
                  {fieldErrors.privacyAccepted && (
                    <p className="text-xs text-[#D9364F]">{fieldErrors.privacyAccepted}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[#D9364F] px-8 py-4 text-sm font-semibold text-white hover:bg-[#BD2840] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? 'Submitting Your Request...' : 'Submit Cleaning Request'}
                </button>
              </div>

              {/* Right Sticky Summary Column */}
              <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
                <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-6 sm:p-7">
                  <p className="text-xs font-semibold text-[#D9364F]">Live Estimate Summary (CAD)</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-[#25232A] tabular-nums">
                    {formatCAD(estimate.low)} – {formatCAD(estimate.high)}
                    <span className="ml-1.5 font-sans text-xs font-normal text-[#77727A]">
                      CAD / visit
                    </span>
                  </p>
                  <p className="mt-2 text-xs text-[#77727A]">
                    {estimate.serviceLabel} &middot; {estimate.propertyLabel} &middot;{' '}
                    {estimate.frequencyLabel}
                  </p>

                  <div className="mt-5 border-t border-[#F2D5E0] pt-4 space-y-2 text-sm">
                    {estimate.breakdown.map((row) => (
                      <div key={row.label} className="flex items-start justify-between gap-3">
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

                  <p className="mt-5 border-t border-[#F2D5E0] pt-4 text-xs leading-relaxed text-[#77727A]">
                    {estimate.disclaimer}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#ECE6EA] bg-white p-6 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#25232A]">
                    <ShieldCheck className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                    <span>What happens next?</span>
                  </div>
                  <ol className="space-y-2 text-xs leading-relaxed text-[#77727A] list-decimal list-inside">
                    <li>You receive an immediate request acknowledgement summary.</li>
                    <li>We contact you to verify your space, collect your address, and check availability.</li>
                    <li>We confirm your final flat CAD price and applicable payment terms.</li>
                    <li>Your appointment is scheduled only after you accept.</li>
                  </ol>
                  <div className="border-t border-[#ECE6EA] pt-4 space-y-2 text-xs">
                    <p className="font-semibold text-[#25232A]">Prefer to talk directly?</p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={`tel:${config.phoneHref}`}
                        onClick={() => trackEvent('phone_click', { placement: 'booking_sidebar' })}
                        className="inline-flex items-center gap-1.5 font-medium text-[#D9364F] hover:underline tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{config.phoneDisplay}</span>
                      </a>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('whatsapp_click', { placement: 'booking_sidebar' })}
                        className="inline-flex items-center gap-1.5 font-medium text-[#D9364F] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${config.email}`}
                        onClick={() => trackEvent('email_click', { placement: 'booking_sidebar' })}
                        className="inline-flex items-center gap-1.5 font-medium text-[#D9364F] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Email</span>
                      </a>
                    </div>
                  </div>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
};
