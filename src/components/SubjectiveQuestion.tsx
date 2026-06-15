import { useState } from 'react';
import type { SubjectiveQuestion as SubjectiveQ } from '../types/exam';
import { blankUid } from '../lib/scoring';
import { fmt } from '../lib/format';
import BlankRow from './BlankRow';
import ScreenshotToggle from './ScreenshotToggle';

interface Props {
  question: SubjectiveQ;
  examId: string;
  score: number; // 本题当前得分（result.byQuestion[no]）
  judge: Record<string, 'right' | 'wrong'>;
  points: Record<string, number>;
  onJudge: (uid: string, v: 'right' | 'wrong') => void;
  onPoints: (uid: string, n: number) => void;
}

// 主观题（CLAUDE.md §7.2）：折叠分组，层级 = 大题 ▸ 小问 ▸ 空。
export default function SubjectiveQuestion({
  question,
  examId,
  score,
  judge,
  points,
  onJudge,
  onPoints,
}: Props) {
  const [open, setOpen] = useState(true);
  const { no, title, parts } = question;
  const max = parts.reduce((s, p) => s + p.blanks.reduce((t, b) => t + b.points, 0), 0);

  return (
    <div className="mb-3.5 overflow-hidden rounded-2xl border border-line bg-card shadow-card">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2 border-b border-line bg-gradient-to-t from-white to-[#fbfdfd] px-3.5 py-3 text-left"
      >
        <h3 className="text-[15px] font-extrabold">{title ?? `${no}题`}</h3>
        <span className="ml-auto text-xs font-bold tabular-nums text-accent">
          {fmt(score)}/{max}
        </span>
        <span
          className={`text-[13px] text-ink-soft transition-transform ${open ? '' : '-rotate-90'}`}
        >
          ▾
        </span>
      </button>

      {open && (
        <div>
          {parts.map((part, pi) => (
            <div key={pi} className="border-t border-dashed border-line px-3.5 py-3 first:border-t-0">
              <div className="mb-2.5 whitespace-pre-wrap text-[14.5px] font-semibold leading-relaxed">
                {part.q}
              </div>
              {part.blanks.map((blank, bi) => {
                const uid = blankUid(no, pi, bi);
                return (
                  <BlankRow
                    key={bi}
                    blank={blank}
                    uid={uid}
                    judge={judge[uid]}
                    points={points[uid] ?? blank.points}
                    onJudge={onJudge}
                    onPoints={onPoints}
                  />
                );
              })}
              <ScreenshotToggle images={part.images} examId={examId} />
            </div>
          ))}
          <div className="px-3.5 pb-3">
            <ScreenshotToggle images={question.images} examId={examId} />
          </div>
        </div>
      )}
    </div>
  );
}
