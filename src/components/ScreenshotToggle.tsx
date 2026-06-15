import { useState } from 'react';

interface Props {
  images?: string[];
  examId: string;
  /** 折叠按钮文案（默认"原题"，可传"参考答案"等） */
  label?: string;
  alt?: string;
}

// 「展开原题」截图组件（CLAUDE.md §7.3）。
// - 默认折叠；图片懒加载；缺失则不渲染按钮。
// - 路径前缀必须用 import.meta.env.BASE_URL，否则 GH Pages 子路径下会 404。
export default function ScreenshotToggle({ images, examId, label = '原题', alt }: Props) {
  const [open, setOpen] = useState(false);

  if (!images || images.length === 0) return null;

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="min-h-[44px] text-sm text-accent hover:underline"
      >
        {open ? `🔼 收起${label}` : `🔍 展开${label}`}
      </button>
      {open && (
        <div className="mt-2 space-y-2">
          {images.map((file) => (
            <img
              key={file}
              loading="lazy"
              src={`${import.meta.env.BASE_URL}exams/${examId}/${file}`}
              alt={`${alt ?? label} ${file}`}
              className="w-full rounded-lg border border-line"
            />
          ))}
        </div>
      )}
    </div>
  );
}
