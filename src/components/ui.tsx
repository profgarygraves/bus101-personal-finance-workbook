/** Tiny shared UI primitives so screens stay consistent and accessible. */
import { useState } from "react";
import type { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes } from "react";
import { useI18n } from "../i18n/i18n";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 ${className}`}>
      {children}
    </div>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  const styles: Record<string, string> = {
    primary: "bg-brand-600 text-white shadow-sm shadow-brand-600/30 hover:bg-brand-700 active:scale-[0.98]",
    secondary: "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 active:scale-[0.98]",
    ghost: "bg-transparent text-brand-700 hover:bg-brand-50",
  };
  return (
    <button
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  hint,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  const id = label.replace(/\s+/g, "-").toLowerCase();
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      <input
        id={id}
        {...rest}
        className="tnum w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
      />
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 text-lg font-bold text-slate-900">{children}</h2>;
}

export function Pill({ children, tone = "slate" }: { children: ReactNode; tone?: "slate" | "green" | "indigo" | "dark" }) {
  const tones: Record<string, string> = {
    slate: "bg-slate-100 text-slate-600",
    green: "bg-emerald-100 text-emerald-700",
    indigo: "bg-brand-100 text-brand-700",
    dark: "bg-ink-800 text-brand-300",
  };
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${tones[tone]}`}>{children}</span>;
}

/**
 * SaveButton — calls onSave and flashes a confirmation so the student knows
 * their work was saved to the plan. Once saved at least once, it keeps a
 * subtle "Saved" state with an "Update" label.
 */
export function SaveButton({ onSave, label }: { onSave: () => void; label?: string }) {
  const t = useI18n((s) => s.t);
  const [flash, setFlash] = useState(false);
  const [everSaved, setEverSaved] = useState(false);
  const click = () => {
    onSave();
    setEverSaved(true);
    setFlash(true);
    setTimeout(() => setFlash(false), 2200);
  };
  return (
    <div className="flex items-center gap-2">
      <Button onClick={click} variant={everSaved && !flash ? "secondary" : "primary"}>
        {flash ? t("save.saved") : everSaved ? t("save.update") : (label ?? t("save.toPlan"))}
      </Button>
      {everSaved && !flash && (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">{t("save.savedShort")}</span>
      )}
    </div>
  );
}

/** A bold metric, used on dark hero surfaces and stat strips. */
export function Metric({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <div>
      <div className={`tnum text-2xl font-extrabold ${accent ? "text-emerald-400" : "text-white"}`}>
        {value}
      </div>
      <div className="text-xs font-medium text-slate-400">{label}</div>
    </div>
  );
}

/** Big result number used inside calculators. */
export function ResultStat({
  value,
  caption,
  tone = "money",
}: {
  value: string;
  caption?: string;
  tone?: "money" | "danger" | "ink";
}) {
  const tones = {
    money: "text-emerald-600",
    danger: "text-rose-600",
    ink: "text-slate-900",
  };
  return (
    <div>
      <div className={`tnum text-3xl font-extrabold tracking-tight ${tones[tone]}`}>{value}</div>
      {caption && <div className="mt-0.5 text-xs text-slate-500">{caption}</div>}
    </div>
  );
}
