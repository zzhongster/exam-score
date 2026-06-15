/**
 * 数据契约 —— 所有学科、所有卷子都用这套类型表达（见 CLAUDE.md §5）。
 * 改这里务必同步更新 scoring.ts、校验脚本、组件与单测。
 */

/** 主观题里的一个"空"：最小评分单位 */
export interface Blank {
  /** 这一空问什么（同一小问有多空时用于区分） */
  label?: string;
  /** 标准答案（展示用文本） */
  answer: string;
  /** 估算分值（UI 可实时修改） */
  points: number;
}

/** 主观题的一个小问：题干 + 一个或多个空 */
export interface SubPart {
  /** 小问题目 */
  q: string;
  /** 该小问的原题截图，相对 public/exams/<examId>/ */
  images?: string[];
  blanks: Blank[];
}

/** 客观题：有唯一正确选项，自动判分 */
export interface McQuestion {
  no: number;
  kind: 'mc';
  /** 分组标签，如 '第Ⅰ卷' */
  section?: string;
  /** 题干；带图表的题用文字还原关键信息 */
  stem: string;
  /** 选项文本，顺序对应 A、B、C、D … */
  options: string[];
  /** 正确选项字母，如 'C' */
  answer: string;
  points: number;
  /** 原题截图 */
  images?: string[];
}

/** 主观题：人工逐空两档自评 */
export interface SubjectiveQuestion {
  no: number;
  kind: 'subjective';
  section?: string;
  /** 如 '16题 · 金属材料' */
  title?: string;
  parts: SubPart[];
  /** 整道大题的原题截图 */
  images?: string[];
}

export type Question = McQuestion | SubjectiveQuestion;

/** 一套卷子 */
export interface Exam {
  /** 唯一标识，== public/exams 下的文件夹名，如 'chengdu-2026-chemistry' */
  id: string;
  region: string;
  year: number;
  subject: string;
  title: string;
  /** 满分（= 全卷所有 points 之和；校验脚本会强制核对） */
  totalScore: number;
  questions: Question[];
  /** 整卷参考答案截图（相对 public/exams/<id>/，附在答题页末尾供对照） */
  answerImages?: string[];
}
