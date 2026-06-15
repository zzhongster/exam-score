import type { McQuestion } from '../types/exam';
import ScreenshotToggle from './ScreenshotToggle';

const LETTERS = 'ABCDEFGH';
const stripNo = (s: string) => s.replace(/^\s*\d+\s*[.、．]\s*/, '');

interface Props {
  questions: McQuestion[]; // 同组：连续 mc + images 相同（一图/一篇多题）
  examId: string;
  picks: Record<number, string>;
  onPick: (no: number, letter: string) => void;
}

// 题组卡片（CLAUDE.md §7.2 的扩展）：共享材料/原图在顶部显示一次，
// 下面每道小题一行作答、自动判分。用于听力选图、完形、阅读等"一图/一篇多题"。
export default function McGroupCard({ questions, examId, picks, onPick }: Props) {
  const first = questions[0];
  const groupTitle = (first.section ?? '').replace(/^[AB]卷\s*·\s*/, '');
  const stripped = questions.map((q) => stripNo(q.stem));
  // 各题"去题号后的题干"高度多样 → 逐题显示问题（阅读/听对话）；否则只显题号+选项（听选图/完形）
  const showPerStem = new Set(stripped).size > questions.length / 2;

  return (
    <div className="rounded-2xl border border-line bg-card p-3.5 shadow-card">
      {groupTitle && <div className="mb-2 text-[15px] font-bold leading-relaxed">{groupTitle}</div>}
      {!showPerStem && (
        <div className="mb-1 whitespace-pre-wrap text-sm text-ink-soft">{stripped[0]}</div>
      )}
      <ScreenshotToggle images={first.images} examId={examId} />

      <div className="mt-3 divide-y divide-line">
        {questions.map((q, idx) => {
          const picked = picks[q.no];
          const isCorrect = picked === q.answer;
          // 仅当选项本身就是"图X"或纯字母（即只指代图/选项，无实义文字）才用横向圆圈；
          // 其余（中文词、英文词、答语等）必须显示文字
          const compact = q.options.every(
            (o) => /^图\s*[A-Z]$/.test(o.trim()) || /^[A-Za-z]$/.test(o.trim()),
          );
          return (
            <div key={q.no} className="py-2.5 first:pt-1">
              {showPerStem && (
                <div className="mb-2 whitespace-pre-wrap text-sm font-medium">
                  <span className="tabular-nums">{q.no}.</span> {stripped[idx]}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2">
                {!showPerStem && (
                  <span className="w-7 flex-none text-sm font-bold tabular-nums text-ink-soft">
                    {q.no}.
                  </span>
                )}
                {q.options.map((opt, i) => {
                  const letter = LETTERS[i];
                  const isPicked = picked === letter;
                  const isAnswerSlot = !!picked && !isCorrect && letter === q.answer;
                  let cls = 'border-line bg-white text-ink';
                  if (isPicked && isCorrect) cls = 'border-right bg-right text-white';
                  else if (isPicked && !isCorrect) cls = 'border-wrong bg-wrong text-white';
                  else if (isAnswerSlot) cls = 'border-right border-dashed text-right';
                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => onPick(q.no, letter)}
                      className={`flex min-h-[40px] items-center gap-1.5 rounded-lg border-[1.5px] text-sm font-semibold transition active:scale-95 ${cls} ${
                        compact ? 'w-10 justify-center' : 'px-3'
                      }`}
                    >
                      <span className="font-bold">{letter}</span>
                      {!compact && <span className="font-normal">{opt}</span>}
                    </button>
                  );
                })}
                {picked && (
                  <span className={`ml-1 text-xs font-bold ${isCorrect ? 'text-right' : 'text-wrong'}`}>
                    {isCorrect ? '✓' : `✕ ${q.answer}`}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
