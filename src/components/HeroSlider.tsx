import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  badgeText: string;
  examId: string;
  mode: 'chapter' | 'paper';
  gradientClass: string;
  accentHex: string;
}

interface HeroSliderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onOpenExam: (examId: string, mode: 'chapter' | 'paper') => void;
  onOpenMocks: () => void;
  onBrowseExams: () => void;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'jee-slide',
    eyebrow: 'NTA SHIFT ARCHIVE',
    title: 'JEE MAIN & ADVANCED',
    subtitle: 'PHYSICS · CHEMISTRY · MATHS',
    ctaLabel: 'Practice Now',
    badgeText: 'BASED ON NEW PATTERN',
    examId: 'jee-main',
    mode: 'chapter',
    gradientClass:
      'bg-gradient-to-br from-[#4C3592] via-[#3A2875] to-[#1D163E]',
    accentHex: '#A78BFA',
  },
  {
    id: 'neet-slide',
    eyebrow: 'MEDICAL ENTRANCE',
    title: 'NEET UG QUESTION BANK',
    subtitle: 'BIOLOGY · PHYSICS · CHEMISTRY',
    ctaLabel: 'Start Solving',
    badgeText: 'NCERT LINE-BY-LINE',
    examId: 'neet',
    mode: 'chapter',
    gradientClass:
      'bg-gradient-to-br from-[#166559] via-[#134E4A] to-[#0D2E2C]',
    accentHex: '#34D399',
  },
  {
    id: 'upsc-slide',
    eyebrow: 'CIVIL SERVICES & DEFENCE',
    title: 'UPSC CSE & NDA ARCHIVE',
    subtitle: 'POLITY · HISTORY · ECONOMY · GAT',
    ctaLabel: 'Explore Papers',
    badgeText: 'WITH DETAILED SOLUTIONS',
    examId: 'upsc-cse',
    mode: 'chapter',
    gradientClass:
      'bg-gradient-to-br from-[#2B4380] via-[#1E2F5C] to-[#111936]',
    accentHex: '#60A5FA',
  },
  {
    id: 'ssc-slide',
    eyebrow: 'GOVT RECRUITMENT',
    title: 'SSC CGL, RRB & BANKING',
    subtitle: 'TIER-I SHIFTS · CBT · CTET · IBPS',
    ctaLabel: 'Open Shift Sets',
    badgeText: 'FREE PDFS INCLUDED',
    examId: 'ssc-cgl',
    mode: 'paper',
    gradientClass:
      'bg-gradient-to-br from-[#7C2D4E] via-[#591F39] to-[#29101E]',
    accentHex: '#FB7185',
  },
];

