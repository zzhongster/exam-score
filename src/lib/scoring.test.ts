import { describe, it, expect } from 'vitest';
import type { Exam } from '../types/exam';
import type { ScoreState } from './scoring';
import { score, blankUid, createInitialState, examMaxScores, countGradableItems } from './scoring';

// 小型测试卷：2 选择题(各3分) + 1 主观题(2小问、共3空：2+2+2)，满分 12
const fixture = {
  id: 'test',
  region: '测试',
  year: 2024,
  subject: '测试',
  title: 'Fixture',
  totalScore: 12,
  questions: [
    { no: 1, kind: 'mc', stem: 'q1', options: ['甲', '乙'], answer: 'A', points: 3 },
    { no: 2, kind: 'mc', stem: 'q2', options: ['甲', '乙'], answer: 'B', points: 3 },
    {
      no: 3,
      kind: 'subjective',
      parts: [
        { q: 'p1', blanks: [{ answer: 'x', points: 2 }, { answer: 'y', points: 2 }] },
        { q: 'p2', blanks: [{ answer: 'z', points: 2 }] },
      ],
    },
  ],
} satisfies Exam;

// 三个空的 uid 速记
const B = { p1a: blankUid(3, 0, 0), p1b: blankUid(3, 0, 1), p2a: blankUid(3, 1, 0) };

const stateWith = (partial: Partial<ScoreState>): ScoreState => ({ mc: {}, judge: {}, points: {}, ...partial });

describe('blankUid', () => {
  it('格式为 题号-小问-空', () => {
    expect(blankUid(16, 1, 0)).toBe('16-1-0');
  });
});

describe('score', () => {
  it('空状态：0 分、0 已判', () => {
    const r = score(fixture, createInitialState(fixture));
    expect(r.total).toBe(0);
    expect(r.answered).toBe(0);
  });

  it('全对：满分 12，已判 5（2 选择 + 3 空）', () => {
    const r = score(fixture, stateWith({
      mc: { 1: 'A', 2: 'B' },
      judge: { [B.p1a]: 'right', [B.p1b]: 'right', [B.p2a]: 'right' },
    }));
    expect(r.mcScore).toBe(6);
    expect(r.subjectiveScore).toBe(6);
    expect(r.total).toBe(12);
    expect(r.answered).toBe(5);
    expect(r.byQuestion).toEqual({ 1: 3, 2: 3, 3: 6 });
  });

  it('全错：0 分，但已判仍为 5', () => {
    const r = score(fixture, stateWith({
      mc: { 1: 'B', 2: 'A' },
      judge: { [B.p1a]: 'wrong', [B.p1b]: 'wrong', [B.p2a]: 'wrong' },
    }));
    expect(r.total).toBe(0);
    expect(r.answered).toBe(5);
  });

  it('部分正确：逐题分数正确', () => {
    const r = score(fixture, stateWith({
      mc: { 1: 'A', 2: 'A' }, // 1 对 2 错
      judge: { [B.p1a]: 'right', [B.p1b]: 'wrong', [B.p2a]: 'right' }, // 对 错 对
    }));
    expect(r.byQuestion).toEqual({ 1: 3, 2: 0, 3: 4 });
    expect(r.total).toBe(7);
    expect(r.answered).toBe(5);
  });

  it('用户修改分值：判对的空按改后的分值计', () => {
    const r = score(fixture, stateWith({
      judge: { [B.p1a]: 'right' },
      points: { [B.p1a]: 5 }, // 原 2 分改成 5 分
    }));
    expect(r.byQuestion[3]).toBe(5);
    expect(r.total).toBe(5);
  });

  it('未判的空即使改了分值也不计分', () => {
    const r = score(fixture, stateWith({ points: { [B.p1a]: 9 } }));
    expect(r.total).toBe(0);
  });

  it('忽略与本卷无关的陈旧判定（不计分也不计入已判）', () => {
    const r = score(fixture, stateWith({ judge: { '99-0-0': 'right' } }));
    expect(r.total).toBe(0);
    expect(r.answered).toBe(0);
  });
});

describe('createInitialState', () => {
  it('预填所有空的原始分值，选择/判定为空', () => {
    const s = createInitialState(fixture);
    expect(s.mc).toEqual({});
    expect(s.judge).toEqual({});
    expect(s.points).toEqual({ [B.p1a]: 2, [B.p1b]: 2, [B.p2a]: 2 });
  });
});

describe('examMaxScores', () => {
  it('分卷满分 = 选择 6 主观 6 合计 12', () => {
    expect(examMaxScores(fixture)).toEqual({ mc: 6, subjective: 6, total: 12 });
  });
  it('合计应等于 totalScore（数据自洽）', () => {
    expect(examMaxScores(fixture).total).toBe(fixture.totalScore);
  });
});

describe('countGradableItems', () => {
  it('可判项 = 2 选择 + 3 空 = 5', () => {
    expect(countGradableItems(fixture)).toEqual({ mc: 2, blanks: 3, total: 5 });
  });
});
