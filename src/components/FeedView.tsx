import React, { useMemo, useState } from 'react';
import { MdNorthEast } from './MaterialIcons';
import {
  EXAM_DIRECTORY_CATEGORIES,
  DirectoryExamItem,
} from '../data/examDirectory';
import {
  OfficialNotice,
  PracticeQuestion,
  SubjectName,
  UpcomingMock,
} from '../data/examData';
import { ExamEmblem } from './ExamEmblem';
import { PyqPdfModal } from './PyqPdfModal';
import { HeroSlider } from './HeroSlider';

interface FeedViewProps {
  upcomingMocks: UpcomingMock[];
  notices: OfficialNotice[];
  questions: PracticeQuestion[];
  searchQuery: string;
  selectedCategoryId?: string | null;
  onSelectCategoryId?: (catId: string | null) => void;
  onSearchChange: (q: string) => void;
  onOpenExamPractice: (
    examId: string,
    subject?: SubjectName,
    mode?: 'chapter' | 'paper'
  ) => void;
  onOpenSubjectPractice: (subject: SubjectName) => void;
  onOpenQuestionPractice: (
    questionId: number,
    queue?: PracticeQuestion[],
    contextLabel?: string
  ) => void;
  onOpenRandomPractice: () => void;
  onStartCrashCourse: () => void;
  onOpenMocks: () => void;
  onOpenExamsDirectory?: () => void;
}

