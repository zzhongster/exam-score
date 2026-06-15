# 中考估分平台

纯静态、数据驱动的中考估分网站。考完凭记忆逐题判对错，实时算出估计总分；每题可展开原卷截图对照。部署到 GitHub Pages。

> 完整设计说明、领域规则与数据契约见 [CLAUDE.md](./CLAUDE.md)。

## 开发

```bash
npm install
npm run dev        # 本地开发
npm run build      # 构建到 dist/
npm run preview    # 预览构建产物
npm test           # 评分引擎单测（vitest）
npm run test:watch # 单测 watch 模式
npm run validate   # 校验所有卷子数据（分值合计、答案合法、图片齐全）
```

## 录入一套卷（3 步，详见 CLAUDE.md §8）

1. 在 `src/data/exams/<id>.ts` 写一个 `satisfies Exam` 的对象。
2. 把原题逐题裁成图放进 `public/exams/<id>/`，在数据里填 `images`。
3. 在 `src/data/index.ts` 注册导出。

## 当前进度

骨架已搭好、可运行。下一步（见各文件 `TODO`）：
- 按 TDD 实现评分引擎 `src/lib/scoring.ts`（先补 `scoring.test.ts` 断言）。
- 接入答题交互：选择题自动判、主观题对/错、可编辑分值、实时分条、localStorage 持久化。
- 用真实题库替换 `src/data/exams/chengdu-2026-chemistry.ts` 的占位数据，放入原题截图。
