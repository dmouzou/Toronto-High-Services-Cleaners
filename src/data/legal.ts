export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDoc {
  slug: 'privacy-policy' | 'terms-and-conditions' | 'cancellation-policy' | 'satisfaction-guarantee';
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export const DEFAULT_SATISFACTION_GUARANTEE_SUMMARY =
  'If you notice an issue with a completed cleaning, please notify Toronto High Service Cleaners within 24 hours of service completion. We will review your report promptly and work with you to determine an appropriate resolution. Final guarantee terms are confirmed before booking; automatic refunds or compensation are not promised outside confirmed terms.';

export const DEFAULT_CANCELLATION_POLICY_SUMMARY =
  'Because cleaning schedules are coordinated specifically for your confirmed appointment window, please contact us as early as possible if you need to reschedule or cancel. Any applicable notice window or fee terms will be clearly communicated alongside your final confirmed quote before you accept your booking.';

export function getLegalDocs(overrides?: {
  businessName: string;
  email: string;
  phone: string;
  guaranteeWording: string;
  cancellationWording: string;
}): Record<LegalDoc['slug'], LegalDoc> {
  const businessName = overrides?.businessName || 'Toronto High Service Cleaners';
  const email = overrides?.email || 'hello@torontohighservicecleaners.ca';
  const phone = overrides?.phone || '(416) 555-0194';
  const guaranteeWording = overrides?.guaranteeWording || DEFAULT_SATISFACTION_GUARANTEE_SUMMARY;
  const cancellationWording = overrides?.cancellationWording || DEFAULT_CANCELLATION_POLICY_SUMMARY;

  return {
    'privacy-policy': {
      slug: 'privacy-policy',
      title: 'Privacy Policy',
      subtitle: 'How we collect, use, protect, and retain personal information in alignment with Canadian and Ontario privacy principles (including PIPEDA).',
      lastUpdated: 'March 2026 (Draft for legal review before commercial launch)',
      sections: [
        {
          heading: '1. Information We Collect',
          paragraphs: [
            `When you submit a cleaning request or enquiry to ${businessName}, we collect only the personal information reasonably needed to review your request, prepare a quote, and coordinate your appointment.`,
          ],
          bullets: [
            'Contact details: full name, email address, and telephone number.',
            'Property & service details: property type, bedrooms, bathrooms, approximate square footage, requested service, extras, preferred date/time window, and optional instructions.',
            'Full property address and access details: collected only during direct follow-up when confirming an appointment, not required in the initial website request form.',
            'Basic website analytics interactions (where consent applies) to improve usability and service coverage.',
          ],
        },
        {
          heading: '2. Why We Collect & How We Use Information',
          paragraphs: ['We use your information strictly to:'],
          bullets: [
            'Review your cleaning requirements and prepare an accurate final quote.',
            'Contact you by phone, email, or WhatsApp regarding your request.',
            'Check provider availability and coordinate service fulfilment once you approve the final terms.',
            'Respond to follow-up enquiries, scheduling adjustments, or service-quality reports.',
          ],
        },
        {
          heading: '3. Consent & No Bundled Marketing',
          paragraphs: [
            'Submitting a cleaning request or contact enquiry does not enroll you in unrelated promotional newsletters. Any future marketing communication would require separate, explicit opt-in consent.',
          ],
        },
        {
          heading: '4. Sharing Information for Fulfilment',
          paragraphs: [
            'We do not sell your personal information. To fulfil a confirmed cleaning appointment, necessary booking details (such as service scope, confirmed schedule, access instructions, and property address once collected) are shared solely with the assigned cleaning provider and essential communication infrastructure required to deliver the service.',
          ],
        },
        {
          heading: '5. Retention & Safeguards',
          paragraphs: [
            'We retain enquiry and booking records only as long as reasonably necessary to manage customer communications, service records, and applicable Canadian record-keeping obligations, using administrative and technical safeguards to protect personal details.',
          ],
        },
        {
          heading: '6. Access, Correction & Privacy Requests',
          paragraphs: [
            `In accordance with applicable Canadian privacy legislation (including PIPEDA), you may request access to, correction of, or deletion of personal information we hold about you, subject to legal retention requirements. Contact our privacy desk at ${email} or ${phone}.`,
          ],
        },
      ],
    },
    'terms-and-conditions': {
      slug: 'terms-and-conditions',
      title: 'Terms & Conditions',
      subtitle: 'Clear terms describing our request-to-confirmation booking workflow, indicative estimates, and service arrangements.',
      lastUpdated: 'March 2026 (Draft for legal review before commercial launch)',
      sections: [
        {
          heading: '1. Booking Requests & Confirmation',
          paragraphs: [
            `Submitting a form on the ${businessName} website sends a cleaning request; it does not create an automatically confirmed appointment. After receiving your request, we contact you to verify property details, check availability, and provide your final quote and applicable payment arrangements.`,
            'An appointment is confirmed only after both parties explicitly agree on the final service scope, date/time window, pricing, and payment terms.',
          ],
        },
        {
          heading: '2. Indicative Pricing & Final Quotes',
          paragraphs: [
            'All dollar figures shown in our online pricing calculator and on service pages are indicative estimates in Canadian Dollars (CAD). Final pricing depends on verified property size, condition, selected extras, and scope suitability.',
          ],
        },
        {
          heading: '3. Service Scope & Exclusions',
          paragraphs: [
            'Cleaning providers bring their own standard cleaning supplies and equipment. Excluded services, including senior personal care, decluttering and home organisation, industrial cleaning, and unapproved specialist restoration (biohazard, mould, flood/fire), are outside our scope.',
            'We reserve the right to decline any request for which suitable provider availability or safe working conditions cannot be confirmed.',
          ],
        },
        {
          heading: '4. Access, Utilities & Preparation',
          paragraphs: [
            'For confirmed appointments, customers agree to provide safe property access, active running water and electricity, and accurate building/parking notes.',
          ],
        },
        {
          heading: '5. Payment Arrangements',
          paragraphs: [
            'Online payment processing is not taken on this website. Applicable payment methods and timing are communicated clearly before you accept a confirmed appointment.',
          ],
        },
      ],
    },
    'cancellation-policy': {
      slug: 'cancellation-policy',
      title: 'Cancellation Policy',
      subtitle: 'Rescheduling and cancellation guidance for confirmed cleaning appointments.',
      lastUpdated: 'March 2026 (Policy terms subject to final commercial confirmation)',
      sections: [
        {
          heading: '1. Before Confirmation',
          paragraphs: [
            'Because submitting an online cleaning request is non-binding, you may withdraw or modify an unconfirmed request at any time at no cost simply by letting us know when we follow up.',
          ],
        },
        {
          heading: '2. Confirmed Appointments',
          paragraphs: [cancellationWording],
        },
        {
          heading: '3. How to Request a Change or Cancellation',
          paragraphs: [
            `To reschedule or cancel a confirmed cleaning, please reach us as soon as possible by phone at ${phone} or email at ${email}. Early notice allows us to adjust schedules smoothly and offer your preferred alternative window.`,
          ],
        },
      ],
    },
    'satisfaction-guarantee': {
      slug: 'satisfaction-guarantee',
      title: 'Satisfaction Guarantee',
      subtitle: 'Our transparent approach to addressing service concerns after a completed appointment.',
      lastUpdated: 'March 2026 (Proposed policy; final commercial wording confirmed at booking)',
      sections: [
        {
          heading: '1. Our Commitment to Careful Follow-Through',
          paragraphs: [guaranteeWording],
        },
        {
          heading: '2. How to Report a Service Issue (Within 24 Hours)',
          paragraphs: ['If any included checklist task was missed or did not meet the agreed scope:'],
          bullets: [
            `Contact us within 24 hours of appointment completion by emailing ${email} or calling ${phone}.`,
            'Share a brief description (and photos if helpful) of the specific area of concern.',
            'Our team will review your report promptly against the confirmed cleaning checklist and communicate an appropriate resolution.',
          ],
        },
        {
          heading: '3. Important Scope Note',
          paragraphs: [
            'Resolutions apply to tasks within the agreed service scope and confirmed extras. Pre-existing wear, permanent surface staining, or excluded tasks outside the confirmed quote are evaluated fairly on a case-by-case basis. Exact policy terms are always shared clearly before booking confirmation.',
          ],
        },
      ],
    },
  };
}