const DownloadTrayIcon: React.FC<{ className?: string }> = ({
  className = 'w-3.5 h-3.5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);

export const FeedView: React.FC<FeedViewProps> = ({
  questions,
  searchQuery,
  selectedCategoryId = null,
  onSelectCategoryId,
  onSearchChange,
  onOpenExamPractice,
  onOpenQuestionPractice,
  onStartCrashCourse,
  onOpenMocks,
}) => {
  const [localCatFilter, setLocalCatFilter] = useState<string | null>(null);
  const [pdfModalExam, setPdfModalExam] = useState<{
    exam: DirectoryExamItem;
    categoryId: string;
  } | null>(null);

  const activeCategoryId =
    onSelectCategoryId !== undefined ? selectedCategoryId : localCatFilter;

  const setCategoryFilter = (catId: string | null) => {
    if (onSelectCategoryId) {
      onSelectCategoryId(catId);
    } else {
      setLocalCatFilter(catId);
    }
  };

  const visibleCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXAM_DIRECTORY_CATEGORIES.filter((cat) => {
      if (activeCategoryId && cat.id !== activeCategoryId) return false;
      if (!q) return true;
      return (
        cat.title.toLowerCase().includes(q) ||
        cat.shortLabel.toLowerCase().includes(q) ||
        cat.exams.some((ex) => ex.name.toLowerCase().includes(q))
      );
    }).map((cat) => {
      if (!q) return cat;
      const matchesCat =
        cat.title.toLowerCase().includes(q) ||
        cat.shortLabel.toLowerCase().includes(q);
      if (matchesCat) return cat;
      return {
        ...cat,
        exams: cat.exams.filter((ex) => ex.name.toLowerCase().includes(q)),
      };
    });
  }, [activeCategoryId, searchQuery]);

  const handleBrowseExams = () => {
    const el = document.getElementById('exam-directory-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[var(--bg)] text-[var(--body)]">
      <HeroSlider
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onSearchSubmit={onStartCrashCourse}
        onOpenExam={(examId, mode) =>
          onOpenExamPractice(examId, undefined, mode)
        }
        onOpenMocks={onOpenMocks}
        onBrowseExams={handleBrowseExams}
      />

      <div
        id="exam-directory-section"
        className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-16"
      >
        {/* Directory Intro Header */}
        <header className="pb-6">
          <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--muted)]">
            GOVRESULTNOW QUESTIONS
          </div>
          <h2 className="mt-2 text-[26px] sm:text-[32px] font-bold tracking-tight text-[var(--ink)] leading-[1.2] text-balance">
            Previous year questions with solutions
          </h2>
          <p className="mt-2.5 text-[14px] sm:text-[15px] text-[var(--body)] leading-[1.6] max-w-[60ch]">
            Free past papers for JEE, NEET, UPSC, NDA, SSC, Railways, Teaching and Banking, organised chapter-wise and paper-wise.
          </p>

          {/* Category Filter Chips Row */}
          <div
            role="group"
            aria-label="Filter by exam category"
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {EXAM_DIRECTORY_CATEGORIES.map((cat) => {
              const isSelected = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setCategoryFilter(isSelected ? null : cat.id)
                  }
                  aria-pressed={isSelected}
                  className={`px-2.5 py-1.5 rounded-[7px] border text-[12px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--brand-text)]'
                      : 'bg-[var(--card)] border-[var(--border)] text-[var(--ink)] hover:bg-[var(--bg-alt)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: cat.dotHex }}
                  />
                  <span>{cat.shortLabel}</span>
                  <span
                    className={`tabular-nums text-[11.5px] ${
                      isSelected ? 'opacity-80' : 'text-[var(--muted)]'
                    }`}
                  >
                    {cat.exams.length}
                  </span>
                </button>
              );
            })}

            {activeCategoryId && (
              <button
                type="button"
                onClick={() => setCategoryFilter(null)}
                className="px-2.5 py-1.5 text-[12px] font-medium text-[var(--accent)] hover:underline whitespace-nowrap cursor-pointer"
              >
                Show all
              </button>
            )}
          </div>
        </header>

        {/* Categorized Exam Sections */}
        {visibleCategories.length === 0 ? (
          <div className="mt-4 border border-[var(--border)] bg-[var(--card)] rounded-[10px] p-8 text-center space-y-3">
            <div className="text-[15px] font-semibold text-[var(--ink)]">
              No exams matched &ldquo;{searchQuery}&rdquo;
            </div>
            <p className="text-[13px] text-[var(--muted)]">
              Clear your filter or browse all exam categories.
            </p>
            <button
              type="button"
              onClick={() => setCategoryFilter(null)}
              className="px-4 py-2 text-[12.5px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] rounded-[6px] cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-11">
            {visibleCategories.map((category) => (
              <section
                key={category.id}
                id={`category-${category.id}`}
                aria-labelledby={`heading-${category.id}`}
              >
                <div className="flex items-baseline gap-2.5 mb-4">
                  <h2
                    id={`heading-${category.id}`}
                    className="text-[17px] sm:text-[18px] font-semibold text-[var(--ink)] tracking-tight"
                  >
                    {category.title}
                  </h2>
                  <span className="text-[12.5px] text-[var(--muted)] tabular-nums whitespace-nowrap">
                    {category.exams.length}{' '}
                    {category.exams.length === 1 ? 'exam' : 'exams'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {category.exams.map((exam) => (
                    <article
                      key={exam.id}
                      className="border border-[var(--border)] bg-[var(--card)] rounded-[10px] p-4 flex flex-col justify-between gap-3.5 hover:border-[var(--border-strong)] transition-colors min-w-0"
                    >
                      {/* Card Header: Emblem + Title + Subtitle */}
                      <div className="flex items-start gap-3 min-w-0">
                        <ExamEmblem exam={exam} categoryId={category.id} />
                        <div className="min-w-0">
                          <h3 className="text-[14px] font-semibold text-[var(--ink)] leading-snug">
                            {exam.name}
                          </h3>
                          <p className="text-[12px] text-[var(--muted)] leading-snug mt-0.5">
                            Previous Years Questions with Solutions
                          </p>
                        </div>
                      </div>

                      {/* Middle Action Buttons: Chapter-wise | Paper-wise */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenExamPractice(
                              exam.catalogExamId,
                              undefined,
                              'chapter'
                            )
                          }
                          className="py-1.5 px-2.5 text-[12px] font-medium text-[var(--ink)] bg-[var(--bg-alt)] hover:bg-[var(--divider)] border border-[var(--border)] rounded-[6px] text-center whitespace-nowrap transition-colors cursor-pointer"
                        >
                          Chapter-wise
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenExamPractice(
                              exam.catalogExamId,
                              undefined,
                              'paper'
                            )
                          }
                          className="py-1.5 px-2.5 text-[12px] font-medium text-[var(--ink)] bg-[var(--bg-alt)] hover:bg-[var(--divider)] border border-[var(--border)] rounded-[6px] text-center whitespace-nowrap transition-colors cursor-pointer"
                        >
                          Paper-wise
                        </button>
                      </div>

                      {/* Bottom Footer Row: Mock tests and practice | PYQ PDFs */}
                      <div className="pt-2.5 border-t border-[var(--divider)] flex items-center justify-between gap-2 text-[12px]">
                        <button
                          type="button"
                          onClick={onOpenMocks}
                          className="text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
                        >
                          <span>Mock tests and practice</span>
                          <MdNorthEast className="w-3 h-3 shrink-0" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPdfModalExam({ exam, categoryId: category.id })
                          }
                          className="text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline inline-flex items-center gap-1 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                        >
                          <DownloadTrayIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>PYQ PDFs</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* PYQ PDFs Modal */}
      <PyqPdfModal
        exam={pdfModalExam?.exam ?? null}
        categoryId={pdfModalExam?.categoryId ?? 'jee'}
        questions={questions}
        onClose={() => setPdfModalExam(null)}
        onOpenExamPaperMode={(catalogExamId) =>
          onOpenExamPractice(catalogExamId, undefined, 'paper')
        }
        onOpenQuestion={(qId, queue, label) =>
          onOpenQuestionPractice(qId, queue, label)
        }
      />
    </div>
  );
};
