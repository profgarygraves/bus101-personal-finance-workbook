import { useEffect } from "react";

const COLORS = ["#6366f1", "#10b981", "#fbbf24", "#f43f5e", "#a5b4fc", "#34d399"];

/** A brief confetti + message overlay shown on milestones. Auto-dismisses. */
export default function Celebration({
  title,
  subtitle,
  onDone,
}: {
  title: string;
  subtitle?: string;
  onDone: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink-900/40 backdrop-blur-sm"
      role="dialog"
      aria-live="polite"
      onClick={onDone}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {Array.from({ length: 48 }).map((_, i) => (
          <span
            key={i}
            className="confetti"
            style={{
              left: `${(i * 17 + (i % 5) * 7) % 100}%`,
              background: COLORS[i % COLORS.length],
              animationDelay: `${(i % 12) * 0.07}s`,
            }}
          />
        ))}
      </div>
      <div className="relative mx-4 rounded-2xl bg-white p-6 text-center shadow-2xl">
        <div className="text-4xl">🎉</div>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
      </div>
    </div>
  );
}
