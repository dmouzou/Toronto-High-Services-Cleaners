import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONFIG, type SiteConfig } from '../data/siteConfig';
import type { PricingInput } from '../shared/pricing';

const CONFIG_STORAGE_KEY = 'thsc_site_config_v1';
const DRAFT_STORAGE_KEY = 'thsc_booking_draft_v1';

export interface BookingDraft extends PricingInput {
  area: string;
  preferredDate: string;
  preferredTimeWindow: string;
  fullName: string;
  email: string;
  phone: string;
  additionalInstructions: string;
}

export const DEFAULT_BOOKING_DRAFT: BookingDraft = {
  propertyType: 'condo',
  bedrooms: 2,
  bathrooms: 1,
  sqFtTierId: '700-1100',
  customSqFt: undefined,
  cleaningType: 'standard',
  frequency: 'biweekly',
  selectedExtras: [],
  area: 'Toronto',
  preferredDate: '',
  preferredTimeWindow: 'Morning (9:00 AM – 12:00 PM)',
  fullName: '',
  email: '',
  phone: '',
  additionalInstructions: '',
};

interface SiteContextValue {
  config: SiteConfig;
  updateConfig: (updater: (prev: SiteConfig) => SiteConfig) => void;
  resetConfig: () => void;
  bookingDraft: BookingDraft;
  updateBookingDraft: (patch: Partial<BookingDraft>) => void;
  resetBookingDraft: () => void;
  isManagerOpen: boolean;
  setManagerOpen: (open: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function loadStoredConfig(): SiteConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      pricing: {
        ...DEFAULT_SITE_CONFIG.pricing,
        ...(parsed.pricing || {}),
        propertyBasePrices: {
          ...DEFAULT_SITE_CONFIG.pricing.propertyBasePrices,
          ...(parsed.pricing?.propertyBasePrices || {}),
        },
        cleaningTypeMultipliers: {
          ...DEFAULT_SITE_CONFIG.pricing.cleaningTypeMultipliers,
          ...(parsed.pricing?.cleaningTypeMultipliers || {}),
        },
        frequencyDiscounts: {
          ...DEFAULT_SITE_CONFIG.pricing.frequencyDiscounts,
          ...(parsed.pricing?.frequencyDiscounts || {}),
        },
      },
      enabledServices: {
        ...DEFAULT_SITE_CONFIG.enabledServices,
        ...(parsed.enabledServices || {}),
      },
      enabledLocations: {
        ...DEFAULT_SITE_CONFIG.enabledLocations,
        ...(parsed.enabledLocations || {}),
      },
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function loadStoredDraft(): BookingDraft {
  if (typeof window === 'undefined') return DEFAULT_BOOKING_DRAFT;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_BOOKING_DRAFT;
    return { ...DEFAULT_BOOKING_DRAFT, ...(JSON.parse(raw) as Partial<BookingDraft>) };
  } catch {
    return DEFAULT_BOOKING_DRAFT;
  }
}

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SiteConfig>(loadStoredConfig);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>(loadStoredDraft);
  const [isManagerOpen, setManagerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [config]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(bookingDraft));
    } catch {
      // Ignore storage errors gracefully
    }
  }, [bookingDraft]);

  const updateConfig = useCallback((updater: (prev: SiteConfig) => SiteConfig) => {
    setConfig((prev) => updater(prev));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      window.localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const updateBookingDraft = useCallback((patch: Partial<BookingDraft>) => {
    setBookingDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetBookingDraft = useCallback(() => {
    setBookingDraft(DEFAULT_BOOKING_DRAFT);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        config,
        updateConfig,
        resetConfig,
        bookingDraft,
        updateBookingDraft,
        resetBookingDraft,
        isManagerOpen,
        setManagerOpen,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
