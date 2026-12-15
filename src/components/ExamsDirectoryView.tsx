import React, { useMemo, useState } from 'react';
import {
  MdArrowForward,
  MdMenuBook,
  MdNorthEast,
  MdSearch,
  MdTimer,
} from './MaterialIcons';
import {
  EXAM_CATALOG,
  ExamInfo,
  PracticeQuestion,
  SubjectName,
} from '../data/examData';
import { AdSlot } from './AdSlot';

interface ExamsDirectoryViewProps {
  questions: PracticeQuestion[];
  onOpenExam: (examId: string) => void;
  onOpenSubject: (subject: SubjectName) => void;
  onOpenMocks: () => void;
}

type ExamCategory =
  | 'All'
  | 'Civil Services & PCS'
  | 'SSC & Police'
  | 'Banking & Insurance'
  | 'Railways & Defence'
  | 'Teaching & Regulatory';

const CATEGORY_TABS: ExamCategory[] = [
  'All',
  'Civil Services & PCS',
  'SSC & Police',
  'Banking & Insurance',
  'Railways & Defence',
  'Teaching & Regulatory',
];

function getExamCategory(exam: ExamInfo): ExamCategory {
  if (
    exam.id === 'upsc-cse' ||
    exam.id === 'state-psc' ||
    exam.id === 'upsc-capf' ||
    exam.id === 'epfo-eo'
  ) {
    return 'Civil Services & PCS';
  }
  if (
    exam.id === 'ssc-cgl' ||
    exam.id === 'ssc-chsl' ||
    exam.id === 'ssc-cpo' ||
    exam.id === 'ssc-mts-gd' ||
    exam.id === 'police-si'
  ) {
    return 'SSC & Police';
  }
  if (
    exam.id === 'ibps-po' ||
    exam.id === 'ibps-clerk' ||
    exam.id === 'ibps-rrb' ||
    exam.id === 'rbi-grade-b' ||
    exam.id === 'lic-aao'
  ) {
    return 'Banking & Insurance';
  }
  if (
    exam.id === 'rrb-ntpc' ||
    exam.id === 'rrb-group-d' ||
    exam.id === 'nda-cds' ||
    exam.id === 'afcat-agniveer'
  ) {
    return 'Railways & Defence';
  }
  return 'Teaching & Regulatory';
}

