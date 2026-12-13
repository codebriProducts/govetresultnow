import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpenCheck, ExternalLink, Sparkles, X } from 'lucide-react';
import { ASSETS } from '../data/examData';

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

interface AdCreative {
  id: string;
  advertiser: string;
  tag: string;
  headline: string;
  subline: string;
  cta: string;
  details: string;
  offerCode: string;
  accentBg: string;
  borderClass: string;
  ctaClass: string;
  image?: string;
}

const LEADERBOARD_ADS: Record<string, AdCreative> = {
  '1111111111': {
    id: 'lb-lakshya',
    advertiser: 'Lakshya Test Series',
    tag: 'Sponsored',
    headline: 'All-India UPSC & SSC 2026 Mega Test Pass — 450+ Solved Mocks',
    subline: 'Full-length GS, CSAT & Tier-II papers with detailed Hindi & English solutions · Starting ₹299/yr',
    cta: 'View Pass',
    details:
      'Access 450+ full-length mock tests across UPSC Prelims, SSC CGL Tier-I & II, IBPS PO, and RRB NTPC with instant topic-level explanations.',
    offerCode: 'RANK50',
    accentBg:
      'bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#1E3A8A] text-white',
    borderClass: 'border-slate-700',
    ctaClass: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
  },
  '6666666666': {
    id: 'lb-kiran',
    advertiser: 'Pragati Exam Books',
    tag: 'Sponsored',
    headline: '15-Year Chapterwise PYQ Compendium — UPSC, SSC & Railways Combo',
    subline: 'Updated 2026 Edition with 12,500+ official answer-key verified MCQs · Free Pan-India Delivery',
    cta: 'Check Combo',
    details:
      'Printed 4-book exam bundle covering Indian Polity, History, Quantitative Aptitude, Reasoning, and NCERT General Science with crisp shortcut notes.',
    offerCode: 'PYQBOOK20',
    accentBg:
      'bg-gradient-to-r from-[#132A13] via-[#1B4332] to-[#2D6A4F] text-white',
    borderClass: 'border-emerald-800',
    ctaClass: 'bg-white hover:bg-emerald-50 text-emerald-950',
  },
};

const RECTANGLE_ADS: Record<string, AdCreative> = {
  '2222222222': {
    id: 'rect-sankalp',
    advertiser: 'Sankalp Banking & SSC',
    tag: 'Sponsored',
    headline: '90-Day Speed Maths & Reasoning Intensive Batch',
    subline:
      'Master Quantitative Aptitude, Data Interpretation & Syllogisms with daily 30-min live practice sets.',
    cta: 'Claim Free Demo',
    details:
      'Structured 90-day quantitative & reasoning drill curriculum built for SSC CGL Tier-II, IBPS PO Mains, and SBI Clerk aspirants.',
    offerCode: 'SPEED90',
    accentBg:
      'bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#1E1B4B] text-white',
    borderClass: 'border-indigo-900',
    ctaClass: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
    image: ASSETS.promoCrashCourse,
  },
  '7777777777': {
    id: 'rect-disha',
    advertiser: 'Bharat Desk Gear',
    tag: 'Sponsored',
    headline: 'Eye-Comfort LED Study Lamp & Pomodoro Desk Clock',
    subline:
      '4000K flicker-free warm daylight engineered for long late-night PYQ revision sessions.',
    cta: 'Shop 40% Off',
    details:
      'USB-C rechargeable glare-free desk lamp with 3 brightness presets, silent timer display, and built-in pen organizer for exam aspirants.',
    offerCode: 'STUDY40',
    accentBg:
      'bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A] dark:from-[#292011] dark:via-[#221A0D] dark:to-[#1C140A] text-amber-950 dark:text-amber-50',
    borderClass: 'border-amber-300 dark:border-amber-700/70',
    ctaClass:
      'bg-amber-700 hover:bg-amber-800 text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-slate-950',
  },
};

const INFEED_ADS: Record<string, AdCreative> = {
  '3333333333': {
    id: 'infeed-ca',
    advertiser: 'Vimarsh Current Affairs',
    tag: 'Sponsored',
    headline: 'Monthly PIB, Yojana & RBI Circulars Digest + 250 Practice MCQs',
    subline:
      'Crisp 40-page exam-ready revision PDF covering Economic Survey, Defence Exercises & Schemes.',
    cta: 'Get Monthly Digest',
    details:
      'Monthly current affairs compilation curated specifically for UPSC CSE Prelims, State PCS, and Banking Awareness Mains.',
    offerCode: 'CA2026',
    accentBg:
      'bg-gradient-to-r from-[#F0F9FF] via-[#E0F2FE] to-[#DBEAFE] dark:from-[#0F172A] dark:via-[#162238] dark:to-[#1E293B] text-slate-900 dark:text-slate-100',
    borderClass: 'border-sky-200 dark:border-sky-800/70',
    ctaClass:
      'bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-400 dark:hover:bg-sky-300 dark:text-slate-950',
  },
  '4444444444': {
    id: 'infeed-rail',
    advertiser: 'RailPath Publications',
    tag: 'Sponsored',
    headline: 'NCERT Class 6–12 Science & Polity One-Liner Pocket Guide',
    subline:
      'Rapid revision flashcards for RRB NTPC, ALP CBT-2 & SSC General Science.',
    cta: 'Preview Book',
    details:
      'Compact pocket revision book summarizing every high-yield NCERT Science, Physics formula, and Constitutional Article asked in Railways and SSC.',
    offerCode: 'NCERT25',
    accentBg:
      'bg-gradient-to-r from-[#ECFDF5] via-[#D1FAE5] to-[#CCFBF1] dark:from-[#0D211B] dark:via-[#112A22] dark:to-[#13332A] text-emerald-950 dark:text-emerald-50',
    borderClass: 'border-emerald-200 dark:border-emerald-800/70',
    ctaClass:
      'bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-400 dark:hover:bg-emerald-300 dark:text-slate-950',
  },
};

