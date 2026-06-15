import type { McQuestion } from '../types/exam';
import ScreenshotToggle from './ScreenshotToggle';

interface Props {
  question: McQuestion;
  examId: string;
  picked?: string; // 学生所选字母
  onPick: (no: number, letter: string) => void;
}

const LETTERS = 'ABCDEFGH';

// 选择题卡（CLAUDE.md §7.2）：点选 → 着色；答对 "✓ 答对了"，答错 "✕ 正确答案 X" 并虚线标出正确项。
export default function McQuestionCard({ question, examId, picked, onPick }: Props) {
  const { no, stem, options, answer } = question;
  const isCorrect = picked === answer;

  return (
    <div className="rounded-2xl border border-line bg-card p-3.5 shadow-card">
      <div className="mb-3 whitespace-pre-wrap text-[15px] font-semibold leading-relaxed">
        <span className="mr-1.5 inline-flex h-6 min-w-[26px] items-center justify-center rounded-md bg-ink px-1.5 align-[1px] text-[13px] font-extrabold text-white">
          {no}
        </span>
        {stem}
      </div>

      <div className="flex flex-col gap-2">
        {options.map((text, i) => {
          const letter = LETTERS[i];
          const isPicked = picked === letter;
          const isAnswerSlot = !!picked && !isCorrect && letter === answer;

          let cls = 'border-line bg-white';
          let labelCls = 'bg-slate-100 text-ink-soft';
          if (isPicked && isCorrect) {
            cls = 'border-right bg-right-soft';
            labelCls = 'bg-right text-white';
          } else if (isPicked && !isCorrect) {
            cls = 'border-wrong bg-wrong-soft';
            labelCls = 'bg-wrong text-white';
          } else if (isAnswerSlot) {
            cls = 'border-right border-dashed';
            labelCls = 'bg-right text-white';
          }

          return (
            <button
              key={letter}
              type="button"
              onClick={() => onPick(no, letter)}
              className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-[10px] border-[1.5px] px-3 py-2 text-left text-[14.5px] leading-snug transition active:scale-[.99] ${cls}`}
            >
              <span
                className={`flex h-6 w-6 flex-none items-center justify-center rounded-md text-[13px] font-extrabold ${labelCls}`}
              >
                {letter}
              </span>
              <span className="flex-1">{text}</span>
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="mt-2.5 text-[13px] font-bold">
          {isCorrect ? (
            <span className="text-right">✓ 答对了</span>
          ) : (
            <span className="text-wrong">✕ 答错了 · 正确答案 {answer}</span>
          )}
        </div>
      )}

      <ScreenshotToggle images={question.images} examId={examId} />
    </div>
  );
}