export const ExamsDirectoryView: React.FC<ExamsDirectoryViewProps> = ({
  questions,
  onOpenExam,
  onOpenSubject,
  onOpenMocks,
}) => {
  const [category, setCategory] = useState<ExamCategory>('All');
  const [query, setQuery] = useState('');

  const filteredExams = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXAM_CATALOG.filter((exam) => {
      if (category !== 'All' && getExamCategory(exam) !== category) {
        return false;
      }
      if (!q) return true;
      return (
        exam.name.toLowerCase().includes(q) ||
        exam.authority.toLowerCase().includes(q) ||
        exam.description.toLowerCase().includes(q) ||
        exam.subjects.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const subjectStats = useMemo(() => {
    const map = new Map<SubjectName, number>();
    for (const q of questions) {
      map.set(q.subject, (map.get(q.subject) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [questions]);

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] min-h-[calc(100vh-3.5rem)]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        <AdSlot variant="leaderboard" slotId="4444444444" />

        {/* Page Header */}
        <section className="pb-6 border-b border-[var(--border)] flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="min-w-0">
            <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] rounded-[6px]">
              All Exam Tracks
            </span>
            <h1 className="mt-2 text-[26px] sm:text-[32px] tracking-tight text-[var(--ink)]">
              <span className="font-normal">Government </span>
              <span className="font-bold">Exams Directory</span>
            </h1>
            <p className="mt-1.5 text-[14px] text-[var(--body)] max-w-2xl">
              Browse all {EXAM_CATALOG.length} Indian government recruitment tracks and {subjectStats.length} core subjects. Open any track directly into filtered previous year questions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="relative w-full sm:w-64">
              <MdSearch className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter exams or subjects..."
                aria-label="Filter government exams"
                className="w-full pl-9 pr-3 py-2 text-[13px] bg-[var(--card)] border border-[var(--border)] focus:border-[var(--accent)] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none rounded-[6px]"
              />
            </div>

            <button
              type="button"
              onClick={onOpenMocks}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap rounded-[6px] shadow-[var(--card-shadow)]"
            >
              <MdTimer className="w-4 h-4 text-[var(--accent)]" />
              <span>Timed Mini-Mocks</span>
            </button>
          </div>
        </section>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-[6px] border ${
                    active
                      ? 'bg-[var(--brand)] text-[var(--brand-text)] border-[var(--brand)]'
                      : 'bg-[var(--card-bg)] text-[var(--text-muted)] border-[var(--border)] hover:text-[var(--text)] hover:bg-[var(--card-hover)]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <span className="text-[13px] text-[var(--text-muted)] tabular-nums">
            Showing {filteredExams.length} of {EXAM_CATALOG.length} exams
          </span>
        </div>

        {/* Exams Grid */}
        {filteredExams.length === 0 ? (
          <div className="border border-[var(--border)] bg-[var(--card)] rounded-[12px] shadow-[var(--card-shadow)] p-10 text-center space-y-3">
            <div className="text-[15px] font-semibold text-[var(--ink)]">
              No exam tracks matched &ldquo;{query}&rdquo;
            </div>
            <p className="text-[13px] text-[var(--body)]">
              Try clearing your filter or switching back to all exam categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] rounded-[6px] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredExams.map((exam) => {
              const exactCount = questions.filter(
                (q) => q.examId === exam.id
              ).length;
              const pyqCount =
                exactCount > 0
                  ? exactCount
                  : questions.filter((q) => exam.subjects.includes(q.subject))
                      .length;
              return (
                <article
                  key={exam.id}
                  className="border border-[var(--border)] bg-[var(--card)] p-5 rounded-[12px] shadow-[var(--card-shadow)] flex flex-col justify-between gap-4 min-w-0"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--muted)]">
                      <span className="truncate font-medium">
                        {exam.authority.split('·')[0].trim()}
                      </span>
                      <span className="tabular-nums shrink-0 font-medium">
                        {pyqCount} PYQs
                      </span>
                    </div>

                    <h2 className="mt-2 text-[16px] font-semibold text-[var(--ink)]">
                      {exam.name}
                    </h2>
                    <p className="mt-1.5 text-[13px] text-[var(--body)] leading-relaxed line-clamp-2">
                      {exam.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--row-divider)] flex items-center justify-between gap-2 text-[12px]">
                    <span className="text-[var(--muted)] truncate">
                      {exam.subjects.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenExam(exam.id)}
                      className="font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <span>Practice PYQs</span>
                      <MdNorthEast className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* Complete Core Subjects Index */}
        <section className="pt-6 border-t border-[var(--border)] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] rounded-[6px]">
                Subject Archive
              </span>
              <h2 className="mt-2 text-[20px] sm:text-[22px] tracking-tight text-[var(--ink)]">
                <span className="font-normal">Browse all </span>
                <span className="font-bold">{subjectStats.length} Core Subjects</span>
              </h2>
            </div>
            <span className="text-[13px] text-[var(--muted)] tabular-nums">
              {questions.length} total solved PYQs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {subjectStats.map(([subject, count]) => (
              <button
                key={subject}
                type="button"
                onClick={() => onOpenSubject(subject)}
                className="border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--card-hover)] hover:border-[var(--accent)] p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer rounded-[12px] shadow-[var(--card-shadow)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-[6px] bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] shrink-0">
                    <MdMenuBook className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[var(--ink)] truncate">
                      {subject}
                    </div>
                    <div className="text-[12px] text-[var(--muted)] tabular-nums">
                      {count} Questions
                    </div>
                  </div>
                </div>
                <MdArrowForward className="w-4 h-4 text-[var(--muted)] shrink-0" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
