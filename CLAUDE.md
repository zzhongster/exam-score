# 中考估分平台 — 项目指南 (CLAUDE.md)

> 这是给 Claude Code 的持久项目说明。开始任何任务前先读完本文件，并严格遵守其中的**领域规则**和**数据契约**。

---

## 1. 项目目标

一个**纯静态、数据驱动**的中考估分网站，覆盖**所有学科、多套卷子**。学生考完后凭记忆逐题判断对错，程序实时算出估计总分。每道题可**展开查看原卷截图**对照。最终部署到 **GitHub Pages**。

- 范围内：多学科、多年份/多套卷、估分、原题截图对照、本地保存进度、结果明细。
- 范围外：用户系统、后端、数据库、登录、统计上报。**全程无后端。**

---

## 2. 核心产品逻辑（领域规则，务必遵守）

整套系统只有**两类题目原语**，任何学科都用它们组合表达：

1. **客观题 (mc)**：有唯一正确选项 → 学生点选项，程序**自动判**对错。
2. **主观题 (subjective)**：人工评分 → 每个"空"显示标准答案，学生**自评「对 / 错」两档**。

评分规则（不要擅自改）：

- 选择题：所选 === 正确答案 → 得满分；否则 0。
- 主观题：**判分单位是"空"**。某空判"对" → 得该空分值；判"错" → 0。**没有半分**（产品已确认两档）。
- 一个小问可含多个空（如方程式题、双空填空），各空独立判、独立计分。
- **分值可编辑**：配置里给的是估算值（官方通常只公布大题总分），UI 上每个空的分值是输入框，学生可实时微调，改后总分立即重算。
- **结果仅供参考**：界面固定展示该声明。

> 设计依据：自评是估分，主观性不可避免；两档 + 逐空 + 可调分值是"够准又够快"的平衡点。不要为了"更精确"擅自加回半分档或自动判主观题。

---

## 3. 技术栈

| 项 | 选型 | 理由 |
|---|---|---|
| 构建 | **Vite + React + TypeScript** | 静态产物、DX 好、GH Pages 友好；TS 在录题阶段就能编译期发现错误 |
| 样式 | **Tailwind CSS** | 一致、快速；构建期生成，无运行时负担 |
| 路由 | **React Router（HashRouter）** | GH Pages 子路径下刷新不 404，零额外配置 |
| 持久化 | **localStorage** | 无后端也能保存答题进度；按 examId 存（注意：这是真实部署站点，不是 claude.ai artifact，可以用 localStorage） |
| 测试 | **Vitest** | 与 Vite 同源，跑评分引擎单测 |

**成本 / 扩展 / 风险（一句话）**：托管免费；新增学科/卷子只加数据不改代码；主要工作量与风险在"录题"和"截图版权"，见 §8 §12。

---

## 4. 仓库结构

```
exam-score/
├─ public/
│  └─ exams/                          # 原题截图（按卷子分文件夹）
│     └─ chengdu-2026-chemistry/
│        ├─ q1.png  q2.png  ...        # 选择题截图
│        └─ q16.png q16-3.png ...      # 大题 / 小问截图
├─ src/
│  ├─ types/exam.ts                   # 数据契约（见 §5）
│  ├─ data/
│  │  ├─ exams/
│  │  │  └─ chengdu-2026-chemistry.ts # 一套卷 = 一个文件，satisfies Exam
│  │  └─ index.ts                     # 汇总导出所有卷子，供列表页
│  ├─ lib/
│  │  ├─ scoring.ts                   # 纯函数评分引擎（见 §6）
│  │  └─ scoring.test.ts              # 单测，先写测试
│  ├─ hooks/useExamState.ts           # 答题状态 + localStorage 持久化
│  ├─ components/
│  │  ├─ ScoreBar.tsx                 # 顶部实时分条（签名元素）
│  │  ├─ McQuestionCard.tsx           # 选择题卡
│  │  ├─ SubjectiveQuestion.tsx       # 大题（含小问）
│  │  ├─ BlankRow.tsx                 # 单空：标准答案 + 对/错 + 分值输入
│  │  ├─ ScreenshotToggle.tsx         # 「展开原题」截图组件（见 §7.3）
│  │  └─ ResultCard.tsx               # 结果卡
│  ├─ pages/
│  │  ├─ HomePage.tsx                 # 学科 → 卷子列表
│  │  └─ ExamPage.tsx                 # 答题估分页
│  ├─ design/tokens.css               # 设计令牌（见 §7.4）
│  ├─ App.tsx                         # 路由
│  └─ main.tsx
├─ scripts/validate-exams.ts          # 数据校验（见 §10）
├─ .github/workflows/deploy.yml       # GH Pages 部署
├─ vite.config.ts                     # base 改成仓库名
├─ package.json                       # scripts: dev/build/test/validate
├─ README.md
└─ CLAUDE.md
```

