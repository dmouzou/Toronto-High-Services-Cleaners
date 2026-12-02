import {
  calculateEstimate,
  formatCAD,
  type CleaningFrequency,
  type CleaningType,
  type PricingConfig,
  type PropertyType,
} from '../shared/pricing';

export interface EmailPreviewPayload {
  to: string;
  subject: string;
  sentAt: string;
  bodyLines: string[];
}

export interface BookingResponse {
  ok: boolean;
  referenceId: string;
  submittedAt: string;
  deliveryMode: 'preview' | 'smtp-ready' | 'formspree';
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

export interface BookingSubmissionInput {
  fullName: string;
  email: string;
  phone: string;
  area: string;
  propertyType: PropertyType;
  cleaningType: CleaningType;
  frequency: CleaningFrequency;
  sqFtTierId: string;
  customSqFt?: number;
  bedrooms: number;
  bathrooms: number;
  selectedExtras: string[];
  preferredDate: string;
  preferredTimeWindow: string;
  additionalInstructions: string;
  privacyAccepted: boolean;
  website: string;
  businessPhone: string;
  businessEmail: string;
}

export interface ContactSubmissionInput {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  privacyAccepted: boolean;
  companyWebsite: string;
  businessEmail: string;
}

export interface ContactResponse {
  ok: boolean;
  referenceId: string;
  sentAt?: string;
  deliveryMode?: 'preview' | 'formspree' | 'api';
  confirmationMessage: string;
  emailPreview?: EmailPreviewPayload;
}

export class FormSubmissionError extends Error {
  fieldErrors?: Record<string, string>;

  constructor(message: string, fieldErrors?: Record<string, string>) {
    super(message);
    this.name = 'FormSubmissionError';
    this.fieldErrors = fieldErrors;
  }
}

const STATIC_HOSTING = import.meta.env.VITE_STATIC_HOSTING === 'true';
const FORMSPREE_BOOKING_URL = (import.meta.env.VITE_FORMSPREE_BOOKING_URL || '').trim();
const FORMSPREE_CONTACT_URL = (import.meta.env.VITE_FORMSPREE_CONTACT_URL || '').trim();

function sanitizeText(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function buildBookingResult(
  input: BookingSubmissionInput,
  pricing: PricingConfig,
  deliveryMode: BookingResponse['deliveryMode']
): BookingResponse {
  const fullName = sanitizeText(input.fullName, 120);
  const email = sanitizeText(input.email, 160);
  const phone = sanitizeText(input.phone, 40);
  const area = sanitizeText(input.area, 80);
  const preferredDate = sanitizeText(input.preferredDate, 30);
  const preferredTimeWindow = sanitizeText(input.preferredTimeWindow, 60);
  const additionalInstructions = sanitizeText(input.additionalInstructions, 1200);
  const businessPhone = sanitizeText(input.businessPhone, 40) || '(416) 555-0194';
  const businessEmail = sanitizeText(input.businessEmail, 160) || 'hello@torontohighservicecleaners.ca';

  const estimate = calculateEstimate(
    {
      propertyType: input.propertyType,
      bedrooms: input.bedrooms,
      bathrooms: input.bathrooms,
      sqFtTierId: input.sqFtTierId || '700-1100',
      customSqFt: input.customSqFt,
      cleaningType: input.cleaningType,
      frequency: input.frequency,
      selectedExtras: input.selectedExtras,
    },
    pricing
  );

  const submittedAt = new Date().toISOString();
  const referenceId = `THSC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const estimateRange = `${formatCAD(estimate.low)} – ${formatCAD(estimate.high)} CAD`;
  const extrasText =
    estimate.selectedExtraLabels.length > 0 ? estimate.selectedExtraLabels.join(', ') : 'None selected';

  const internalEmail: EmailPreviewPayload = {
    to: businessEmail,
    subject: `[New Cleaning Request ${referenceId}] ${estimate.serviceLabel} - ${fullName}`,
    sentAt: submittedAt,
    bodyLines: [
      `Reference ID: ${referenceId}`,
      `Submitted At (UTC): ${submittedAt}`,
      '',
      'CUSTOMER DETAILS',
      `Full Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      area ? `GTA Area / Neighbourhood: ${area}` : 'GTA Area / Neighbourhood: Not specified (collect on follow-up)',
      '',
      'REQUESTED SERVICE & PROPERTY',
      `Service Type: ${estimate.serviceLabel}`,
      `Property Type: ${estimate.propertyLabel}`,
      input.propertyType === 'small-office'
        ? 'Bedrooms: Not applicable (Commercial/Office)'
        : `Bedrooms: ${input.bedrooms}`,
      `Bathrooms: ${input.bathrooms}`,
      `Approximate Size: ${estimate.sqFtLabel}`,
      `Frequency: ${estimate.frequencyLabel}`,
      `Additional Requirements / Extras: ${extrasText}`,
      '',
      'PREFERRED SCHEDULE (SUBJECT TO CONFIRMATION)',
      `Preferred Date: ${preferredDate}`,
      `Preferred Time Window: ${preferredTimeWindow}`,
      '',
      'INDICATIVE ESTIMATE SHOWN TO CUSTOMER',
      `Estimated Range: ${estimateRange}`,
      '',
      'ADDITIONAL INSTRUCTIONS',
      additionalInstructions || 'None provided.',
      '',
      'NEXT STEP: Contact customer to verify details, collect full street address, check provider availability, and share final confirmed quote & payment terms.',
    ],
  };