const SlideVectorIllustration: React.FC<{ accentHex: string }> = ({
  accentHex,
}) => (
  <svg
    viewBox="0 0 180 140"
    fill="none"
    aria-hidden="true"
    className="w-32 sm:w-40 h-auto shrink-0 select-none pointer-events-none"
  >
    {/* Soft circular backdrop */}
    <circle cx="96" cy="76" r="56" fill="white" fillOpacity="0.1" />
    {/* Bookshelf / Desk base */}
    <rect x="26" y="114" width="132" height="8" rx="4" fill="#1E1B4B" fillOpacity="0.55" />
    {/* Stacked books on left */}
    <rect x="34" y="76" width="12" height="38" rx="2" fill="#38BDF8" />
    <rect x="48" y="68" width="12" height="46" rx="2" fill="#FBBF24" />
    <rect x="62" y="82" width="12" height="32" rx="2" fill="#34D399" />
    {/* Laptop / Study sheet center-right */}
    <rect x="82" y="54" width="66" height="44" rx="6" fill="#0F172A" stroke="white" strokeOpacity="0.3" strokeWidth="2" />
    <rect x="89" y="61" width="52" height="28" rx="3" fill="white" fillOpacity="0.92" />
    <line x1="95" y1="69" x2="128" y2="69" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="95" y1="76" x2="134" y2="76" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
    <line x1="95" y1="82" x2="120" y2="82" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M74 100h82l-6 14H80l-6-14z" fill="#E2E8F0" />
    {/* Floating study badge top-right */}
    <circle cx="142" cy="34" r="13" fill="white" fillOpacity="0.16" />
    <path
      d="M137 34l3.5 3.5 6.5-7"
      stroke="#34D399"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeroSlider: React.FC<HeroSliderProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenExam,
  onOpenMocks,
  onBrowseExams,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit();
    } else {
      onBrowseExams();
    }
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Exam Practice Hero"
      className="relative w-full min-h-[600px] lg:h-[calc(100dvh-3.5rem)] bg-[#0C0A24] text-white overflow-hidden flex flex-col justify-center"
    >
      {/* Ambient Midnight Indigo & Magenta Radial Backdrop matching reference */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 84% 34%, rgba(168, 30, 102, 0.36), transparent 52%), radial-gradient(circle at 14% 78%, rgba(45, 36, 128, 0.45), transparent 54%)',
        }}
      />

      <div className="relative z-10 max-w-[1220px] w-full mx-auto px-4 sm:px-6 py-8 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 space-y-5 min-w-0">
            {/* Top Announcement Pill Bar */}
            <button
              type="button"
              onClick={() => onOpenExam('jee-main', 'chapter')}
              className="inline-flex items-center gap-2.5 p-1 pr-3.5 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.1] transition-colors text-left max-w-full cursor-pointer"
            >
              <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white shrink-0">
                NEW
              </span>
              <span className="text-[12.5px] text-slate-200 truncate">
                Verified PYQs &amp; chapter tests for JEE, NEET, UPSC &amp; SSC
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
            </button>

            {/* Bold Multi-line Display Headline with Coral-Magenta Highlight */}
            <h1 className="text-[clamp(2.1rem,4.1vw,3.4rem)] font-bold tracking-tight leading-[1.06] text-white text-balance">
              Practise for JEE, NEET, UPSC and Govt Exams on{' '}
              <span className="bg-gradient-to-r from-[#FF6A4A] via-[#EC4899] to-[#C084FC] bg-clip-text text-transparent">
                real exam-style tests
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-[14.5px] sm:text-[15.5px] text-slate-300 leading-[1.6] max-w-[54ch]">
              Full, subject and chapter tests, previous year papers by shift and
              year, verified solutions in your exam&apos;s own format, and free
              printable PDF study sheets.
            </p>

            {/* White Pill Search Input + Dark Search Button */}
            <form
              onSubmit={handleFormSubmit}
              className="max-w-[500px] bg-white rounded-full p-1.5 pl-4 flex items-center gap-2 shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
            >
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search any question, topic or exam"
                aria-label="Search any question, topic or exam"
                className="flex-1 min-w-0 bg-transparent text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#161529] hover:bg-[#232140] text-white text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Two Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <button
                type="button"
                onClick={onOpenMocks}
                className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF5D43] to-[#E62B7A] hover:opacity-95 text-white text-[13.5px] font-semibold shadow-[0_8px_24px_rgba(230,43,122,0.3)] transition-opacity cursor-pointer"
              >
                <span>Start a mock test</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onBrowseExams}
                className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                <span>Browse all exams</span>
              </button>
            </div>

            {/* Bottom Metrics Row */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-7 gap-y-2 text-[13px]">
              <div>
                <span className="font-bold text-white tabular-nums">14+</span>{' '}
                <span className="text-slate-300">exam tracks</span>
              </div>
              <div>
                <span className="font-bold text-white tabular-nums">175+</span>{' '}
                <span className="text-slate-300">verified PYQs</span>
              </div>
              <div>
                <span className="font-bold text-white tabular-nums">100%</span>{' '}
                <span className="text-slate-300">free solutions &amp; PDFs</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Framed Interactive Banner Card Slider (Zero Photographic Images) */}
          <div
            className="lg:col-span-6 min-w-0"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            {/* Outer Translucent Frame */}
            <div className="p-2 rounded-[20px] border border-white/15 bg-white/[0.04] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div
                className={`relative overflow-hidden rounded-[14px] min-h-[270px] sm:min-h-[300px] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-500 ${currentSlide.gradientClass}`}
              >
                {/* Top Bar: Subtle Monogram + Decorative Spark Lines */}
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex items-center gap-2 opacity-90">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 28 28"
                      aria-hidden="true"
                      className="w-5 h-5 shrink-0"
                    >
                      <rect
                        x="1"
                        y="1"
                        width="26"
                        height="26"
                        rx="6"
                        fill="rgba(255,255,255,0.14)"
                        stroke="rgba(255,255,255,0.4)"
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
                        stroke="#FDE68A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-white/80">
                      {currentSlide.eyebrow}
                    </span>
                  </div>

                  {/* Decorative Corner Accent Strokes (Clean Vector) */}
                  <svg
                    viewBox="0 0 36 36"
                    fill="none"
                    aria-hidden="true"
                    className="w-7 h-7 text-white/80 shrink-0"
                  >
                    <path
                      d="M10 14L6 6M20 12L24 4M24 22L32 20"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Center / Main Banner Copy + CTA + Vector Graphic */}
                <div className="my-4 flex items-center justify-between gap-4">
                  <div className="space-y-3 min-w-0 flex-1">
                    <div className="space-y-1">
                      <div className="text-[12px] font-semibold tracking-[0.14em] uppercase text-white/80">
                        {currentSlide.subtitle}
                      </div>
                      <h2 className="text-[22px] sm:text-[26px] font-bold tracking-tight text-white leading-tight">
                        {currentSlide.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenExam(currentSlide.examId, currentSlide.mode)
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-100 text-slate-950 text-[13px] font-semibold shadow-sm transition-colors cursor-pointer"
                    >
                      <span>{currentSlide.ctaLabel}</span>
                      <span className="w-4 h-4 rounded-full border border-slate-900/20 flex items-center justify-center">
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </button>
                  </div>

                  <div className="hidden sm:block">
                    <SlideVectorIllustration accentHex={currentSlide.accentHex} />
                  </div>
                </div>

                {/* Bottom Row: Pattern Badge */}
                <div className="flex items-center justify-between gap-3">
                  <span className="px-2.5 py-1 rounded-[5px] bg-white text-slate-900 text-[10px] font-bold tracking-[0.06em] uppercase">
                    {currentSlide.badgeText}
                  </span>
                  <span className="text-[11.5px] font-medium text-white/75 tabular-nums">
                    0{activeIndex + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Controls Below Card: Dots + Arrows + All exams link */}
            <div className="mt-4 px-1 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        active
                          ? 'w-6 bg-white'
                          : 'w-1.5 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  );
                })}

                <div className="ml-2 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="w-7 h-7 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.15] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="w-7 h-7 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.15] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={onBrowseExams}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white hover:text-slate-200 transition-colors cursor-pointer"
              >
                <span>All exams</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
