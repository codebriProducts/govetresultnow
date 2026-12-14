import React, { useEffect, useRef, useState } from 'react';
import { MdClose, MdNorthEast, MdOpenInNew } from './MaterialIcons';

export type AdVariant = 'leaderboard' | 'rectangle' | 'infeed';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  variant: AdVariant;
  slotId?: string;
}

interface AdCreative {
  id: string;
  advertiser: string;
  headline: string;
  subline: string;
  cta: string;
  details: string;
}

const LEADERBOARD_ADS: Record<string, AdCreative> = {
  '1111111111': {
    id: 'lb-lakshya',
    advertiser: 'Lakshya Test Series',
    headline: 'All-India UPSC & SSC Full-Length Mock Test Series',
    subline:
      'Bilingual General Studies, CSAT, and Tier-II papers with official answer keys and explanations.',
    cta: 'View details',
    details:
      'Practice full-length simulated papers for UPSC Prelims, SSC CGL Tier-I & II, IBPS PO, and RRB NTPC with detailed bilingual solutions and time analysis.',
  },
  '6666666666': {
    id: 'lb-kiran',
    advertiser: 'Pragati Exam Books',
    headline: 'Chapterwise Solved PYQ Compendium (2012–2025 Edition)',
    subline:
      'Subject-organized print reference covering Polity, History, Quantitative Aptitude, and General Science.',
    cta: 'View edition',
    details:
      'Updated print reference set compiling official commission papers across UPSC, SSC, and Railways with topic-wise indexing and concise formula summaries.',
  },
};

const RECTANGLE_ADS: Record<string, AdCreative> = {
  '2222222222': {
    id: 'rect-sankalp',
    advertiser: 'Sankalp Academy',
    headline: 'Quantitative Aptitude & Reasoning Practice Batch',
    subline:
      'Structured daily sets for SSC CGL Tier-II, IBPS PO Mains, and SBI Clerk.',
    cta: 'Learn more',
    details:
      'Daily 30-minute problem sets covering Arithmetic, Data Interpretation, and Analytical Reasoning aligned with recent SSC and IBPS exam shifts.',
  },
  '7777777777': {
    id: 'rect-disha',
    advertiser: 'Sarthi Study Notes',
    headline: 'Indian Polity & Modern History Quick Revision Handbook',
    subline:
      'Concise constitutional articles, schedules, and timeline reference for Prelims.',
    cta: 'View handbook',
    details:
      'Compact revision reference summarizing key Constitutional Articles, Amendments, Acts, and Modern Indian History chronology for quick revision.',
  },
};

const INFEED_ADS: Record<string, AdCreative> = {
  '3333333333': {
    id: 'infeed-ca',
    advertiser: 'Vimarsh Current Affairs',
    headline: 'Monthly PIB, Economic Survey & RBI Circulars Digest',
    subline:
      'Exam-focused monthly summary PDF with 250 practice MCQs for UPSC and Banking.',
    cta: 'Read summary',
    details:
      'Monthly current affairs compilation focusing on government schemes, monetary policy updates, defence exercises, and statutory developments.',
  },
  '4444444444': {
    id: 'infeed-rail',
    advertiser: 'RailPath Publications',
    headline: 'NCERT Class 6–12 General Science Revision Guide',
    subline:
      'Topic-wise Physics, Chemistry, and Biology notes for RRB NTPC and SSC exams.',
    cta: 'Preview guide',
    details:
      'Structured NCERT science notes and formula tables compiled for Railway Recruitment Board and Staff Selection Commission examinations.',
  },
};

const ADSENSE_CLIENT =
  (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined)?.trim() || '';

export const AdSlot: React.FC<AdSlotProps> = ({
  variant,
  slotId = '1111111111',
}) => {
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

  const outlinedCtaClass =
    'inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium border border-[var(--border-strong)] bg-[var(--surface-elevated)] hover:bg-[var(--surface)] text-[var(--text)] whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-[6px]';

  return (
    <>
      <div
        aria-label="Sponsored"
        className="relative bg-[var(--surface-ad)] border border-[var(--border)] text-[var(--ink)] rounded-[12px] shadow-[var(--card-shadow)] overflow-hidden"
      >
        {ADSENSE_CLIENT ? (
          <ins
            className="adsbygoogle block w-full h-full min-h-[90px]"
            style={{ display: 'block' }}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={slotId}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        ) : variant === 'leaderboard' ? (
          <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                <span className="font-medium">Sponsored</span>
                <span aria-hidden="true">·</span>
                <span>{creative.advertiser}</span>
              </div>
              <h3 className="text-[14px] font-semibold text-[var(--text)] leading-snug mt-0.5 truncate">
                {creative.headline}
              </h3>
              <p className="text-[12px] text-[var(--text-muted)] mt-0.5 truncate">
                {creative.subline}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={outlinedCtaClass}
            >
              {creative.cta}
              <MdNorthEast className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>
          </div>
        ) : variant === 'rectangle' ? (
          <div className="p-4 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
              <span className="font-medium">{creative.advertiser}</span>
              <span>Sponsored</span>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-[var(--text)] leading-snug">
                {creative.headline}
              </h3>
              <p className="text-[12px] text-[var(--text-muted)] leading-relaxed mt-1.5">
                {creative.subline}
              </p>
            </div>

            <div className="pt-1 flex items-center justify-start">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className={outlinedCtaClass}
              >
                {creative.cta}
                <MdNorthEast className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </button>
            </div>
          </div>
        ) : (
          <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <span className="font-medium">Sponsored</span>
                <span aria-hidden="true">·</span>
                <span>{creative.advertiser}</span>
              </div>
              <h3 className="text-[14px] font-semibold text-[var(--text)] leading-snug mt-0.5">
                {creative.headline}
              </h3>
              <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
                {creative.subline}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={outlinedCtaClass}
            >
              {creative.cta}
              <MdNorthEast className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[var(--scrim)] flex items-center justify-center p-4">
          <div className="bg-[var(--card)] border border-[var(--border)] max-w-md w-full p-6 shadow-[var(--card-shadow)] rounded-[12px]">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <span className="text-[12px] font-medium text-[var(--text-muted)]">
                Sponsored · {creative.advertiser}
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close details"
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer rounded-[6px]"
              >
                <MdClose className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-[16px] font-semibold text-[var(--text)] mt-4 leading-snug">
              {creative.headline}
            </h3>
            <p className="text-[13px] text-[var(--text-muted)] leading-relaxed mt-2">
              {creative.details}
            </p>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--text)] cursor-pointer rounded-[6px]"
              >
                Close
                <MdOpenInNew className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
