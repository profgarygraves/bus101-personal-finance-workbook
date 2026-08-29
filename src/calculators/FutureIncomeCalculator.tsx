import { useState } from "react";
import { useWorkbook } from "../data/store";
import { futureIncomeSeries } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { GrowthArea } from "../components/charts";
import { formatCurrency, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

export default function FutureIncomeCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [income, setIncome] = useState("45000");
  const [raisePct, setRaise] = useState("4");
  const [years, setYears] = useState("10");

  const base = num(income);
  const raise = num(raisePct) / 100;
  const y = Math.max(1, Math.round(num(years)));
  const series = futureIncomeSeries(base, raise, y);
  const at = (n: number) => series[Math.min(n, series.length - 1)] ?? base;

  const save = () =>
    setModuleInput(moduleId, "futureIncome", {
      currentIncome: base,
      raisePct: num(raisePct),
      year1: Math.round(at(1)),
      year3: Math.round(at(3)),
      year5: Math.round(at(5)),
      yearEnd: Math.round(series[series.length - 1]),
    });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={tc("fi.income")} inputMode="decimal" value={income} onChange={(e) => setIncome(e.target.value)} />
        <Field label={tc("fi.raise")} inputMode="decimal" value={raisePct} onChange={(e) => setRaise(e.target.value)} />
        <Field label={tc("fi.project")} inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="grid grid-cols-3 gap-3">
          <ResultStat value={formatCurrency(at(1))} caption={tc("fi.in1")} tone="ink" />
          <ResultStat value={formatCurrency(at(3))} caption={tc("fi.in3")} tone="ink" />
          <ResultStat value={formatCurrency(at(5))} caption={tc("fi.in5")} tone="ink" />
        </div>
        <div className="mt-3">
          <GrowthArea values={series} color="#6366f1" xLabel={`${tc("fi.projected")} ${y} ${tc("inv.yearsWord")} ${tc("tvm.at")} ${num(raisePct)}% ${tc("fi.raises")}`} />
        </div>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