const ADSENSE_CLIENT =
  (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined)?.trim() || '';

export const AdSlot: React.FC<AdSlotProps> = ({
  variant,
  slotId = '1111111111',
  dismissible = false,
}) => {
  const [dismissed, setDismissed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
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

  const creative: AdCreative =
    variant === 'leaderboard'
      ? LEADERBOARD_ADS[slotId] || Object.values(LEADERBOARD_ADS)[0]
      : variant === 'rectangle'
        ? RECTANGLE_ADS[slotId] || Object.values(RECTANGLE_ADS)[0]
        : INFEED_ADS[slotId] || Object.values(INFEED_ADS)[0];

  const format =
    variant === 'leaderboard'
      ? 'horizontal'
      : variant === 'rectangle'
        ? 'rectangle'
        : 'auto';

  return (
    <>
      <div
        aria-label="Advertisement"
        className={`relative rounded-lg border overflow-hidden ${creative.borderClass} ${
          ADSENSE_CLIENT
            ? 'bg-slate-100 dark:bg-slate-900 min-h-[90px]'
            : creative.accentBg
        }`}
      >
        {ADSENSE_CLIENT ? (
          <ins
            className="adsbygoogle block w-full h-full"
            style={{ display: 'block' }}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={slotId}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        ) : variant === 'leaderboard' ? (
          <div className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-h-[90px]">
            <div className="min-w-0 pr-6 sm:pr-0">
              <div className="flex items-center gap-2 text-[11px] opacity-80">
                <span className="font-semibold">{creative.tag}</span>
                <span aria-hidden="true">·</span>
                <span>{creative.advertiser}</span>
              </div>
              <h3 className="text-sm sm:text-[15px] font-bold leading-snug mt-0.5 truncate">
                {creative.headline}
              </h3>
              <p className="text-xs opacity-85 mt-0.5 truncate">{creative.subline}</p>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${creative.ctaClass}`}
            >
              {creative.cta}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : variant === 'rectangle' ? (
          <div className="relative min-h-[250px] p-5 flex flex-col justify-between">
            {creative.image && (
              <>
                <img
                  src={creative.image}
                  alt={creative.headline}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-slate-950/45" />
              </>
            )}

            <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] opacity-85">
              <span className="font-semibold">{creative.advertiser}</span>
              <span className="px-1.5 py-0.5 rounded bg-black/15 dark:bg-white/10 text-[10px] font-semibold">
                {creative.tag}
              </span>
            </div>

            <div className="relative z-10 my-3">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold opacity-90 mb-1.5">
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span>Exam Prep Partner</span>
              </div>
              <h3 className="text-base font-bold leading-snug">{creative.headline}</h3>
              <p className="text-xs opacity-85 leading-relaxed mt-2">
                {creative.subline}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2 pt-2">
              <span className="text-[11px] font-mono-tabular opacity-85">
                Code: {creative.offerCode}
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${creative.ctaClass}`}
              >
                {creative.cta}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] opacity-80">
                <Sparkles className="w-3 h-3 shrink-0" />
                <span className="font-semibold">
                  {creative.tag} · {creative.advertiser}
                </span>
              </div>
              <h3 className="text-sm font-bold leading-snug mt-0.5">{creative.headline}</h3>
              <p className="text-xs opacity-85 mt-0.5">{creative.subline}</p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${creative.ctaClass}`}
            >
              {creative.cta}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {dismissible && (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Close advertisement"
            className="absolute top-2 right-2 z-20 p-1 rounded-md bg-black/25 hover:bg-black/45 text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-lg max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {creative.tag} · {creative.advertiser}
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close ad details"
                className="p-1 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-base font-bold text-slate-950 dark:text-white mt-4">
              {creative.headline}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
              {creative.details}
            </p>

            <div className="mt-4 p-3 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">Partner Coupon Code</span>
              <span className="font-mono-tabular font-bold text-amber-700 dark:text-amber-400">
                {creative.offerCode}
              </span>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 cursor-pointer"
              >
                Done
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
