import type { Exam, SubjectiveQuestion } from '../types/exam';

/**
 * 评分引擎 —— 纯函数、与框架无关、可测试（见 CLAUDE.md §6）。
 *
 * 评分规则（产品已确认，勿改）：
 *  - 选择题：所选 === 正确答案 → 得满分；否则 0。
 *  - 主观题：判分单位是"空"。某空判 'right' → 得该空分值；'wrong' 或未判 → 0。没有半分。
 *  - 分值可被用户修改：优先用 state.points[uid]，缺省回退到该空的原始 points。
 */

/** 主观题某个"空"的稳定 id：题号-小问下标-空下标 */
export const blankUid = (qNo: number, partIdx: number, blankIdx: number): string =>
  `${qNo}-${partIdx}-${blankIdx}`;

/** 答题状态（运行时，由 UI 维护并持久化到 localStorage） */
export interface ScoreState {
  /** 选择题：题号 -> 所选字母（'A'/'B'/…） */
  mc: Record<number, string>;
  /** 主观题：blankUid -> 判定 */
  judge: Record<string, 'right' | 'wrong'>;
  /** 主观题：blankUid -> 当前分值（用户可改；缺省回退到原始分值） */
  points: Record<string, number>;
}

/** 评分结果 */
export interface ScoreResult {
  total: number;
  mcScore: number;
  subjectiveScore: number;
  /** 每道题得分（题号 -> 分），用于明细展示 */
  byQuestion: Record<number, number>;
  /** 已判数量（已选的选择题 + 已判的空） */
  answered: number;
}

/** 取某空的当前分值：用户改过取改后的，否则取原始分值 */
function blankPoints(state: ScoreState, uid: string, fallback: number): number {
  const v = state.points[uid];
  return typeof v === 'number' && !Number.isNaN(v) && v >= 0 ? v : fallback;
}

/** 计算一道主观题的得分，并统计其中已判的空数 */
function scoreSubjective(q: SubjectiveQuestion, state: ScoreState): { score: number; answered: number } {
  let score = 0;
  let answered = 0;
  q.parts.forEach((part, pi) => {
    part.blanks.forEach((blank, bi) => {
      const uid = blankUid(q.no, pi, bi);
      const judged = state.judge[uid];
      if (judged !== undefined) answered += 1;
      if (judged === 'right') score += blankPoints(state, uid, blank.points);
    });
  });
  return { score, answered };
}

/** 主入口：根据卷子和答题状态算出总分与明细 */
export function score(exam: Exam, state: ScoreState): ScoreResult {
  let mcScore = 0;
  let subjectiveScore = 0;
  let answered = 0;
  const byQuestion: Record<number, number> = {};

  for (const q of exam.questions) {
    if (q.kind === 'mc') {
      const picked = state.mc[q.no];
      if (picked !== undefined) answered += 1;
      const got = picked === q.answer ? q.points : 0;
      byQuestion[q.no] = got;
      mcScore += got;
    } else {
      const r = scoreSubjective(q, state);
      byQuestion[q.no] = r.score;
      subjectiveScore += r.score;
      answered += r.answered;
    }
  }

  return { total: mcScore + subjectiveScore, mcScore, subjectiveScore, byQuestion, answered };
}

/** 生成初始状态：选择题/判定为空，分值用各空的原始值预填 */
export function createInitialState(exam: Exam): ScoreState {
  const points: Record<string, number> = {};
  for (const q of exam.questions) {
    if (q.kind === 'subjective') {
      q.parts.forEach((part, pi) =>
        part.blanks.forEach((blank, bi) => {
          points[blankUid(q.no, pi, bi)] = blank.points;
        }),
      );
    }
  }
  return { mc: {}, judge: {}, points };
}

/** 各部分满分：用于"选择 X/42、主观 Y/43"等分母 */
export function examMaxScores(exam: Exam): { mc: number; subjective: number; total: number } {
  let mc = 0;
  let subjective = 0;
  for (const q of exam.questions) {
    if (q.kind === 'mc') mc += q.points;
    else q.parts.forEach((p) => p.blanks.forEach((b) => (subjective += b.points)));
  }
  return { mc, subjective, total: mc + subjective };
}

/** 可判项数量：用于"已判 X / N"分母 */
export function countGradableItems(exam: Exam): { mc: number; blanks: number; total: number } {
  let mc = 0;
  let blanks = 0;
  for (const q of exam.questions) {
    if (q.kind === 'mc') mc += 1;
    else q.parts.forEach((p) => (blanks += p.blanks.length));
  }
  return { mc, blanks, total: mc + blanks };
}
