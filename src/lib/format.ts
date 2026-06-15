/** 分数显示：整数原样，非整数保留 1 位小数（分值可改可能产生小数） */
export const fmt = (n: number): number => (Number.isInteger(n) ? n : Math.round(n * 10) / 10);
