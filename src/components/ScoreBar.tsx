import { fmt } from '../lib/format';

interface Props {
  total: number;
  totalScore: number;
  mcScore: number;
  mcMax: number;
  subjectiveScore: number;
  subjectiveMax: number;
  answered: number;
  gradable: number;
}

// 顶部 sticky 实时分条（CLAUDE.md §7.2 签名元素）：大字总分 + 进度条 + 三个小计。
export default function ScoreBar({
  total,
  totalScore,
  mcScore,
  mcMax,
  subjectiveScore,
  subjectiveMax,
  answered,
  gradable,
}: Props) {
  const pct = totalScore > 0 ? Math.min(100, (total / totalScore) * 100) : 0;
  return (
    <div className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto max-w-[600px] px-4 pb-2.5 pt-3">
        <div className="flex items-baseline justify-between">
          <span className="text-[13px] font-semibold tracking-wide text-ink-soft">当前估分</span>
          <span className="font-extrabold tabular-nums">
            <span className="text-[34px] leading-none text-accent">{fmt(total)}</span>
            <span className="ml-0.5 text-base text-ink-soft">/ {totalScore}</span>
          </span>
        </div>
        <div className="mt-2.5 h-[7px] overflow-hidden rounded-full bg-[#E2E8F0]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2 transition-[width] duration-300 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-2 flex gap-3.5 text-xs tabular-nums text-ink-soft">
          <span>
            选择 <b className="font-bold text-ink">{fmt(mcScore)}</b>/{mcMax}
          </span>
          <span>
            主观 <b className="font-bold text-ink">{fmt(subjectiveScore)}</b>/{subjectiveMax}
          </span>
          <span>
            已判 <b className="font-bold text-ink">{answered}</b>/{gradable}
          </span>
        </div>
      </div>
    </div>
  );
}
