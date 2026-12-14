import React, { useEffect, useState } from 'react';
import { MdArrowForward, MdCheckCircle, MdSchedule, MdTimer } from './MaterialIcons';
import { PracticeQuestion, UpcomingMock } from '../data/examData';
import { AdSlot } from './AdSlot';

interface MockTestsViewProps {
  upcomingMocks: UpcomingMock[];
  practiceQuestions: PracticeQuestion[];
  onPracticeExam: (examTag: UpcomingMock['exam']) => void;
}

export const MockTestsView: React.FC<MockTestsViewProps> = ({
  upcomingMocks,
  practiceQuestions,
  onPracticeExam,
}) => {
  const sprintQuestions = practiceQuestions.slice(0, 5);
  const [sprintActive, setSprintActive] = useState(false);
  const [sprintSubmitted, setSprintSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    if (!sprintActive || sprintSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSprintSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sprintActive, sprintSubmitted]);

  const startSprint = () => {
    setAnswers({});
    setSecondsLeft(300);
    setSprintSubmitted(false);
    setSprintActive(true);
  };

  const finishSprint = () => {
    setSprintSubmitted(true);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const score = sprintQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      <AdSlot variant="leaderboard" slotId="6666666666" />

      {/* Live 5-Question Timed Mini-Mock */}
      <section className="border border-[var(--border)] p-5 sm:p-6 bg-[var(--surface-elevated)] rounded-[10px] shadow-[var(--card-shadow)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 shrink-0 bg-[var(--surface)] border border-[var(--border)] rounded-[6px] flex items-center justify-center text-[var(--brand)]">
              <MdTimer className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-[18px] font-semibold text-[var(--text)]">
                Instant 5-Question Timed Mini-Mock (5 Mins)
              </h1>
              <p className="text-[13px] text-[var(--text-muted)] mt-0.5">
                Practice under live countdown pressure with instant score &amp; official solution review — no sign-up needed.
              </p>
            </div>
          </div>

          {!sprintActive ? (
            <button
              type="button"
              onClick={startSprint}
              className="px-4 py-2 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-[6px]"
            >
              Start Live Mini-Mock
            </button>
          ) : (
            <div className="flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[13px] tabular-nums font-semibold text-[var(--text)] px-3 py-1.5 bg-[var(--surface)] border border-[var(--border)] rounded-[6px]">
                <MdSchedule className="w-4 h-4 text-[var(--text-muted)]" />
                {mins}:{secs}
              </span>
              {sprintSubmitted && (
                <button
                  type="button"
                  onClick={startSprint}
                  className="px-3.5 py-1.5 text-[13px] font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] cursor-pointer rounded-[6px]"
                >
                  Retake
                </button>
              )}
            </div>
          )}
        </div>

        {sprintActive && (
          <div className="mt-6 pt-5 border-t border-[var(--border)] space-y-6">
            {sprintSubmitted && (
              <div className="p-4 bg-[var(--success-soft)] border border-[var(--success-border)] flex flex-wrap items-center justify-between gap-3 rounded-[6px]">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--success)]">
                  <MdCheckCircle className="w-4 h-4" />
                  Mini-Mock Complete — Score:{' '}
                  <span className="tabular-nums">
                    {score} / {sprintQuestions.length}
                  </span>
                </div>
                <span className="text-[13px] font-medium text-[var(--success)] tabular-nums">
                  Accuracy: {Math.round((score / sprintQuestions.length) * 100)}%
                </span>
              </div>
            )}

            {sprintQuestions.map((q, qIdx) => (
              <div
                key={q.id}
                className="pb-5 border-b border-[var(--border)] last:border-none last:pb-0"
              >
                <p className="font-serif-title text-[var(--text)]">
                  <span className="font-sans text-[14px] tabular-nums text-[var(--text-muted)] mr-2">
                    Q{qIdx + 1}.
                  </span>
                  {q.question}
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const chosen = answers[q.id] === oIdx;
                    const isCorrect = q.correctIndex === oIdx;
                    let cls =
                      'border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] text-[var(--text)]';
                    if (!sprintSubmitted && chosen) {
                      cls =
                        'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--text)] font-medium';
                    } else if (sprintSubmitted && isCorrect) {
                      cls =
                        'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)] font-medium';
                    } else if (sprintSubmitted && chosen && !isCorrect) {
                      cls =
                        'border-[var(--error-border)] bg-[var(--error-soft)] text-[var(--error)]';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={sprintSubmitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 text-[13px] border transition-colors cursor-pointer disabled:cursor-default rounded-[6px] ${cls}`}
                      >
                        <span className="tabular-nums font-medium text-[var(--text-muted)] mr-1.5">
                          ({String.fromCharCode(65 + oIdx)})
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {sprintSubmitted && (
                  <p className="mt-2.5 text-[13px] text-[var(--text-muted)] leading-relaxed">
                    <span className="font-semibold text-[var(--text)]">Solution: </span>
                    {q.explanation}
                  </p>
                )}
              </div>
            ))}

            {!sprintSubmitted && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={finishSprint}
                  className="px-4 py-2 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] cursor-pointer rounded-[6px]"
                >
                  Submit Mini-Mock
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Upcoming National Mock Calendar */}
      <section className="border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden rounded-[10px] shadow-[var(--card-shadow)]">
        <div className="px-5 py-4 border-b border-[var(--border)]">
          <h2 className="text-[16px] font-semibold text-[var(--text)]">
            Upcoming Exam Mock Schedule &amp; PYQ Prep
          </h2>
          <p className="text-[13px] text-[var(--text-muted)] mt-0.5">
            Jump straight into subject PYQs for any upcoming national exam slot.
          </p>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {upcomingMocks.map((mock) => (
            <div
              key={mock.id}
              className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--surface-hover)] transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 shrink-0 mt-0.5 bg-[var(--surface)] border border-[var(--border)] rounded-[6px] flex items-center justify-center text-[var(--text-muted)]">
                  <MdSchedule className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[12px] text-[var(--text-muted)] tabular-nums">
                    {mock.inDaysText} · {mock.dateLabel} · {mock.exam}
                  </div>
                  <h3 className="text-[14px] font-semibold text-[var(--text)] mt-0.5">
                    {mock.title}
                  </h3>
                  <p className="text-[13px] text-[var(--text-muted)] mt-0.5 tabular-nums">
                    {mock.questionsCount} questions · {mock.durationMins} mins
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onPracticeExam(mock.exam)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-[6px]"
              >
                Practice {mock.exam} PYQs
                <MdArrowForward className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