  const customerEmail: EmailPreviewPayload = {
    to: email,
    subject: `We received your cleaning request (${referenceId}) - Toronto High Service Cleaners`,
    sentAt: submittedAt,
    bodyLines: [
      `Hi ${fullName},`,
      '',
      'Thank you for your cleaning request with Toronto High Service Cleaners!',
      'We have received your details and will contact you to verify your requirements, confirm availability, and provide your final quote.',
      '',
      'IMPORTANT: This submission is a booking request, not a confirmed appointment. No payment is required now, and your appointment is only confirmed once we have agreed on final pricing, payment terms, and scheduling.',
      '',
      'SUMMARY OF YOUR REQUEST',
      `Reference ID: ${referenceId}`,
      `Service: ${estimate.serviceLabel}`,
      `Property: ${estimate.propertyLabel}${input.propertyType === 'small-office' ? '' : ` · ${input.bedrooms} bed`}, ${input.bathrooms} bath (${estimate.sqFtLabel})`,
      `Frequency: ${estimate.frequencyLabel}`,
      `Optional Extras: ${extrasText}`,
      `Preferred Date & Window: ${preferredDate} (${preferredTimeWindow})`,
      `Indicative Estimate: ${estimateRange}`,
      additionalInstructions ? `Your Notes: ${additionalInstructions}` : '',
      '',
      'Need to adjust your request? Reach our Toronto coordination team:',
      `Phone: ${businessPhone}`,
      `Email: ${businessEmail}`,
      '',
      'Warm regards,',
      'Toronto High Service Cleaners',
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === '')),
  };

  return {
    ok: true,
    referenceId,
    submittedAt,
    deliveryMode,
    estimate: {
      low: estimate.low,
      high: estimate.high,
      rangeText: estimateRange,
      disclaimer: estimate.disclaimer,
    },
    confirmationMessage:
      'Thank you for your cleaning request! We have received your details and will contact you to verify your requirements, confirm availability, and provide your final quote. Your appointment is not confirmed until we have agreed on the final details.',
    emails: {
      internal: internalEmail,
      customer: customerEmail,
    },
  };
}

async function postToFormspree(endpoint: string, payload: Record<string, unknown>): Promise<void> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = 'Unable to send your submission right now. Please try again or contact us directly.';
    try {
      const data = (await response.json()) as { error?: string; errors?: Array<{ message?: string }> };
      if (data.error) {
        message = data.error;
      } else if (Array.isArray(data.errors) && data.errors[0]?.message) {
        message = data.errors.map((e) => e.message).filter(Boolean).join(' ');
      }
    } catch {
      // Fall back to default message
    }
    throw new FormSubmissionError(message);
  }
}

