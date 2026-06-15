import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { exams } from '../src/data/index';
import type { Exam } from '../src/types/exam';

// 数据校验（CLAUDE.md §5 约束 / §10）。任一不通过即非零退出，CI 会拦住坏数据。

const EXAMS_DIR = join(process.cwd(), 'public', 'exams');

function validateExam(exam: Exam): string[] {
  const errs: string[] = [];
  const where = `[${exam.id}]`;

  // no 在一套卷内唯一
  const seen = new Set<number>();
  for (const q of exam.questions) {
    if (seen.has(q.no)) errs.push(`${where} 题号 no=${q.no} 重复`);
    seen.add(q.no);
  }

  // 分值合计 == totalScore；points >= 0；blanks 不为空；answer 合法；图片存在
  let sum = 0;
  const checkImages = (images: string[] | undefined, tag: string) => {
    for (const file of images ?? []) {
      if (!existsSync(join(EXAMS_DIR, exam.id, file))) {
        errs.push(`${where} ${tag} 截图缺失：public/exams/${exam.id}/${file}`);
      }
    }
  };

  checkImages(exam.answerImages, '参考答案');

  for (const q of exam.questions) {
    checkImages(q.images, `题${q.no}`);
    if (q.kind === 'mc') {
      if (q.points < 0) errs.push(`${where} 题${q.no} points < 0`);
      sum += q.points;
      if (q.options.length < 3) {
        errs.push(`${where} 题${q.no} options 至少 3 项，当前 ${q.options.length}`);
      }
      const idx = q.answer.charCodeAt(0) - 65; // 'A' -> 0
      if (!/^[A-Z]$/.test(q.answer) || idx < 0 || idx >= q.options.length) {
        errs.push(`${where} 题${q.no} answer='${q.answer}' 无法索引到 options`);
      }
    } else {
      q.parts.forEach((part, pi) => {
        checkImages(part.images, `题${q.no} 小问${pi + 1}`);
        if (part.blanks.length === 0) {
          errs.push(`${where} 题${q.no} 小问${pi + 1} blanks 为空`);
        }
        for (const b of part.blanks) {
          if (b.points < 0) errs.push(`${where} 题${q.no} 小问${pi + 1} 某空 points < 0`);
          sum += b.points;
        }
      });
    }
  }

  if (Math.abs(sum - exam.totalScore) > 1e-9) {
    errs.push(`${where} 分值合计 ${sum} != totalScore ${exam.totalScore}`);
  }

  return errs;
}

const allErrs = exams.flatMap(validateExam);

if (allErrs.length > 0) {
  console.error(`✗ 校验未通过（${allErrs.length} 项）：`);
  for (const e of allErrs) console.error('  - ' + e);
  process.exit(1);
}

console.log(`✓ 校验通过：${exams.length} 套卷，全部约束满足。`);
