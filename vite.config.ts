/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base 必须是仓库名（GH Pages 子路径），见 CLAUDE.md §9。
// 截图等 public 资源在运行时要用 import.meta.env.BASE_URL 拼前缀，见 §7.3。
export default defineConfig({
  base: '/exam-score/',
  plugins: [react()],
  test: {
    // 评分引擎是纯函数，node 环境即可；将来若加组件测试再切 jsdom。
    environment: 'node',
    globals: true,
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