export async function submitBookingRequest(
  input: BookingSubmissionInput,
  pricing: PricingConfig
): Promise<BookingResponse> {
  if (sanitizeText(input.website, 100).length > 0) {
    return {
      ok: true,
      referenceId: 'THSC-FILTERED',
      submittedAt: new Date().toISOString(),
      deliveryMode: 'preview',
      confirmationMessage:
        'Thank you for your cleaning request! We have received your details and will contact you to verify your requirements, confirm availability, and provide your final quote. Your appointment is not confirmed until we have agreed on the final details.',
    };
  }

  if (FORMSPREE_BOOKING_URL) {
    const preview = buildBookingResult(input, pricing, 'formspree');
    await postToFormspree(FORMSPREE_BOOKING_URL, {
      _subject: preview.emails?.internal.subject,
      referenceId: preview.referenceId,
      fullName: sanitizeText(input.fullName, 120),
      email: sanitizeText(input.email, 160),
      phone: sanitizeText(input.phone, 40),
      area: sanitizeText(input.area, 80),
      propertyType: input.propertyType,
      cleaningType: input.cleaningType,
      frequency: input.frequency,
      bedrooms: input.bedrooms,
      bathrooms: input.bathrooms,
      sqFtTierId: input.sqFtTierId,
      customSqFt: input.customSqFt ?? '',
      selectedExtras: input.selectedExtras.join(', '),
      preferredDate: input.preferredDate,
      preferredTimeWindow: input.preferredTimeWindow,
      estimateRange: preview.estimate?.rangeText ?? '',
      additionalInstructions: sanitizeText(input.additionalInstructions, 1200),
    });
    return preview;
  }

  if (STATIC_HOSTING) {
    return buildBookingResult(input, pricing, 'preview');
  }

  const response = await fetch('/api/booking-request', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = (await response.json()) as BookingResponse & {
    error?: string;
    fieldErrors?: Record<string, string>;
  };
  if (!response.ok) {
    throw new FormSubmissionError(
      data.error || 'Unable to submit your request right now.',
      data.fieldErrors
    );
  }
  return data;
}

export async function submitContactEnquiry(input: ContactSubmissionInput): Promise<ContactResponse> {
  if (sanitizeText(input.companyWebsite, 100).length > 0) {
    return {
      ok: true,
      referenceId: 'MSG-FILTERED',
      confirmationMessage: 'Thank you for reaching out. Our team will get back to you shortly.',
    };
  }

  const name = sanitizeText(input.name, 120);
  const email = sanitizeText(input.email, 160);
  const phone = sanitizeText(input.phone, 40);
  const topic = sanitizeText(input.topic, 80) || 'General Enquiry';
  const message = sanitizeText(input.message, 2000);

  if (name.length < 2) {
    throw new FormSubmissionError('Please enter your name.', { name: 'Please enter your name.' });
  }
  if (!isValidEmail(email)) {
    throw new FormSubmissionError('Please enter a valid email address.', {
      email: 'Please enter a valid email address.',
    });
  }
  if (phone && !isValidPhone(phone)) {
    throw new FormSubmissionError('Please enter a valid 10-digit phone number or leave blank.', {
      phone: 'Please enter a valid phone number or leave blank.',
    });
  }
  if (message.length < 10) {
    throw new FormSubmissionError('Please share a brief message (at least 10 characters).', {
      message: 'Please share a brief message (at least 10 characters).',
    });
  }
  if (!input.privacyAccepted) {
    throw new FormSubmissionError('Please acknowledge our privacy notice before sending.', {
      privacyAccepted: 'Please acknowledge our privacy notice before sending.',
    });
  }

  const sentAt = new Date().toISOString();
  const referenceId = `MSG-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const businessEmail = sanitizeText(input.businessEmail, 160) || 'hello@torontohighservicecleaners.ca';
  const emailPreview: EmailPreviewPayload = {
    to: businessEmail,
    subject: `[Website Enquiry ${referenceId}] ${topic} - ${name}`,
    sentAt,
    bodyLines: [
      `Reference: ${referenceId}`,
      `From: ${name} <${email}>`,
      phone ? `Phone: ${phone}` : 'Phone: Not provided',
      `Topic: ${topic}`,
      '',
      'Message:',
      message,
    ],
  };

  if (FORMSPREE_CONTACT_URL) {
    await postToFormspree(FORMSPREE_CONTACT_URL, {
      _subject: emailPreview.subject,
      referenceId,
      name,
      email,
      phone,
      topic,
      message,
    });
    return {
      ok: true,
      referenceId,
      sentAt,
      deliveryMode: 'formspree',
      confirmationMessage:
        'Thank you for contacting Toronto High Service Cleaners! We have received your message and will respond during business hours.',
      emailPreview,
    };
  }

  if (STATIC_HOSTING) {
    return {
      ok: true,
      referenceId,
      sentAt,
      deliveryMode: 'preview',
      confirmationMessage:
        'Thank you for contacting Toronto High Service Cleaners! We have received your message and will respond during business hours.',
      emailPreview,
    };
  }

  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      email,
      phone,
      topic,
      message,
      privacyAccepted: input.privacyAccepted,
      companyWebsite: input.companyWebsite,
    }),
  });
  const data = (await res.json()) as ContactResponse & { error?: string };
  if (!res.ok) {
    throw new FormSubmissionError(data.error || 'Please check all required fields and try again.');
  }
  return data;
}
