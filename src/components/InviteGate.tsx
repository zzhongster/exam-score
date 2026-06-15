import { useState, type ReactNode } from 'react';
import { INVITE_CODE } from '../config';

const STORAGE_KEY = 'exam-score:invited';

// 邀请码门禁（前端软门槛，见 src/config.ts 说明）。验证通过后记到 localStorage，本机免再输。
export default function InviteGate({ children }: { children: ReactNode }) {
  const [ok, setOk] = useState(() => localStorage.getItem(STORAGE_KEY) === '1');
  const [input, setInput] = useState('');
  const [err, setErr] = useState(false);

  if (ok) return <>{children}</>;

  const submit = () => {
    if (input.trim() === INVITE_CODE) {
      localStorage.setItem(STORAGE_KEY, '1');
      setOk(true);
    } else {
      setErr(true);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-[600px] flex-col justify-center px-6">
      <h1 className="text-2xl font-bold">中考估分</h1>
      <p className="mt-2 text-sm text-ink-soft">请输入邀请码进入（向老师获取）。</p>
      <input
        type="text"
        inputMode="text"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setErr(false);
        }}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="邀请码"
        className="mt-5 w-full rounded-xl border-[1.5px] border-line bg-card px-4 py-3 text-base focus:border-accent"
      />
      {err && <p className="mt-2 text-sm text-wrong">邀请码不对，请向老师确认。</p>}
      <button
        type="button"
        onClick={submit}
        className="mt-4 min-h-[48px] w-full rounded-xl bg-accent text-base font-bold text-white active:scale-[.99]"
      >
        进入
      </button>
    </main>
  );
}
