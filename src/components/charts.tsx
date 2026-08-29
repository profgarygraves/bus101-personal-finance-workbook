/**
 * charts.tsx — lightweight, dependency-free SVG charts. Keeping these as plain
 * SVG (no chart library) keeps the bundle small and the OER easy to fork.
 * All charts are responsive via viewBox and use the brand/money palette.
 */
import { useId } from "react";

const C = {
  brand: "#6366f1",
  brandLight: "#a5b4fc",
  money: "#10b981",
  moneyLight: "#6ee7b7",
  danger: "#f43f5e",
  warn: "#fbbf24",
  // Neutrals follow the theme (defined in index.css).
  track: "var(--chart-track)",
  ink: "var(--chart-text)",
  muted: "var(--chart-muted)",
};

/** Circular progress ring with a centered label. value is 0..1. */
export function Ring({
  value,
  size = 120,
  stroke = 12,
  color = C.brand,
  label,
  sublabel,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, value));
  const offset = circ * (1 - clamped);
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${Math.round(clamped * 100)}%`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset 600ms ease" }}
        />
      </svg>
      <div className="absolute text-center">
        {label && <div className="tnum text-xl font-extrabold text-slate-900">{label}</div>}
        {sublabel && <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{sublabel}</div>}
      </div>
    </div>
  );
}

export interface Segment {
  label: string;
  value: number;
  color?: string;
}

/** Donut chart built from stacked stroke arcs, with a centered total. */
export function Donut({
  segments,
  size = 180,
  stroke = 22,
  centerLabel,
  centerSub,
}: {
  segments: Segment[];
  size?: number;
  stroke?: number;
  centerLabel?: string;
  centerSub?: string;
}) {
  const palette = [C.brand, C.money, C.warn, C.brandLight, C.danger, C.moneyLight];
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const total = segments.reduce((a, s) => a + Math.max(0, s.value), 0);
  let acc = 0;

  return (
    <div className="flex items-center gap-5">
      <div className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="breakdown">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.track} strokeWidth={stroke} />
          {total > 0 &&
            segments.map((s, i) => {
              const frac = Math.max(0, s.value) / total;
              const len = frac * circ;
              const dash = `${len} ${circ - len}`;
              const offset = -acc * circ;
              acc += frac;
              return (
                <circle
                  key={i}
                  cx={size / 2}
                  cy={size / 2}
                  r={r}
                  fill="none"
                  stroke={s.color ?? palette[i % palette.length]}
                  strokeWidth={stroke}
                  strokeDasharray={dash}
                  strokeDashoffset={offset}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                />
              );
            })}
        </svg>
        <div className="absolute text-center">
          {centerLabel && <div className="tnum text-lg font-extrabold text-slate-900">{centerLabel}</div>}
          {centerSub && <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{centerSub}</div>}
        </div>
      </div>
      <ul className="space-y-1 text-sm">
        {segments.map((s, i) => (
          <li key={i} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ background: s.color ?? palette[i % palette.length] }}
              aria-hidden
            />
            <span className="text-slate-600">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Horizontal bars compared against the largest value in the set. */
export function BarCompare({ items }: { items: Segment[] }) {
  const palette = [C.money, C.danger, C.brand, C.warn];
  const max = Math.max(1, ...items.map((i) => Math.abs(i.value)));
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const pct = (Math.abs(it.value) / max) * 100;
        return (
          <div key={i}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-slate-600">{it.label}</span>
              <span className="tnum font-semibold text-slate-900">
                {it.value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full"
                style={{ width: `${pct}%`, background: it.color ?? palette[i % palette.length], transition: "width 500ms ease" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Area + line chart for a value series (e.g. investment growth over years).
 * An optional `compare` series is drawn as a dashed line on the same scale —
 * used for the "cost of waiting" overlay.
 */
export function GrowthArea({
  values,
  compare,
  compareColor = C.muted,
  legend,
  width = 560,
  height = 200,
  color = C.money,
  xLabel,
}: {
  values: number[];
  compare?: number[];
  compareColor?: string;
  legend?: [string, string];
  width?: number;
  height?: number;
  color?: string;
  xLabel?: string;
}) {
  const gradId = useId();
  const pad = { top: 12, right: 12, bottom: legend ? 34 : 22, left: 12 };
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;
  const n = values.length;
  const all = [...values, ...(compare ?? [])];
  const hi = Math.max(1, ...all);
  const lo = Math.min(0, ...all); // include 0 so a zero baseline is always shown
  const x = (i: number) => pad.left + (n <= 1 ? 0 : (i / (n - 1)) * w);
  const y = (v: number) => pad.top + h - ((v - lo) / (hi - lo)) * h;
  const y0 = y(0); // baseline at value 0 (equals chart bottom when there are no negatives)

  const line = values.map((v, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L ${x(n - 1).toFixed(1)} ${y0.toFixed(1)} L ${x(0).toFixed(1)} ${y0.toFixed(1)} Z`;
  const cmpLine = compare
    ? compare.map((v, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
    : null;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label="growth over time">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* baseline at value 0 */}
      <line x1={pad.left} y1={y0} x2={width - pad.right} y2={y0} stroke="var(--chart-track)" strokeWidth="1" />
      <path d={area} fill={`url(#${gradId})`} />
      {cmpLine && (
        <path d={cmpLine} fill="none" stroke={compareColor} strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />
      )}
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* endpoint dots */}
      <circle cx={x(n - 1)} cy={y(values[n - 1] ?? 0)} r="4" fill={color} />
      {compare && <circle cx={x(compare.length - 1)} cy={y(compare[compare.length - 1] ?? 0)} r="3.5" fill={compareColor} />}
      {legend && (
        <g fontSize="11" fill={C.muted}>
          <line x1={pad.left} y1={height - 8} x2={pad.left + 16} y2={height - 8} stroke={color} strokeWidth="2.5" />
          <text x={pad.left + 22} y={height - 4}>{legend[0]}</text>
          <line x1={width / 2} y1={height - 8} x2={width / 2 + 16} y2={height - 8} stroke={compareColor} strokeWidth="2" strokeDasharray="5 4" />
          <text x={width / 2 + 22} y={height - 4}>{legend[1]}</text>
        </g>
      )}
      {xLabel && !legend && (
        <text x={width / 2} y={height - 4} textAnchor="middle" fontSize="11" fill={C.muted}>
          {xLabel}
        </text>
      )}
    </svg>
  );
}
