import React, { useEffect, useRef, useState } from 'react';
import {
  MdAutoStories,
  MdClose,
  MdNorthEast,
  MdOpenInNew,
} from './MaterialIcons';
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
  tone: 'dark' | 'soft' | 'elevated';
  image?: string;
}

const LEADERBOARD_ADS: Record<string, AdCreative> = {
  '1111111111': {
    id: 'lb-lakshya',
    advertiser: 'Lakshya Test Series',
    tag: 'Sponsored',
    headline: 'All-India UPSC & SSC 2026 Mega Test Pass — 450+ Solved Mocks',
    subline:
      'Full-length GS, CSAT & Tier-II papers with detailed Hindi & English solutions · Starting ₹299/yr',
    cta: 'View Pass',
    details:
      'Access 450+ full-length mock tests across UPSC Prelims, SSC CGL Tier-I & II, IBPS PO, and RRB NTPC with instant topic-level explanations.',
    offerCode: 'RANK50',
    tone: 'dark',
  },
  '6666666666': {
    id: 'lb-kiran',
    advertiser: 'Pragati Exam Books',
    tag: 'Sponsored',
    headline: '15-Year Chapterwise PYQ Compendium — UPSC, SSC & Railways Combo',
    subline:
      'Updated 2026 Edition with 12,500+ official answer-key verified MCQs · Free Pan-India Delivery',
    cta: 'Check Combo',
    details:
      'Printed 4-book exam bundle covering Indian Polity, History, Quantitative Aptitude, Reasoning, and NCERT General Science with crisp shortcut notes.',
    offerCode: 'PYQBOOK20',
    tone: 'soft',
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
    tone: 'dark',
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
    tone: 'soft',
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
    tone: 'elevated',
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
    tone: 'soft',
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

  const containerStyle =
    creative.tone === 'dark'
      ? 'bg-[var(--hero-bg)] border-[var(--hero-border)] text-[var(--hero-text)]'
      : creative.tone === 'soft'
        ? 'bg-[var(--accent-soft)] border-[var(--border)] text-[var(--text)]'
        : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text)]';

  const mutedTextStyle =
    creative.tone === 'dark' ? 'text-[var(--hero-muted)]' : 'text-[var(--text-muted)]';

  const ctaStyle =
    'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)]';

  return (
    <>
      <div
        aria-label="Advertisement"
        className={`relative border overflow-hidden rounded-md ${
          ADSENSE_CLIENT
            ? 'bg-[var(--surface)] border-[var(--border)] min-h-[90px]'
            : containerStyle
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
              <div className={`flex items-center gap-2 text-[11px] ${mutedTextStyle}`}>
                <span className="font-semibold">{creative.tag}</span>
                <span aria-hidden="true">·</span>
                <span>{creative.advertiser}</span>
              </div>
              <h3 className="text-sm sm:text-[15px] font-bold leading-snug mt-0.5 truncate">
                {creative.headline}
              </h3>
              <p className={`text-xs mt-0.5 truncate ${mutedTextStyle}`}>
                {creative.subline}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-md ${ctaStyle}`}
            >
              {creative.cta}
              <MdNorthEast className="w-3.5 h-3.5" />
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
                  className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-[var(--hero-bg)]/85" />
              </>
            )}

            <div className="relative z-10 flex items-center justify-between gap-2 text-[11px]">
              <span className={`font-semibold ${mutedTextStyle}`}>
                {creative.advertiser}
              </span>
              <span
                className={`px-1.5 py-0.5 text-[10px] font-semibold border rounded ${
                  creative.tone === 'dark'
                    ? 'bg-[var(--hero-surface)] border-[var(--hero-border)] text-[var(--hero-text)]'
                    : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text-muted)]'
                }`}
              >
                {creative.tag}
              </span>
            </div>

            <div className="relative z-10 my-3">
              <div
                className={`inline-flex items-center gap-1.5 text-[11px] font-semibold mb-1.5 ${
                  creative.tone === 'dark'
                    ? 'text-[var(--hero-muted)]'
                    : 'text-[var(--accent)]'
                }`}
              >
                <MdAutoStories className="w-3.5 h-3.5" />
                <span>Exam Prep Partner</span>
              </div>
              <h3 className="text-base font-bold leading-snug">{creative.headline}</h3>
              <p className={`text-xs leading-relaxed mt-2 ${mutedTextStyle}`}>
                {creative.subline}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2 pt-2">
              <span className={`text-[11px] font-mono-tabular ${mutedTextStyle}`}>
                Code: {creative.offerCode}
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors rounded-md ${ctaStyle}`}
              >
                {creative.cta}
                <MdNorthEast className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className={`flex items-center gap-2 text-[11px] ${mutedTextStyle}`}>
                <MdAutoStories className="w-3 h-3 shrink-0 text-[var(--accent)]" />
                <span className="font-semibold">
                  {creative.tag} · {creative.advertiser}
                </span>
              </div>
              <h3 className="text-sm font-bold leading-snug mt-0.5">{creative.headline}</h3>
              <p className={`text-xs mt-0.5 ${mutedTextStyle}`}>{creative.subline}</p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors rounded-md ${ctaStyle}`}
            >
              {creative.cta}
              <MdNorthEast className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {dismissible && (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Close advertisement"
            className="absolute top-2 right-2 z-20 p-1 bg-[var(--hero-surface)] border border-[var(--hero-border)] text-[var(--hero-text)] hover:border-[var(--accent)] transition-colors cursor-pointer rounded"
          >
            <MdClose className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[var(--scrim)] flex items-center justify-center p-4">
          <div className="bg-[var(--surface-elevated)] border border-[var(--border)] max-w-md w-full p-6 shadow-xl rounded-md">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {creative.tag} · {creative.advertiser}
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close ad details"
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <MdClose className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-base font-bold text-[var(--text)] mt-4">
              {creative.headline}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-2">
              {creative.details}
            </p>

            <div className="mt-4 p-3 bg-[var(--surface)] border border-[var(--border)] flex items-center justify-between text-xs rounded-md">
              <span className="text-[var(--text-muted)]">Partner Coupon Code</span>
              <span className="font-mono-tabular font-bold text-[var(--accent)]">
                {creative.offerCode}
              </span>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] cursor-pointer rounded-md"
              >
                Done
                <MdOpenInNew className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
