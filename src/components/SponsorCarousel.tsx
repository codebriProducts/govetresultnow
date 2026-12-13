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
    bgStyle: 'bg-[#122620] border border-[#1E3F35]',
    textColor: 'text-white',
    subColor: 'text-emerald-200',
    badgeStyle: 'bg-amber-400 text-slate-950',
    details:
      'Includes 20 GS Paper-I full-length tests, 10 CSAT papers, and detailed NCERT-referenced explanations.',
  },
  {
    id: 'sp-pragati',
    sponsorName: 'Pragati Book House',
    headline: '12-Year Solved PYQ Printed Combo',
    subline: 'Starting ₹349 · Save over 50%',
    offerTag: 'Save 50%',
    bgStyle:
      'bg-[#FFF3D6] dark:bg-[#2B2212] border border-amber-300 dark:border-amber-700/60',
    textColor: 'text-[#3F2A0D] dark:text-amber-100',
    subColor: 'text-[#73511E] dark:text-amber-300',
    badgeStyle: 'bg-[#D97706] text-white',
    details:
      'Topic-wise solved papers for UPSC CSE, SSC CGL Tier-I & II, and State PCS in both Hindi and English mediums.',
  },
  {
    id: 'sp-sankalp',
    sponsorName: 'Sankalp Banking Hub',
    headline: 'IBPS & SBI PO Mains DI Mastery',
    subline: 'Live Quantitative Caselets & RBI Capsule',
    offerTag: 'Free Demo',
    bgStyle: 'bg-[#0F172A] border border-slate-700',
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
    bgStyle: 'bg-[#113D3A] border border-teal-800',
    textColor: 'text-white',
    subColor: 'text-teal-100',
    badgeStyle: 'bg-white text-teal-950',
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
            className={`w-[245px] sm:w-[258px] shrink-0 p-4 rounded-lg text-left flex flex-col justify-between min-h-[124px] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${sp.bgStyle}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-[10px] font-semibold tracking-wide opacity-85 ${sp.textColor}`}
              >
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
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${sp.badgeStyle}`}
                >
                  {sp.offerTag}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount('left')}
        aria-label="Scroll sponsors left"
        className="hidden sm:flex absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md bg-white/95 dark:bg-[#121824]/95 border border-slate-300 dark:border-slate-700 items-center justify-center text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-sm"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => scrollByAmount('right')}
        aria-label="Scroll sponsors right"
        className="flex absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md bg-white/95 dark:bg-[#121824]/95 border border-slate-300 dark:border-slate-700 items-center justify-center text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 cursor-pointer shadow-sm"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {activeSponsor && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-lg max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Sponsored · {activeSponsor.sponsorName}
              </span>
              <button
                type="button"
                onClick={() => setActiveSponsor(null)}
                aria-label="Close sponsor details"
                className="p-1 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-base font-bold text-slate-950 dark:text-white mt-4">
              {activeSponsor.headline}
            </h3>
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mt-1">
              {activeSponsor.subline}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
              {activeSponsor.details}
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveSponsor(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 cursor-pointer"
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
