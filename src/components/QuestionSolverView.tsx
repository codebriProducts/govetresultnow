import React, { useEffect, useState } from 'react';
import {
  MdArrowBack,
  MdArrowForward,
  MdCancel,
  MdCheckCircle,
  MdChevronLeft,
  MdChevronRight,
  MdSchedule,
  MdShuffle,
} from './MaterialIcons';
import { PracticeQuestion } from '../data/examData';
import { AdSlot } from './AdSlot';

interface QuestionSolverViewProps {
  questions: PracticeQuestion[];
  activeQuestionId: number;
  contextLabel: string;
  onSelectQuestion: (questionId: number) => void;
  onBackToQuestions: () => void;
}

export const QuestionSolverView: React.FC<QuestionSolverViewProps> = ({
  questions,
  activeQuestionId,
  contextLabel,
  onSelectQuestion,
  onBackToQuestions,
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [sessionResults, setSessionResults] = useState<
    Record<number, 'correct' | 'wrong'>
  >({});

  const currentIdx = Math.max(
    0,
    questions.findIndex((q) => q.id === activeQuestionId)
  );
  const activeProblem = questions[currentIdx] ?? questions[0] ?? null;

  useEffect(() => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setElapsedSeconds(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeQuestionId]);

  useEffect(() => {
    if (!activeProblem || isSubmitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeProblem, isSubmitted]);

  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx < questions.length - 1;

  const goPrev = () => {
    if (hasPrev) {
      onSelectQuestion(questions[currentIdx - 1].id);
    }
  };

  const goNext = () => {
    if (questions.length === 0) return;
    if (hasNext) {
      onSelectQuestion(questions[currentIdx + 1].id);
    } else {
      onSelectQuestion(questions[0].id);
    }
  };

  const handleShuffleNext = () => {
    if (questions.length <= 1) return;
    const candidates = questions.filter((q) => q.id !== activeProblem?.id);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (pick) onSelectQuestion(pick.id);
  };

  const handleSubmit = () => {
    if (selectedOption === null || !activeProblem) return;
    setIsSubmitted(true);
    setSessionResults((prev) => ({
      ...prev,
      [activeProblem.id]:
        selectedOption === activeProblem.correctIndex ? 'correct' : 'wrong',
    }));
  };

  const handleTryAgain = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setElapsedSeconds(0);
  };

  const formatTimer = (s: number) => {
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${m}:${sec}`;
  };

  if (!activeProblem) {
    return (
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-8">
        <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-8 text-left rounded-[10px] shadow-[var(--card-shadow)]">
          <p className="text-[14px] font-semibold text-[var(--text)]">
            No question found in this set.
          </p>
          <button
            type="button"
            onClick={onBackToQuestions}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-[var(--brand-text)] cursor-pointer rounded-[6px]"
          >
            <MdArrowBack className="w-3.5 h-3.5" />
            Back to Questions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4">
      {/* Top Solver Bar */}
      <div className="border border-[var(--border)] bg-[var(--surface)] p-3 sm:px-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] shadow-[var(--card-shadow)]">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToQuestions}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--border-strong)] text-[13px] font-medium text-[var(--text)] cursor-pointer rounded-[6px] shrink-0"
          >
            <MdArrowBack className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <span>Back to Questions</span>
          </button>

          <div className="min-w-0">
            <div className="text-[12px] font-semibold text-[var(--text)] truncate">
              {contextLabel}
            </div>
            <div className="text-[13px] tabular-nums text-[var(--text-muted)]">
              Question {currentIdx + 1} of {questions.length}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface-elevated)] text-[13px] tabular-nums font-medium text-[var(--text)] rounded-[6px]">
            <MdSchedule className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            {formatTimer(elapsedSeconds)}
          </span>

          <button
            type="button"
            disabled={!hasPrev}
            onClick={goPrev}
            className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 text-[13px] font-medium border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--border-strong)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer rounded-[6px]"
          >
            <MdChevronLeft className="w-4 h-4 text-[var(--text-muted)]" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <button
            type="button"
            onClick={handleShuffleNext}
            title="Jump to a random question"
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--border-strong)] cursor-pointer rounded-[6px]"
          >
            <MdShuffle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <span className="hidden md:inline">Random</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            className="min-h-[36px] inline-flex items-center gap-1 px-3.5 py-1.5 text-[13px] font-medium bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-[var(--brand-text)] cursor-pointer rounded-[6px]"
          >
            <span>{hasNext ? 'Next' : 'First'}</span>
            <MdChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main 2-Column Continuous Solver Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_296px] xl:grid-cols-[1fr_312px] gap-4 items-start">
        {/* Left/Center Continuous Question Card */}
        <article className="min-w-0 border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6 rounded-[10px] shadow-[var(--card-shadow)]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--text-muted)]">
              <span className="tabular-nums font-medium text-[var(--text)]">
                #{activeProblem.id}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[var(--text)]">
                {activeProblem.subject}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeProblem.examRef}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[12px] text-[var(--text-muted)] border border-[var(--border)] tabular-nums rounded-[6px]">
                {activeProblem.accuracy.toFixed(1)}% accuracy
              </span>
              <span className="px-2 py-0.5 text-[12px] text-[var(--text-muted)] border border-[var(--border)] tabular-nums rounded-[6px]">
                {activeProblem.year}
              </span>
            </div>
          </div>

          <h1 className="font-serif-title text-[var(--text)] mt-4">
            {activeProblem.id}. {activeProblem.title}
          </h1>

          <div className="mt-3 px-3.5 py-2.5 bg-[var(--surface)] border border-[var(--border)] text-[13px] text-[var(--text-muted)] rounded-[6px]">
            <span className="font-medium text-[var(--text)]">Exam Focus: </span>
            {activeProblem.objective}
          </div>

          {activeProblem.hasFigureNote && (
            <div className="mt-3 px-3.5 py-2 bg-[var(--warning-soft)] border border-[var(--warning-border)] text-[12px] text-[var(--warning)] rounded-[6px]">
              Visual / diagram-based official SSC question (ID:{' '}
              <span className="tabular-nums font-medium">
                {activeProblem.questionId}
              </span>
              ). Use the official answer key below to verify your choice.
            </div>
          )}

          <p className="text-[15px] text-[var(--text)] leading-relaxed mt-5 font-normal">
            {activeProblem.question}
          </p>

          {activeProblem.statements && activeProblem.statements.length > 0 && (
            <ol className="mt-3.5 space-y-2 pl-5 list-decimal text-[14px] text-[var(--text)] leading-relaxed">
              {activeProblem.statements.map((stmt, sIdx) => (
                <li key={sIdx}>{stmt}</li>
              ))}
            </ol>
          )}

          {/* 4 Options */}
          <div className="mt-6 space-y-2">
            {activeProblem.options.map((opt, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const isRight = optIdx === activeProblem.correctIndex;

              let style =
                'border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] text-[var(--text)]';
              if (!isSubmitted && isSelected) {
                style =
                  'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--text)] font-medium';
              } else if (isSubmitted && isRight) {
                style =
                  'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)] font-medium';
              } else if (isSubmitted && isSelected && !isRight) {
                style =
                  'border-[var(--error-border)] bg-[var(--error-soft)] text-[var(--error)]';
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => setSelectedOption(optIdx)}
                  className={`w-full min-h-[46px] text-left px-4 py-2.5 text-[14px] border transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default rounded-[6px] ${style}`}
                >
                  <span className="tabular-nums text-[13px] font-medium text-[var(--text-muted)] mt-0.5 shrink-0">
                    ({String.fromCharCode(65 + optIdx)})
                  </span>
                  <span className="flex-1 leading-snug">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Action Footer */}
          <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
            {!isSubmitted ? (
              <>
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleSubmit}
                  className="min-h-[40px] px-4 py-2 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer rounded-[6px]"
                >
                  Check Answer
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] cursor-pointer rounded-[6px]"
                >
                  <span>{hasNext ? 'Skip to Next Question' : 'Restart from #1'}</span>
                  <MdArrowForward className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </button>
              </>
            ) : (
              <>
                <div className="text-[13px] font-medium">
                  {selectedOption === activeProblem.correctIndex ? (
                    <span className="inline-flex items-center gap-1.5 text-[var(--success)] tabular-nums">
                      <MdCheckCircle className="w-4 h-4" />
                      Correct Answer ({formatTimer(elapsedSeconds)})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[var(--error)]">
                      <MdCancel className="w-4 h-4" />
                      Incorrect — Correct option is (
                      {String.fromCharCode(65 + activeProblem.correctIndex)})
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTryAgain}
                    className="min-h-[38px] px-3.5 py-1.5 border border-[var(--border)] bg-[var(--surface)] text-[13px] font-medium text-[var(--text)] hover:border-[var(--border-strong)] cursor-pointer rounded-[6px]"
                  >
                    Try Again
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] cursor-pointer rounded-[6px]"
                  >
                    <span>{hasNext ? 'Next Question' : 'Restart Queue'}</span>
                    <MdArrowForward className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>

          {isSubmitted && (
            <div className="mt-4 p-4 bg-[var(--surface)] border border-[var(--border)] text-[13px] text-[var(--text-muted)] leading-relaxed rounded-[6px]">
              <span className="font-semibold text-[var(--text)]">Explanation: </span>
              {activeProblem.explanation}
            </div>
          )}
        </article>

        {/* Right Column: Continuous Question Queue Palette + Non-Dismissible Ads */}
        <aside className="min-w-0 space-y-4">
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 rounded-[10px] shadow-[var(--card-shadow)]">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
                Question Queue
              </span>
              <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                {currentIdx + 1} / {questions.length}
              </span>
            </div>

            <div className="mt-3 max-h-[240px] overflow-y-auto grid grid-cols-5 gap-1.5">
              {questions.map((q) => {
                const isCurrent = q.id === activeProblem.id;
                const status = sessionResults[q.id];
                let btnCls =
                  'border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--border-strong)]';
                if (isCurrent) {
                  btnCls =
                    'border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-text)] font-semibold';
                } else if (status === 'correct') {
                  btnCls =
                    'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)] font-medium';
                } else if (status === 'wrong') {
                  btnCls =
                    'border-[var(--error-border)] bg-[var(--error-soft)] text-[var(--error)] font-medium';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onSelectQuestion(q.id)}
                    title={q.title}
                    className={`py-1.5 text-[12px] tabular-nums border transition-colors cursor-pointer rounded-[6px] ${btnCls}`}
                  >
                    #{q.id}
                  </button>
                );
              })}
            </div>
          </div>

          <AdSlot variant="rectangle" slotId="2222222222" />
          <AdSlot variant="rectangle" slotId="7777777777" />
        </aside>
      </div>
    </div>
  );
};
