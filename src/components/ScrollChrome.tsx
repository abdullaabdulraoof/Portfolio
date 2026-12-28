import { useEffect, useState } from 'react';
import { AlertCircle, ArrowUp, Check } from 'lucide-react';

export type ToastType = 'success' | 'error';

const CIRC = 2 * Math.PI * 21;

export function ScrollChrome() {
  const [progress, setProgress] = useState(0);
  const [showBtt, setShowBtt] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, y / max));
      setProgress(pct);
      setShowBtt(y > 380);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" style={{ width: `${(progress * 100).toFixed(2)}%` }} />
      <button
        id="back-to-top"
        type="button"
        aria-label="Scroll back to top"
        title="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={showBtt ? 'is-visible' : ''}
      >
        <svg className="btt-ring" viewBox="0 0 46 46" aria-hidden="true">
          <circle
            id="btt-progress-arc"
            cx="23"
            cy="23"
            r="21"
            strokeDasharray={CIRC.toFixed(2)}
            strokeDashoffset={(CIRC * (1 - progress)).toFixed(2)}
          />
        </svg>
        <ArrowUp className="w-4 h-4" />
      </button>
    </>
  );
}

export function Toast({
  message,
  visible,
  type = 'success',
}: {
  message: string;
  visible: boolean;
  type?: ToastType;
}) {
  const isError = type === 'error';

  return (
    <div
      id="toast"
      role="alert"
      aria-live="assertive"
      className={`fixed bottom-6 right-6 z-[100] pointer-events-none transition-all duration-200 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      <div
        className={`flex items-center gap-2 px-4 py-2.5 rounded-full shadow-xl text-xs font-medium ${
          isError ? 'bg-[#b91c1c] text-white' : 'bg-ink text-paper-bg'
        }`}
      >
        {isError ? (
          <AlertCircle className="w-3.5 h-3.5 text-red-200 shrink-0" />
        ) : (
          <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
        )}
        <span>{message}</span>
      </div>
    </div>
  );
}
