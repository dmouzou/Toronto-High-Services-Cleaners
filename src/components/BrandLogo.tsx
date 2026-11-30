import React from 'react';

interface BrandLogoProps {
  variant?: 'on-white' | 'on-pink';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'on-white',
  compact = false,
}) => {
  const isOnPink = variant === 'on-pink';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={isOnPink ? '#FFFFFF' : '#E85D91'}
        />
        <path
          d="M18 7.5L21 15L28.5 18L21 21L18 28.5L15 21L7.5 18L15 15L18 7.5Z"
          fill={isOnPink ? '#E85D91' : '#FFFFFF'}
        />
        <circle cx="26.5" cy="9.5" r="2.4" fill="#D9364F" />
      </svg>
      <span
        className={`font-display font-semibold tracking-tight leading-none ${
          compact ? 'text-[17px]' : 'text-[18px] sm:text-[19px]'
        } ${isOnPink ? 'text-white' : 'text-[#25232A]'}`}
      >
        Toronto High Service{' '}
        <span className={isOnPink ? 'text-[#FFF3F7]' : 'text-[#D9364F]'}>Cleaners</span>
      </span>
    </span>
  );
};
