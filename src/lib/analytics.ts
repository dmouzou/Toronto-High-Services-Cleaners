export type AnalyticsEventName =
  | 'calculator_estimate_updated'
  | 'calculator_proceed_to_book'
  | 'booking_form_started'
  | 'booking_form_submitted'
  | 'contact_form_submitted'
  | 'phone_click'
  | 'whatsapp_click'
  | 'email_click'
  | 'service_page_view'
  | 'location_page_view'
  | 'blog_article_view'
  | 'checklist_pdf_download'
  | 'first_visit_contact_dialog_shown'
  | 'first_visit_contact_dialog_dismissed'
  | 'first_visit_contact_dialog_cta';

export interface AnalyticsEventRecord {
  name: AnalyticsEventName;
  payload: Record<string, string | number | boolean>;
  timestamp: string;
}

const COOKIE_CONSENT_KEY = 'thsc_cookie_consent_v1';
const recentEvents: AnalyticsEventRecord[] = [];

declare global {
  interface Window {
    gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
  }
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { analytics?: boolean };
    return parsed.analytics === true;
  } catch {
    return false;
  }
}

export function trackEvent(
  name: AnalyticsEventName,
  payload: Record<string, string | number | boolean> = {}
): void {
  if (!hasAnalyticsConsent()) {
    return;
  }
  const record: AnalyticsEventRecord = {
    name,
    payload,
    timestamp: new Date().toISOString(),
  };
  recentEvents.unshift(record);
  if (recentEvents.length > 50) {
    recentEvents.pop();
  }
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, payload);
  }
}

export function getRecentAnalyticsEvents(): AnalyticsEventRecord[] {
  return [...recentEvents];
}