---

## 5. 数据模型（数据与代码分离，这是契约）

`src/types/exam.ts`：

```ts
export interface Blank {
  label?: string;     // 这一空问什么（多空时用于区分）
  answer: string;     // 标准答案（展示用文本）
  points: number;     // 估算分值（UI 可改）
}

export interface SubPart {
  q: string;          // 小问题目（题干）
  images?: string[];  // 该小问的原题截图（相对 public/exams/<examId>/）
  blanks: Blank[];
}

export interface McQuestion {
  no: number;
  kind: 'mc';
  section?: string;   // 分组标签，如 '第Ⅰ卷'
  stem: string;       // 题干（带图表的题用文字还原关键信息）
  options: string[];  // [A, B, C, D ...] 的文本
  answer: string;     // 正确选项字母，如 'C'
  points: number;
  images?: string[];  // 原题截图
}

export interface SubjectiveQuestion {
  no: number;
  kind: 'subjective';
  section?: string;
  title?: string;     // 如 '16题 · 金属材料'
  parts: SubPart[];
  images?: string[];  // 整道大题截图
}

export type Question = McQuestion | SubjectiveQuestion;

export interface Exam {
  id: string;         // 'chengdu-2026-chemistry'（== public/exams 下文件夹名）
  region: string;     // '成都'
  year: number;       // 2026 —— 改成卷子的实际年份
  subject: string;    // '化学'
  title: string;      // '2026 成都中考化学'
  totalScore: number; // 85
  questions: Question[];
}
```

**录入约束（校验脚本强制）**：

- 全卷所有 `mc.points` + 所有 `blank.points` 之和 **必须 == `totalScore`**。
- `answer` 必须能索引到 `options`（如 `'C'` 对应第 3 项，且 options 至少有 3 项）。
- `no` 在一套卷内唯一。
- 所有 `images` 路径在 `public/exams/<id>/` 下真实存在。
- `points >= 0`，`blanks` 不为空。

> 任何学科都用这套模型表达：填空题/方程式 = 含一个或多个 blank 的 subpart；作文 = 一个 blank、points 给大分值（学生粗估自评）；选择/判断 = mc。**不要为某学科新增特殊字段**，先尝试用现有原语表达。

---

## 6. 评分引擎（纯函数，必须有单测）

`src/lib/scoring.ts`，与框架无关、可测试：

```ts
export const blankUid = (qNo: number, partIdx: number, blankIdx: number) =>
  `${qNo}-${partIdx}-${blankIdx}`;

export interface ScoreState {
  mc: Record<number, string>;                 // 题号 -> 所选字母
  judge: Record<string, 'right' | 'wrong'>;   // blankUid -> 判定
  points: Record<string, number>;             // blankUid -> 当前分值（可被用户改）
}

export interface ScoreResult {
  total: number;
  mcScore: number;
  subjectiveScore: number;
  byQuestion: Record<number, number>;         // 每道题得分（用于明细）
  answered: number;                           // 已判数量
}

export function score(exam: Exam, state: ScoreState): ScoreResult;
```

**先写测试（TDD）**，至少覆盖：全对 = `totalScore`；全错 = 0；部分正确；修改某空分值后总分相应变化；mc 严格相等比较；未作答的题不计入 `answered`。

---

## 7. UI / UX 要求（沿用已验证的设计，别推倒重来）

