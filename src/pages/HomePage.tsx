import { useState } from 'react';
import { Link } from 'react-router-dom';
import { exams } from '../data';

// 首页（CLAUDE.md §7.1）：AI 识别声明 + 使用说明 + 卷子两列卡片。
export default function HomePage() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <main className="mx-auto max-w-[600px] px-4 py-8">
      <h1 className="text-2xl font-bold">中考估分</h1>
      <p className="mt-1 text-sm text-ink-soft">考完凭记忆逐题判对错，实时估算总分。</p>

      {/* AI 识别声明 */}
      <div className="mt-4 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-[13px] leading-relaxed text-[#9A3412]">
        ⚠️ 本站的题目、答案、分值均由 <b>AI 视觉识别</b>自动录入，可能存在出入。请结合每套卷
        <b>底部的「参考答案」</b>和题目里的 <b>「🔍 展开原题」</b> 核对；估分结果
        <b>仅供参考</b>。
      </div>

      {/* 使用说明（可点开） */}
      <button
        type="button"
        onClick={() => setShowHelp((v) => !v)}
        className="mt-3 min-h-[40px] text-sm font-semibold text-accent"
      >
        {showHelp ? '▲ 收起使用说明' : '📖 使用说明'}
      </button>
      {showHelp && (
        <div className="mt-1 space-y-1.5 rounded-xl border border-line bg-card px-4 py-3 text-[13px] leading-relaxed text-ink-soft shadow-card">
          <p>· <b className="text-ink">选择题</b>：点你当时选的选项，自动判对错（绿=对、红=错，答错会标出正确答案）。</p>
          <p>· <b className="text-ink">主观题</b>：对照标准答案，自己判「对 / 错」两档（没有半分）；同一档再点一次可取消。</p>
          <p>· <b className="text-ink">分值可改</b>：每空分值是估算值，可直接改，总分实时更新。</p>
          <p>· <b className="text-ink">展开原题</b>：每题 / 每篇可点「🔍 展开原题」看原卷截图对照。</p>
          <p>· <b className="text-ink">参考答案</b>：每套卷的官方答案截图附在该卷页面最后。</p>
          <p>· <b className="text-ink">进度自动保存</b>在本机浏览器，刷新不丢；点「重新估分」清空。</p>
        </div>
      )}

      {exams.length === 0 ? (
        <p className="mt-8 text-ink-soft">还没有卷子。请在 src/data 下录入并注册。</p>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-3.5">
          {exams.map((e) => (
            <li key={e.id}>
              <Link
                to={`/exam/${e.id}`}
                className="flex h-full flex-col rounded-2xl border border-line bg-card p-4 shadow-card transition hover:border-accent active:scale-[.99]"
              >
                <span className="self-start rounded-md bg-[#E6F4F2] px-2 py-0.5 text-xs font-bold text-accent">
                  {e.subject}
                </span>
                <div className="mt-2 font-semibold leading-snug">{e.title}</div>
                <div className="mt-auto pt-3 text-xs tabular-nums text-ink-soft">
                  {e.region} · {e.year} · 满分 {e.totalScore}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
