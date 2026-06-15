/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // 设计令牌映射到 Tailwind，方便用 text-ink / bg-paper / text-right 等。
      // 真值定义在 src/design/tokens.css，见 CLAUDE.md §7.4。
      colors: {
        paper: 'var(--paper)',
        card: 'var(--card)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        line: 'var(--line)',
        right: 'var(--right)',
        'right-soft': 'var(--right-bg)',
        wrong: 'var(--wrong)',
        'wrong-soft': 'var(--wrong-bg)',
        accent: 'var(--accent)',
        'accent-2': 'var(--accent-2)',
      },
      fontFamily: {
        sans: ['system-ui', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.06), 0 4px 16px rgba(15,23,42,.05)',
      },
    },
  },
  plugins: [],
};
