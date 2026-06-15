import type { Exam } from '../types/exam';
import { chengdu2026Chinese } from './exams/chengdu-2026-chinese';
import { chengdu2026Math } from './exams/chengdu-2026-math';
import { chengdu2026English } from './exams/chengdu-2026-english';
import { chengdu2026Physics } from './exams/chengdu-2026-physics';
import { chengdu2026Chemistry } from './exams/chengdu-2026-chemistry';

// 汇总导出所有卷子，供首页列表与答题页查找。
// 新增一套卷：在 ./exams/<id>.ts 写好后 import 进来、加入数组（CLAUDE.md §8）。
export const exams: Exam[] = [
  chengdu2026Chinese,
  chengdu2026Math,
  chengdu2026English,
  chengdu2026Physics,
  chengdu2026Chemistry,
];

export const getExamById = (id: string): Exam | undefined =>
  exams.find((e) => e.id === id);
