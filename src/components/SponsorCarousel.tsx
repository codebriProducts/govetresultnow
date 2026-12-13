import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';

interface SponsorItem {
  id: string;
  sponsorName: string;
  headline: string;
  subline: string;
  offerTag: string;
  bgStyle: string;
  textColor: string;
  subColor: string;
  badgeStyle: string;
  details: string;
}

const SPONSORS: SponsorItem[] = [
  {
    id: 'sp-lakshya',
    sponsorName: 'Lakshya IAS Academy',
    headline: 'UPSC Prelims GS & CSAT 2026 Test Series',
    subline: '35 Full-Length + Sectional Mocks with AIR',
    offerTag: 'Batch Open',
    bgStyle: 'bg-gradient-to-br from-[#141E28] via-[#172C2A] to-[#0D3B2E]',
    textColor: 'text-white',
    subColor: 'text-emerald-200',
    badgeStyle: 'bg-amber-400 text-neutral-950',
    details:
      'Includes 20 GS Paper-I full-length tests, 10 CSAT papers, and detailed NCERT-referenced explanations.',
  },
  {
    id: 'sp-pragati',
    sponsorName: 'Pragati Book House',
    headline: '12-Year Solved PYQ Printed Combo',
    subline: 'Starting ₹349 · Save over 50%',
    offerTag: 'Save 50%',
    bgStyle: 'bg-gradient-to-br from-[#FFF3D6] via-[#FFE8B6] to-[#FDE09E] border border-amber-200/80',
    textColor: 'text-[#3F2A0D]',
    subColor: 'text-[#73511E]',
    badgeStyle: 'bg-[#E5A93B] text-[#2D1D06]',
    details:
      'Topic-wise solved papers for UPSC CSE, SSC CGL Tier-I & II, and State PCS in both Hindi and English mediums.',
  },
  {
    id: 'sp-sankalp',
    sponsorName: 'Sankalp Banking Hub',
    headline: 'IBPS & SBI PO Mains DI Mastery',
    subline: 'Live Quantitative Caselets & RBI Capsule',
    offerTag: 'Free Demo',
    bgStyle: 'bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D3557]',
    textColor: 'text-white',
    subColor: 'text-sky-200',
    badgeStyle: 'bg-sky-400 text-slate-950',
    details:
      'Focused 45-day Quantitative DI, Puzzle Reasoning, and Banking Current Affairs batch for PO Mains.',
  },
  {
    id: 'sp-railpath',
    sponsorName: 'RailPath Publications',
    headline: 'RRB NTPC & ALP Science Digest',
    subline: 'NCERT Class 9–10 One-Liner Compendium',
    offerTag: '2026 Edition',
    bgStyle: 'bg-gradient-to-br from-[#134E4A] via-[#0F766E] to-[#115E59]',
    textColor: 'text-white',
    subColor: 'text-teal-100',
    badgeStyle: 'bg-white text-teal-900',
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
        {SPONSORS.map((sp) => (
          <button
            key={sp.id}
            type="button"
            onClick={() => setActiveSponsor(sp)}
            className={`w-[245px] sm:w-[255px] shrink-0 rounded-xl p-4 text-left flex flex-col justify-between min-h-[126px] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${sp.bgStyle}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-[10px] font-semibold tracking-wide opacity-80 ${sp.textColor}`}>
                Sponsored · {sp.sponsorName}
              </span>
            </div>

            <div className="mt-2">
              <h3 className={`text-[14px] font-bold leading-snug ${sp.textColor}`}>
                {sp.headline}
              </h3>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span className={`text-[11px] font-medium truncate ${sp.subColor}`}>
                  {sp.subline}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded shrink-0 ${sp.badgeStyle}`}
                >
                  {sp.offerTag}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Carousel Left / Right Controls */}
      <button
        type="button"
        onClick={() => scrollByAmount('left')}
        aria-label="Scroll sponsors left"
        className="hidden sm:flex absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 border border-neutral-200 shadow-sm items-center justify-center text-neutral-700 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => scrollByAmount('right')}
        aria-label="Scroll sponsors right"
        className="flex absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 border border-neutral-200 shadow-sm items-center justify-center text-neutral-700 hover:bg-white cursor-pointer"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {activeSponsor && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-200 rounded-lg max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <span className="text-xs font-medium text-neutral-500">
                Sponsored · {activeSponsor.sponsorName}
              </span>
              <button
                type="button"
                onClick={() => setActiveSponsor(null)}
                aria-label="Close sponsor details"
                className="p-1 text-neutral-500 hover:text-neutral-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-base font-bold text-neutral-900 mt-4">
              {activeSponsor.headline}
            </h3>
            <p className="text-xs font-medium text-amber-700 mt-1">
              {activeSponsor.subline}
            </p>
            <p className="text-xs text-neutral-600 leading-relaxed mt-3">
              {activeSponsor.details}
            </p>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveSponsor(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-md hover:bg-neutral-800 cursor-pointer"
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
