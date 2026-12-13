import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export type AdVariant = 'leaderboard' | 'rectangle' | 'infeed';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  variant: AdVariant;
  slotId?: string;
  dismissible?: boolean;
}

const ADSENSE_CLIENT =
  (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined)?.trim() || '';

export const AdSlot: React.FC<AdSlotProps> = ({
  variant,
  slotId = '0000000000',
  dismissible = false,
}) => {
  const [dismissed, setDismissed] = useState(false);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!ADSENSE_CLIENT || pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Ignore AdSense initialization errors in preview
    }
  }, []);

  if (dismissed) return null;

  const sizeMeta =
    variant === 'leaderboard'
      ? {
          containerClass: 'min-h-[90px] w-full',
          label: 'Advertisement',
          hint: 'Google AdSense · 728×90 Leaderboard',
          format: 'horizontal',
        }
      : variant === 'rectangle'
        ? {
            containerClass: 'min-h-[250px] w-full',
            label: 'Advertisement',
            hint: 'Google AdSense · 300×250 Display',
            format: 'rectangle',
          }
        : {
            containerClass: 'min-h-[100px] w-full',
            label: 'Advertisement',
            hint: 'Google AdSense · Responsive Unit',
            format: 'auto',
          };

  return (
    <div
      aria-label="Advertisement"
      className={`relative bg-[#F1F2F4] border border-neutral-200/80 rounded flex items-center justify-center text-center overflow-hidden ${sizeMeta.containerClass}`}
    >
      {ADSENSE_CLIENT ? (
        <ins
          className="adsbygoogle block w-full h-full"
          style={{ display: 'block' }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          data-ad-format={sizeMeta.format}
          data-full-width-responsive="true"
        />
      ) : (
        <div className="px-4 py-3 select-none">
          <div className="text-xs font-medium text-neutral-500">
            {sizeMeta.label}
          </div>
          <div className="text-[11px] text-neutral-400 mt-0.5 font-mono-tabular">
            {sizeMeta.hint}
          </div>
        </div>
      )}

      {dismissible && (
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close advertisement"
          className="absolute top-1.5 right-1.5 p-1 text-neutral-500 hover:text-neutral-800 bg-neutral-200/80 hover:bg-neutral-300/80 rounded transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
