import { useState, useEffect, useCallback } from 'react';
import type { Exam } from '../types/exam';
import type { ScoreState } from '../lib/scoring';
import { createInitialState } from '../lib/scoring';

// 答题状态 + localStorage 持久化（CLAUDE.md §7.2）：按 examId 存，刷新不丢，重置清除。
const storageKey = (examId: string) => `exam-score:${examId}`;

function load(exam: Exam): ScoreState {
  try {
    const raw = localStorage.getItem(storageKey(exam.id));
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ScoreState>;
      // 合并：缺字段用初始值兜底（兼容旧数据 / 新增空时的分值预填）
      const init = createInitialState(exam);
      return {
        mc: parsed.mc ?? {},
        judge: parsed.judge ?? {},
        points: { ...init.points, ...(parsed.points ?? {}) },
      };
    }
  } catch {
    /* 解析失败则用初始态 */
  }
  return createInitialState(exam);
}

export function useExamState(exam: Exam) {
  const [state, setState] = useState<ScoreState>(() => load(exam));

  // 切换卷子时重新载入
  useEffect(() => {
    setState(load(exam));
  }, [exam]);

  // 任何变化持久化
  useEffect(() => {
    localStorage.setItem(storageKey(exam.id), JSON.stringify(state));
  }, [exam.id, state]);

  const selectMc = useCallback((no: number, letter: string) => {
    setState((s) => ({ ...s, mc: { ...s.mc, [no]: letter } }));
  }, []);

  // 再点同一档则取消（与参考交互一致）
  const toggleJudge = useCallback((uid: string, v: 'right' | 'wrong') => {
    setState((s) => {
      const judge = { ...s.judge };
      if (judge[uid] === v) delete judge[uid];
      else judge[uid] = v;
      return { ...s, judge };
    });
  }, []);

  const setPoints = useCallback((uid: string, n: number) => {
    setState((s) => ({ ...s, points: { ...s.points, [uid]: n } }));
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(storageKey(exam.id));
    setState(createInitialState(exam));
  }, [exam]);

  return { state, selectMc, toggleJudge, setPoints, reset };
}
