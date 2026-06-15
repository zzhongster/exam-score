import type { Blank } from '../types/exam';

interface Props {
  blank: Blank;
  uid: string;
  judge?: 'right' | 'wrong';
  points: number; // 当前分值（用户改过取改后的，否则原始值）
  onJudge: (uid: string, v: 'right' | 'wrong') => void;
  onPoints: (uid: string, n: number) => void;
}

// 单空（CLAUDE.md §7.2）：标准答案 + 对/错按钮 + 可编辑分值。判分单位是"空"，无半分由产品保证。
export default function BlankRow({ blank, uid, judge, points, onJudge, onPoints }: Props) {
  return (
    <div className="mt-3 first:mt-0">
      {blank.label && (
        <div className="mb-1.5 text-[13px] font-semibold text-ink-soft">{blank.label}</div>
      )}
      <div className="mb-2.5 rounded-[9px] border border-line bg-[#F8FAFC] px-2.5 py-2 text-sm leading-relaxed text-[#334155]">
        <span className="mr-1.5 inline-block text-[11px] font-bold tracking-wide text-accent">
          标准答案
        </span>
        {blank.answer}
      </div>
      <div className="flex items-center gap-2">
        <span className="flex-none whitespace-nowrap text-xs text-ink-soft">
          分值{' '}
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step={0.5}
            value={points}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              onPoints(uid, Number.isNaN(v) || v < 0 ? 0 : v);
            }}
            className="w-[50px] rounded-[7px] border-[1.5px] border-line bg-white px-1 py-1 text-center text-base font-bold tabular-nums text-ink"
          />{' '}
          分
        </span>
        <button
          type="button"
          onClick={() => onJudge(uid, 'right')}
          className={`flex min-h-[42px] flex-1 items-center justify-center rounded-[10px] border-[1.5px] text-[14.5px] font-bold transition active:scale-[.97] ${
            judge === 'right' ? 'border-right bg-right text-white' : 'border-line bg-white text-ink-soft'
          }`}
        >
          ✓ 对
        </button>
        <button
          type="button"
          onClick={() => onJudge(uid, 'wrong')}
          className={`flex min-h-[42px] flex-1 items-center justify-center rounded-[10px] border-[1.5px] text-[14.5px] font-bold transition active:scale-[.97] ${
            judge === 'wrong' ? 'border-wrong bg-wrong text-white' : 'border-line bg-white text-ink-soft'
          }`}
        >
          ✕ 错
        </button>
      </div>
    </div>
  );
}