### 7.1 页面与路由（HashRouter）

- `#/`：**首页** —— 按学科分组列出所有卷子（卡片：学科、年份、标题、满分）。
- `#/exam/:id`：**答题估分页** —— 单页滚动，三段：选择题 / 主观题 / 结果。

### 7.2 答题估分页

- **顶部 sticky 实时分条（签名元素）**：大字「当前 X / 满分」+ 进度条 + 选择/主观/已判三个小计，始终可见。
- **选择题卡**：显示题号 + 题干 + 纵向 ABCD 选项（带文本）。点选 → 选中项着色，**答对**显示"✓ 答对了"，**答错**显示"✕ 正确答案 X"并把正确项用虚线标出。
- **主观题**：折叠分组（大题）。层级 = 大题 ▸ 小问（显示题目）▸ 空（显示`标准答案` + `对/错`按钮 + `分值`输入框）。再点一次"对/错"可取消。
- **每道题/每小问一个「展开原题」按钮**（见 §7.3）。
- **结果卡**：总分、选择题/主观题分卷小计、按大题明细、「重新估分」按钮。
- 进度自动存 localStorage（按 examId），刷新不丢；重置时清除。

### 7.3 展开原题截图（新功能）

`ScreenshotToggle` 组件，props：`images: string[]`、`examId: string`。

- 默认折叠，显示一个朴素的「🔍 展开原题」按钮；展开后内联显示截图，再点收起。
- 图片**懒加载**：`<img loading="lazy" />`，避免一次性加载整卷图拖慢首屏。
- **路径前缀必须用 `import.meta.env.BASE_URL`**（GH Pages 子路径下 `/public` 资源会带仓库名前缀，写死 `/exams/...` 会 404）：

```tsx
const src = `${import.meta.env.BASE_URL}exams/${examId}/${file}`;
```

- 放置：选择题在选项下方；主观题可在大题级（整题图）或小问级（`SubPart.images`）。优先小问级，更精准对照。
- 图片缺失（`images` 为空或未提供）时不渲染按钮。

### 7.4 设计令牌（直接沿用）

```
--paper:#F7F8FA  --card:#FFFFFF  --ink:#0F172A  --ink-soft:#64748B  --line:#E6E9EF
--right:#15803D（阅卷绿）  --wrong:#DC2626（阅卷红）  --accent:#0E9488（化学青）
字体: system-ui / PingFang SC / Microsoft YaHei；数字用 tabular-nums
```

视觉身份 = "数字化的批改答题卡"：白纸卡片 + 阅卷红绿 + 青色强调。把张扬留给实时分条，其余克制。

### 7.5 质量底线

移动优先；点击区 ≥ 44px；`:focus-visible` 可见焦点；允许缩放（input 字号 16px 防 iOS 聚焦缩放）；`prefers-reduced-motion` 时关动画。

### 7.6 文案

站在用户视角、用主动语态命名（"重新估分"而非"重置 state"）。错误/空态给方向不卖惨。

---

## 8. 录题工作流（本项目主要工作量在这里）

新增一套卷 = 3 步：

1. 在 `src/data/exams/<id>.ts` 写一个 `satisfies Exam` 的对象（题干、选项、标准答案、估算分值）。
2. 把原题逐题裁成图，放进 `public/exams/<id>/`，命名 `q<题号>.png`；小问图用 `q<题号>-<小问>.png`。在数据里填 `images`。
3. 在 `src/data/index.ts` 注册导出。

约定与提示：

- **截图来源**：从官方试卷 PDF/图逐题裁剪。可写个小脚本按坐标切页，或手动裁剪。
- **分值估算**：方程式/计算给大分、普通填空 1 分；逐空相加 == 大题总分（校验会卡）。
- **带图表的选择题**：题干里用文字还原关键信息（如"pH 由高经 7 降到低"），细节交给原题截图。
- 录入草稿可先用 OCR/AI 生成、**人工逐题核对**（答案和分值错了估分就错，务必复核）。

---

## 9. 部署（GitHub Pages）

