import React, { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { Link } from '../lib/router';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Toronto High Service Cleaners',
  eager = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF3F7] via-[#FCE6EE] to-[#F8D8E5] text-[#25232A] p-6 text-center ${className}`}
      >
        <span className="font-display text-lg font-semibold text-[#25232A]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#77727A]">Greater Toronto Area</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export interface BreadcrumbEntry {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbEntry[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex flex-wrap items-center gap-2 text-xs text-[#77727A]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
            {idx > 0 && <span aria-hidden="true">/</span>}
            {isLast || !item.to ? (
              <span className="text-[#25232A] font-medium">{item.label}</span>
            ) : (
              <Link to={item.to} className="hover:text-[#D9364F] transition-colors">
                {item.label}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export const FaqAccordion: React.FC<{
  items: { question: string; answer: string }[];
}> = ({ items }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#ECE6EA] border-y border-[#ECE6EA]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={`${item.question}-${idx}`} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 text-left group cursor-pointer"
            >
              <span className="font-display text-lg font-medium text-[#25232A] group-hover:text-[#D9364F] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#E85D91] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#77727A]">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const RatingStars: React.FC<{ rating: number }> = ({ rating }) => (
  <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star
        key={n}
        className={`h-4 w-4 ${
          n <= rating ? 'fill-[#E85D91] text-[#E85D91]' : 'text-[#E3DCE1]'
        }`}
        aria-hidden="true"
      />
    ))}
  </span>
);
