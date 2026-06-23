import { useState } from "react";
import { useWorkbook } from "../data/store";
import { retirementProjection, balanceSeries } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { GrowthArea } from "../components/charts";
import { formatCurrency, num } from "../lib/format";

export default function RetirementCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [current, setCurrent] = useState("0");
  const [monthly, setMonthly] = useState("200");
  const [preRate, setPreRate] = useState("8");
  const [yearsToRetire, setYTR] = useState("40");
  const [postRate, setPostRate] = useState("5");
  const [yearsInRet, setYIR] = useState("25");

  const ytr = Math.max(1, Math.round(num(yearsToRetire)));
  const result = retirementProjection({
    currentSavings: num(current),
    monthlyContribution: num(monthly),
    preRetirementReturn: num(preRate) / 100,
    yearsToRetire: ytr,
    postRetirementReturn: num(postRate) / 100,
    yearsInRetirement: Math.max(1, Math.round(num(yearsInRet))),
  });
  const series = balanceSeries(num(current), num(monthly), num(preRate) / 100, ytr);

  const save = () =>
    setModuleInput(moduleId, "retirement", {
      monthly: num(monthly),
      yearsToRetire: ytr,
      nestEgg: Math.round(result.nestEgg),
      monthlyWithdrawal: Math.round(result.monthlyWithdrawal),
    });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Current savings ($)" inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} />
        <Field label="Monthly contribution ($)" inputMode="decimal" value={monthly} onChange={(e) => setMonthly(e.target.value)} />
        <Field label="Return before retiring (%)" inputMode="decimal" value={preRate} onChange={(e) => setPreRate(e.target.value)} />
        <Field label="Years until retirement" inputMode="numeric" value={yearsToRetire} onChange={(e) => setYTR(e.target.value)} />
        <Field label="Return in retirement (%)" inputMode="decimal" value={postRate} onChange={(e) => setPostRate(e.target.value)} />
        <Field label="Years in retirement" inputMode="numeric" value={yearsInRet} onChange={(e) => setYIR(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <ResultStat value={formatCurrency(result.nestEgg)} caption={`nest egg in ${ytr} years`} />
          <ResultStat value={`${formatCurrency(result.monthlyWithdrawal)}/mo`} caption="sustainable retirement income" tone="ink" />
        </div>
        <div className="mt-3">
          <GrowthArea values={series} xLabel={`Growth to retirement (${ytr} years)`} />
        </div>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
