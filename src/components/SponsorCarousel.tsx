import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';

interface SponsorItem {
  id: string;
  sponsorName: string;
  headline: string;
  subline: string;
  offerTag: string;
  variant: 'dark' | 'soft' | 'elevated';
  details: string;
}

const SPONSORS: SponsorItem[] = [
  {
    id: 'sp-lakshya',
    sponsorName: 'Lakshya IAS Academy',
    headline: 'UPSC Prelims GS & CSAT 2026 Test Series',
    subline: '35 Full-Length + Sectional Mocks with AIR',
    offerTag: 'Batch Open',
    variant: 'dark',
    details:
      'Includes 20 GS Paper-I full-length tests, 10 CSAT papers, and detailed NCERT-referenced explanations.',
  },
  {
    id: 'sp-pragati',
    sponsorName: 'Pragati Book House',
    headline: '12-Year Solved PYQ Printed Combo',
    subline: 'Starting ₹349 · Save over 50%',
    offerTag: 'Save 50%',
    variant: 'soft',
    details:
      'Topic-wise solved papers for UPSC CSE, SSC CGL Tier-I & II, and State PCS in both Hindi and English mediums.',
  },
  {
    id: 'sp-sankalp',
    sponsorName: 'Sankalp Banking Hub',
    headline: 'IBPS & SBI PO Mains DI Mastery',
    subline: 'Live Quantitative Caselets & RBI Capsule',
    offerTag: 'Free Demo',
    variant: 'elevated',
    details:
      'Focused 45-day Quantitative DI, Puzzle Reasoning, and Banking Current Affairs batch for PO Mains.',
  },
  {
    id: 'sp-railpath',
    sponsorName: 'RailPath Publications',
    headline: 'RRB NTPC & ALP Science Digest',
    subline: 'NCERT Class 9–10 One-Liner Compendium',
    offerTag: '2026 Edition',
    variant: 'dark',
    details:
      'Covers Physics numericals, Chemistry formulas, Biology diagrams, and 1,200 Railway CBT previous questions.',
  },
];

export const SponsorCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeSponsor, setActiveSponsor] = useState<SponsorItem | null>(null);

  const scrollByAmount = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const offset = dir === 'right' ? 280 : -280;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="relative group">
      <div
        ref={scrollRef}
        className="flex items-stretch gap-3.5 overflow-x-auto pb-1 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SPONSORS.map((sp) => {
          const isDarkCard = sp.variant === 'dark';
          const bgStyle = isDarkCard
            ? 'bg-[var(--hero-bg)] border border-[var(--hero-border)]'
            : sp.variant === 'soft'
              ? 'bg-[var(--accent-soft)] border border-[var(--border)]'
              : 'bg-[var(--surface-elevated)] border border-[var(--border)]';
          const textColor = isDarkCard ? 'text-[var(--hero-text)]' : 'text-[var(--text)]';
          const subColor = isDarkCard
            ? 'text-[var(--hero-muted)]'
            : 'text-[var(--text-muted)]';

          return (
            <button
              key={sp.id}
              type="button"
              onClick={() => setActiveSponsor(sp)}
              className={`w-[245px] sm:w-[258px] shrink-0 p-4 rounded-lg text-left flex flex-col justify-between min-h-[124px] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] cursor-pointer ${bgStyle}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] font-semibold tracking-wide ${subColor}`}>
                  Sponsored · {sp.sponsorName}
                </span>
              </div>

              <div className="mt-2">
                <h3 className={`text-[14px] font-bold leading-snug ${textColor}`}>
                  {sp.headline}
                </h3>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-medium truncate ${subColor}`}>
                    {sp.subline}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 bg-[var(--accent)] text-[var(--accent-text)]">
                    {sp.offerTag}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount('left')}
        aria-label="Scroll sponsors left"
        className="hidden sm:flex absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)] items-center justify-center text-[var(--text)] hover:border-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-sm"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => scrollByAmount('right')}
        aria-label="Scroll sponsors right"
        className="flex absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)] items-center justify-center text-[var(--text)] hover:border-[var(--accent)] cursor-pointer shadow-sm"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {activeSponsor && (
        <div className="fixed inset-0 z-50 bg-[var(--scrim)] flex items-center justify-center p-4">
          <div className="bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Sponsored · {activeSponsor.sponsorName}
              </span>
              <button
                type="button"
                onClick={() => setActiveSponsor(null)}
                aria-label="Close sponsor details"
                className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-base font-bold text-[var(--text)] mt-4">
              {activeSponsor.headline}
            </h3>
            <p className="text-xs font-semibold text-[var(--accent)] mt-1">
              {activeSponsor.subline}
            </p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-3">
              {activeSponsor.details}
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveSponsor(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] cursor-pointer"
              >
                Close
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
