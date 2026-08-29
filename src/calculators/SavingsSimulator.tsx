import { useState } from "react";
import { useWorkbook } from "../data/store";
import { requiredMonthlyForGoal, futureValueWithContributions, balanceSeries } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { GrowthArea } from "../components/charts";
import { formatCurrency, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

export default function SavingsSimulator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [target, setTarget] = useState("1500");
  const [years, setYears] = useState("1");
  const [ratePct, setRatePct] = useState("4");
  const [current, setCurrent] = useState("0");

  const t = num(target);
  const y = Math.max(0, num(years));
  const r = num(ratePct) / 100;
  const cur = num(current);

  const fvCurrent = futureValueWithContributions(cur, 0, r, y);
  const gap = Math.max(0, t - fvCurrent);
  const monthly = requiredMonthlyForGoal(gap, r, y);
  const series = balanceSeries(cur, monthly, r, Math.max(1, Math.round(y)));

  const save = () =>
    setModuleInput(moduleId, "savings", { target: t, years: y, ratePct: num(ratePct), current: cur, monthlyNeeded: Math.round(monthly) });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={tc("sav.goal")} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
        <Field label={tc("sav.reachIn")} inputMode="decimal" value={years} onChange={(e) => setYears(e.target.value)} />
        <Field label={tc("c.rate")} inputMode="decimal" value={ratePct} onChange={(e) => setRatePct(e.target.value)} />
        <Field label={tc("sav.already")} inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat value={`${formatCurrency(monthly)}/mo`} caption={`${tc("sav.toReach")} ${formatCurrency(t)} ${tc("sav.in")} ${y || 0} ${tc("sav.yearS")}`} />
        <div className="mt-3">
          <GrowthArea values={series} xLabel={`${tc("sav.balanceOver")} ${Math.max(1, Math.round(y))} ${tc("sav.yearS")}`} />
        </div>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