`vite.config.ts`：

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  base: '/exam-score/',   // ← 改成你的仓库名
  plugins: [react()],
});
```

`.github/workflows/deploy.yml`（push 到 main 自动构建并发布）：

```yaml
name: Deploy
on: { push: { branches: [main] } }
permissions: { contents: read, pages: write, id-token: write }
concurrency: { group: pages, cancel-in-progress: true }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run validate     # 数据校验
      - run: npm test             # 评分单测
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: "${{ steps.d.outputs.page_url }}" }
    steps:
      - id: d
        uses: actions/deploy-pages@v4
```

仓库 Settings → Pages → Source 选 **GitHub Actions**。用 HashRouter 后无需 404.html 兜底。

---

## 10. 校验与测试

`npm run validate`（`scripts/validate-exams.ts`）遍历所有 Exam，检查 §5 的全部约束，**任一不通过即非零退出**（CI 会拦住）。

`npm test` 跑 §6 的评分单测。两者都进 CI（见 deploy.yml），保证"数据错了 / 算分错了"发不出去。

`package.json` scripts：
```json
{ "dev":"vite","build":"tsc && vite build","preview":"vite preview",
  "test":"vitest run","validate":"tsx scripts/validate-exams.ts" }
```

---

## 11. 约束与红线

- **纯静态，无后端，不收集任何个人信息**（不要引入分析/上报/登录）。
- 所有交互在前端完成；不要写假装调用服务器的代码。
- 不要把分值改成只读、不要给主观题加自动判分、不要加回半分档——这些是已确认的产品决策。
- 改数据模型须同步更新：`types`、校验脚本、相关组件、单测。

---

## 12. 风险（PM 视角，需主动告知维护者）

1. **录题劳动量大**：这是真正的成本，所有学科逐题转录 + 裁图。靠"清晰 schema + 校验脚本 + 单测"降低出错返工。
2. **试卷版权**：官方试卷扫描件是他人作品，**公开仓库转载截图可能涉及版权**。建议三选一：① 仓库设为 **private**；② 公开版只放自己转录的文字、不放扫描图；③ 确认已获授权。务必在动手放图前定调。
3. **图片体积**：截图多了拖慢加载/撑大仓库。对策：压缩、`loading="lazy"`、按卷分目录、必要时用图床。
4. **估分准确性**：两档 + 估算分值 + 自评，天然有误差，UI 已声明"仅供参考"。
5. **SPA 路由**：GH Pages 用 HashRouter 规避刷新 404；若改 BrowserRouter 需加 404.html 兜底。

---

## 13. 单套卷"完成"的标准（Definition of Done）

- [ ] 数据文件 `satisfies Exam`，`npm run validate` 通过（分值合计 == 满分、答案合法、图片齐全）。
- [ ] 已在首页注册、可进入答题页。
- [ ] 选择题点选自动判、主观题可对/错、分值可改、总分实时正确。
- [ ] 每题/小问「展开原题」能正确加载截图（含 GH Pages 子路径下）。
- [ ] 刷新后进度保留；重置可清空。
- [ ] 移动端布局正常、`npm test` 通过。

---

## 附：给 Claude Code 的启动提示词

> 读完 `CLAUDE.md`。先搭骨架：Vite + React + TS + Tailwind + React Router(HashRouter) + Vitest。
> 第一阶段只做**一套卷跑通**：
> 1. 实现 `src/types/exam.ts`、`src/lib/scoring.ts`（**先写 `scoring.test.ts` 再实现**）、`scripts/validate-exams.ts`、`package.json` scripts。
> 2. 实现组件与两个页面（首页 + 答题页），含顶部实时分条、选择题自动判、主观题三级结构、可编辑分值、`ScreenshotToggle` 截图组件、结果卡、localStorage 持久化。
> 3. 用 `src/data/exams/chengdu-2026-chemistry.ts` 一套卷做种子数据（我会提供已转录的题库，先用占位图）。
> 4. 配好 `vite.config.ts` 的 base 与 `deploy.yml`。
> 每完成一步跑 `npm test` 和 `npm run validate`，绿了再继续。**先不要批量录其它学科**，等单套流程验收通过。
