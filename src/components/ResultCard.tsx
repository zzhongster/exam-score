import type { Exam } from '../types/exam';
import type { ScoreResult } from '../lib/scoring';
import { fmt } from '../lib/format';

interface Props {
  exam: Exam;
  result: ScoreResult;
  mcMax: number;
  subjectiveMax: number;
  onReset: () => void;
}

// 结果卡（CLAUDE.md §7.2）：总分、选择/主观小计、按大题明细、「重新估分」。
export default function ResultCard({ exam, result, mcMax, subjectiveMax, onReset }: Props) {
  const subjectiveQs = exam.questions.filter((q) => q.kind === 'subjective');

  return (
    <div>
      <div className="rounded-2xl bg-gradient-to-br from-accent to-[#0F766E] p-5 text-white shadow-[0_10px_30px_rgba(13,148,136,.28)]">
        <div className="text-[13px] font-semibold tracking-wide opacity-90">你的估计总分</div>
        <div className="my-1 text-[52px] font-extrabold leading-none tabular-nums">
          {fmt(result.total)}
          <small className="text-[22px] font-bold opacity-80"> / {exam.totalScore}</small>
        </div>

        <div className="mt-3.5 flex gap-2.5">
          <div className="flex-1 rounded-xl bg-white/15 px-3 py-2.5">
            <div className="text-xs opacity-85">选择题</div>
            <div className="text-xl font-extrabold tabular-nums">
              {fmt(result.mcScore)}/{mcMax}
            </div>
          </div>
          <div className="flex-1 rounded-xl bg-white/15 px-3 py-2.5">
            <div className="text-xs opacity-85">主观题</div>
            <div className="text-xl font-extrabold tabular-nums">
              {fmt(result.subjectiveScore)}/{subjectiveMax}
            </div>
          </div>
        </div>

        <div className="mt-3.5 rounded-xl bg-white/10 px-3">
          {subjectiveQs.map((q) => {
            const max = q.parts.reduce((s, p) => s + p.blanks.reduce((t, b) => t + b.points, 0), 0);
            const label = (q.title ?? `${q.no}题`).split(' · ')[0];
            return (
              <div
                key={q.no}
                className="flex justify-between border-b border-white/15 py-2 text-[13px] tabular-nums last:border-b-0"
              >
                <span>{label}</span>
                <span>
                  {fmt(result.byQuestion[q.no] ?? 0)} / {max}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-3.5 block min-h-[46px] w-full rounded-xl border-[1.5px] border-line bg-white text-[15px] font-bold text-ink-soft active:scale-[.99]"
      >
        重新估分
      </button>
      <p className="mx-1.5 mt-3.5 text-center text-xs leading-relaxed text-ink-soft">
        分值依据官方公布的大题总分估算（官方未公布每空分值）。个别带图表的题以文字还原，细节请结合记忆判断。结果仅供自我参考。
      </p>
    </div>
  );
}
