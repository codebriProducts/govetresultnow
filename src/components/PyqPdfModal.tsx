import React, { useEffect, useMemo } from 'react';
import {
  MdArrowForward,
  MdClose,
  MdDescription,
  MdOpenInNew,
} from './MaterialIcons';
import { DirectoryExamItem } from '../data/examDirectory';
import { EXAM_CATALOG, PracticeQuestion } from '../data/examData';
import { ExamEmblem } from './ExamEmblem';

interface PyqPdfModalProps {
  exam: DirectoryExamItem | null;
  categoryId: string;
  questions: PracticeQuestion[];
  onClose: () => void;
  onOpenExamPaperMode: (catalogExamId: string) => void;
  onOpenQuestion: (questionId: number, queue: PracticeQuestion[], label: string) => void;
}

export const PyqPdfModal: React.FC<PyqPdfModalProps> = ({
  exam,
  categoryId,
  questions,
  onClose,
  onOpenExamPaperMode,
  onOpenQuestion,
}) => {
  useEffect(() => {
    if (!exam) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [exam, onClose]);

  const matchedQuestions = useMemo(() => {
    if (!exam) return [];
    const byExamId = questions.filter((q) => q.examId === exam.catalogExamId);
    if (byExamId.length > 0) return byExamId;
    const catalogEntry = EXAM_CATALOG.find((c) => c.id === exam.catalogExamId);
    const subjects = catalogEntry?.subjects ?? [];
    const bySubject = questions.filter((q) => subjects.includes(q.subject));
    return bySubject.length > 0 ? bySubject : questions.slice(0, 12);
  }, [exam, questions]);

  const yearGroups = useMemo(() => {
    const map = new Map<number, PracticeQuestion[]>();
    for (const q of matchedQuestions) {
      const list = map.get(q.year) ?? [];
      list.push(q);
      map.set(q.year, list);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [matchedQuestions]);

  if (!exam) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pyq-pdf-modal-title"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[var(--scrim)]"
      />

      <div className="relative w-full max-w-[540px] bg-[var(--card)] border border-[var(--border)] rounded-[12px] shadow-[var(--float-shadow)] overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--border)] flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ExamEmblem exam={exam} categoryId={categoryId} />
            <div className="min-w-0">
              <h2
                id="pyq-pdf-modal-title"
                className="text-[16px] font-semibold text-[var(--ink)] truncate"
              >
                {exam.name} — PYQ Papers &amp; PDFs
              </h2>
              <p className="text-[12px] text-[var(--muted)] mt-0.5 tabular-nums">
                {exam.papersCount} · {matchedQuestions.length} solved questions ready
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close PYQ PDFs modal"
            className="w-8 h-8 -mr-1 flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-alt)] rounded-[6px] cursor-pointer shrink-0"
          >
            <MdClose className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[65vh] overflow-y-auto">
          {(exam.pdfAssetUrl || exam.csvAssetUrl) && (
            <div className="p-3.5 border border-[var(--accent-border)] bg-[var(--accent-soft)] rounded-[8px] space-y-2.5">
              <div className="text-[12px] font-semibold text-[var(--accent-ink)]">
                Official Bundled Paper Archive
              </div>
              <div className="flex flex-wrap gap-2">
                {exam.pdfAssetUrl && (
                  <a
                    href={exam.pdfAssetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] rounded-[6px] transition-colors"
                  >
                    <MdDescription className="w-3.5 h-3.5" />
                    <span>Open 5-Year PYQ PDF</span>
                    <MdOpenInNew className="w-3 h-3" />
                  </a>
                )}
                {exam.csvAssetUrl && (
                  <a
                    href={exam.csvAssetUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium bg-[var(--card)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--ink)] rounded-[6px] transition-colors"
                  >
                    <MdDescription className="w-3.5 h-3.5 text-[var(--muted)]" />
                    <span>Download Shift-2 CSV</span>
                  </a>
                )}
              </div>
            </div>
          )}

          <div>
            <div className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--muted)] mb-2">
              Year-Wise Solved Question Sets
            </div>
            <div className="border border-[var(--border)] rounded-[8px] divide-y divide-[var(--divider)] overflow-hidden">
              {yearGroups.map(([year, list]) => (
                <div
                  key={year}
                  className="px-3.5 py-2.5 bg-[var(--card)] hover:bg-[var(--bg-alt)] flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[var(--ink)] tabular-nums">
                      {exam.name} {year} Solved Set
                    </div>
                    <div className="text-[11.5px] text-[var(--muted)] truncate tabular-nums">
                      {list.length} questions · Verified keys &amp; solutions
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenQuestion(
                        list[0].id,
                        list,
                        `${exam.name} · ${year} Paper`
                      );
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium bg-[var(--bg-alt)] hover:bg-[var(--divider)] border border-[var(--border)] text-[var(--ink)] rounded-[6px] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Solve Set</span>
                    <MdArrowForward className="w-3.5 h-3.5 text-[var(--muted)]" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[var(--border)] bg-[var(--bg-alt)] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenExamPaperMode(exam.catalogExamId);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[12.5px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] rounded-[6px] cursor-pointer"
          >
            <span>Open Paper-wise Archive</span>
            <MdArrowForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
