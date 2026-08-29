import { useState } from "react";
import { useWorkbook } from "../data/store";
import { futureValueWithContributions, balanceSeries } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { GrowthArea } from "../components/charts";
import { formatCurrency, num } from "../lib/format";

export default function InvestmentGrowthCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [principal, setPrincipal] = useState("500");
  const [monthly, setMonthly] = useState("100");
  const [ratePct, setRatePct] = useState("7");
  const [years, setYears] = useState("30");

  const p = num(principal);
  const m = num(monthly);
  const r = num(ratePct) / 100;
  const y = Math.max(1, Math.round(num(years)));

  const fv = futureValueWithContributions(p, m, r, y);
  const contributed = p + m * 12 * y;
  const growth = fv - contributed;
  const series = balanceSeries(p, m, r, y);

  // "Cost of waiting": same plan, but started `delay` years later.
  const [showWaiting, setShowWaiting] = useState(true);
  const delay = Math.min(5, Math.max(1, Math.floor(y / 2)));
  const waitSeries = Array.from({ length: y + 1 }, (_, t) =>
    t < delay ? 0 : futureValueWithContributions(p, m, r, t - delay)
  );
  const waitCost = fv - waitSeries[y];

  const save = () =>
    setModuleInput(moduleId, "investment", { principal: p, monthly: m, ratePct: num(ratePct), years: y, futureValue: Math.round(fv) });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Starting amount ($)" inputMode="decimal" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
        <Field label="Monthly contribution ($)" inputMode="decimal" value={monthly} onChange={(e) => setMonthly(e.target.value)} />
        <Field label="Average return (%)" inputMode="decimal" value={ratePct} onChange={(e) => setRatePct(e.target.value)} />
        <Field label="Years invested" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <ResultStat value={formatCurrency(fv)} caption={`after ${y} years at ${num(ratePct)}%`} />
          <div className="text-right text-xs text-slate-500">
            <div className="tnum">You invest <span className="font-semibold text-slate-700">{formatCurrency(contributed)}</span></div>
            <div className="tnum">Growth <span className="font-semibold text-emerald-600">+{formatCurrency(growth)}</span></div>
          </div>
        </div>
        <div className="mt-3">
          <GrowthArea
            values={series}
            compare={showWaiting ? waitSeries : undefined}
            legend={showWaiting ? ["Start now", `Wait ${delay} yrs`] : undefined}
            xLabel={`Compounding over ${y} years`}
          />
        </div>
        <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={showWaiting} onChange={(e) => setShowWaiting(e.target.checked)} />
          Show the cost of waiting {delay} years
        </label>
        {showWaiting && (
          <p className="mt-1 text-sm font-semibold text-rose-600">
            Waiting just {delay} years would cost you about {formatCurrency(waitCost)}.
          </p>
        )}
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
