import React, { useState } from 'react';
import { DirectoryExamItem } from '../data/examDirectory';

interface ExamEmblemProps {
  exam: DirectoryExamItem;
  categoryId: string;
  size?: 'sm' | 'md';
}

export const ExamEmblem: React.FC<ExamEmblemProps> = ({
  exam,
  size = 'md',
}) => {
  const [imgError, setImgError] = useState(false);

  const boxClass =
    size === 'sm'
      ? 'w-7 h-7 rounded-[6px] p-0.5'
      : 'w-11 h-11 rounded-[8px] p-1';

  return (
    <div
      className={`${boxClass} border border-[var(--border)] bg-white flex items-center justify-center shrink-0 overflow-hidden select-none`}
    >
      {!imgError ? (
        <img
          src={exam.iconUrl}
          alt={`${exam.name} emblem`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <span
          className="text-[10px] font-bold tracking-tight"
          style={{ color: exam.accentHex }}
        >
          {exam.shortTag}
        </span>
      )}
    </div>
  );
};
