/**
 * units.ts — visual theming for the six course units so each is easy to tell
 * apart at a glance. Colors use Tailwind's built-in palettes (plus hex for
 * inline SVG/chart use).
 */
export interface UnitTheme {
  hex: string;
  /** small colored chip (text + bg) */
  chip: string;
  /** solid accent bar / dot background */
  bar: string;
  /** subtle section tint */
  text: string;
}

const FALLBACK: UnitTheme = { hex: "#6366f1", chip: "bg-indigo-100 text-indigo-700", bar: "bg-indigo-500", text: "text-indigo-700" };

export const UNIT_THEMES: Record<string, UnitTheme> = {
  "Unit 1 — Foundations & Mindset": { hex: "#6366f1", chip: "bg-indigo-100 text-indigo-700", bar: "bg-indigo-500", text: "text-indigo-700" },
  "Unit 2 — Money Management Core": { hex: "#10b981", chip: "bg-emerald-100 text-emerald-700", bar: "bg-emerald-500", text: "text-emerald-700" },
  "Unit 3 — Credit & Debt": { hex: "#f43f5e", chip: "bg-rose-100 text-rose-700", bar: "bg-rose-500", text: "text-rose-700" },
  "Unit 4 — Protection & Obligations": { hex: "#f59e0b", chip: "bg-amber-100 text-amber-700", bar: "bg-amber-500", text: "text-amber-700" },
  "Unit 5 — Building Wealth": { hex: "#8b5cf6", chip: "bg-violet-100 text-violet-700", bar: "bg-violet-500", text: "text-violet-700" },
  "Unit 6 — Big Decisions & The Plan": { hex: "#06b6d4", chip: "bg-cyan-100 text-cyan-700", bar: "bg-cyan-500", text: "text-cyan-700" },
  "Bonus — Your AI Companion": { hex: "#d946ef", chip: "bg-fuchsia-100 text-fuchsia-700", bar: "bg-fuchsia-500", text: "text-fuchsia-700" },
};

export function unitTheme(unit: string): UnitTheme {
  return UNIT_THEMES[unit] ?? FALLBACK;
}

const UNIT_LABELS_ES: Record<string, string> = {
  "Unit 1 — Foundations & Mindset": "Unidad 1 — Fundamentos y mentalidad",
  "Unit 2 — Money Management Core": "Unidad 2 — Manejo del dinero",
  "Unit 3 — Credit & Debt": "Unidad 3 — Crédito y deudas",
  "Unit 4 — Protection & Obligations": "Unidad 4 — Protección y obligaciones",
  "Unit 5 — Building Wealth": "Unidad 5 — Construir riqueza",
  "Unit 6 — Big Decisions & The Plan": "Unidad 6 — Grandes decisiones y el plan",
  "Bonus — Your AI Companion": "Extra — Tu compañero de IA",
};

/** Display label for a unit in the current language (unit strings stay English as keys). */
export function unitLabel(unit: string, lang: "en" | "es"): string {
  return lang === "es" ? UNIT_LABELS_ES[unit] ?? unit : unit;
}
