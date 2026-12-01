import React from 'react';

interface BrandMarkProps {
  variant?: 'on-white' | 'on-pink';
  size?: number;
  className?: string;
}

/**
 * Bold architectural "Toronto Spire & Prism Crest" monogram.
 * Combines a chamfered obsidian shield, a precision crimson/rose prism facet,
 * and a stylized negative-space Toronto spire forming an abstract geometric "T".
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'on-white',
  size = 38,
  className = '',
}) => {
  const isOnPink = variant === 'on-pink';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Chamfered architectural crest silhouette */}
      <path
        d="M8 2H31L42 13V36L36 42H8L2 36V8L8 2Z"
        fill={isOnPink ? '#FFFFFF' : '#1B1922'}
      />

      {/* Bold lower-right crimson facet cut */}
      <path
        d="M42 19V36L36 42H19L42 19Z"
        fill={isOnPink ? '#FFF3F7' : '#D9364F'}
      />

      {/* Precision rose-pink highlight bevel at top-right chamfer */}
      <path
        d="M31 2L42 13H31V2Z"
        fill={isOnPink ? '#D9364F' : '#E85D91'}
      />

      {/* Architectural "T" top crossbar (clean horizon beam) */}
      <path
        d="M10 13.5H28.5L26 17.5H10V13.5Z"
        fill={isOnPink ? '#1B1922' : '#FFFFFF'}
      />

      {/* Stylized Toronto CN Spire rising cleanly from base to observation pod */}
      <path
        d="M19.25 7.5L21 12.2H17.5L19.25 7.5Z"
        fill={isOnPink ? '#D9364F' : '#E85D91'}
      />
      <path
        d="M17.3 18.8H21.2L22.6 34.5H15.9L17.3 18.8Z"
        fill={isOnPink ? '#1B1922' : '#FFFFFF'}
      />

      {/* Precision refractive diamond glint on the crimson facet */}
      <path
        d="M31.5 24L33.4 28.1L37.5 30L33.4 31.9L31.5 36L29.6 31.9L25.5 30L29.6 28.1L31.5 24Z"
        fill={isOnPink ? '#D9364F' : '#FFFFFF'}
      />
    </svg>
  );
};

interface BrandLogoProps {
  variant?: 'on-white' | 'on-pink';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'on-white',
  compact = false,
}) => {
  const isOnPink = variant === 'on-pink';

  if (compact) {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
        <BrandMark variant={variant} size={32} />
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[14px] font-bold tracking-[-0.02em] uppercase ${
              isOnPink ? 'text-white' : 'text-[#1B1922]'
            }`}
          >
            Toronto{' '}
            <span className={isOnPink ? 'text-[#FFF3F7]' : 'text-[#D9364F]'}>
              High Service
            </span>
          </span>
          <span
            className={`mt-1 text-[9.5px] font-semibold tracking-[0.22em] uppercase ${
              isOnPink ? 'text-white/85' : 'text-[#77727A]'
            }`}
          >
            Cleaners &middot; GTA
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <BrandMark variant={variant} size={38} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] sm:text-[16px] font-bold tracking-[-0.025em] uppercase ${
            isOnPink ? 'text-white' : 'text-[#1B1922]'
          }`}
        >
          Toronto{' '}
          <span className={isOnPink ? 'text-[#FFF3F7]' : 'text-[#D9364F]'}>
            High Service
          </span>
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span
            className={`text-[10px] font-semibold tracking-[0.24em] uppercase ${
              isOnPink ? 'text-white/90' : 'text-[#77727A]'
            }`}
          >
            Cleaners
          </span>
          <span
            className={`inline-block h-1 w-1 rotate-45 ${
              isOnPink ? 'bg-[#FFF3F7]' : 'bg-[#E85D91]'
            }`}
            aria-hidden="true"
          />
          <span
            className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${
              isOnPink ? 'text-white/80' : 'text-[#77727A]'
            }`}
          >
            GTA
          </span>
        </span>
      </span>
    </span>
  );
};
