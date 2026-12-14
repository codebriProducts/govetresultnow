import React from 'react';

interface BrandMarkProps {
  inverted?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ inverted = false }) => (
  <span className="inline-flex items-center gap-2.5 select-none">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 28"
      aria-hidden="true"
      className="w-7 h-7 shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="6"
        fill={inverted ? '#271E17' : '#1C1510'}
        stroke={inverted ? '#D9632B' : '#1C1510'}
        strokeWidth="1.5"
      />
      <path
        d="M8.5 8.5h8.2l2.8 2.8v8.2H8.5v-11z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M11 13h6M11 16.2h4"
        stroke="#FDBA74"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="17.5" y="17.5" width="5" height="5" rx="1.5" fill="#D9632B" />
    </svg>
    <span className="inline-flex items-baseline tracking-tight text-[17px] leading-none">
      <span
        className={`font-bold ${
          inverted ? 'text-[var(--hero-text)]' : 'text-[var(--text)]'
        }`}
      >
        GovResult
      </span>
      <span
        className={`font-semibold ${
          inverted ? 'text-[#FDBA74]' : 'text-[var(--accent)]'
        }`}
      >
        Now
      </span>
    </span>
  </span>
);
