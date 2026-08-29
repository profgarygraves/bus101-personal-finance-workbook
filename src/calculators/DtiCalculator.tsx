import { useState } from "react";
import { useWorkbook } from "../data/store";
import { debtToIncome } from "../lib/finance";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { BarCompare } from "../components/charts";
import { formatPercent, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

export default function DtiCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [income, setIncome] = useState("2000");
  const [debt, setDebt] = useState("600");

  const grossMonthly = num(income);
  const monthlyDebt = num(debt);
  const ratio = debtToIncome(monthlyDebt, grossMonthly);

  const band = ratio <= 0.36 ? "Healthy" : ratio <= 0.43 ? "Caution" : "Too high";
  const bandKey = ratio <= 0.36 ? "dti.healthy" : ratio <= 0.43 ? "dti.caution" : "dti.tooHigh";
  const tone = ratio <= 0.36 ? "money" : ratio <= 0.43 ? "ink" : "danger";

  const save = () =>
    setModuleInput(moduleId, "dti", {
      grossMonthly,
      monthlyDebt,
      ratioPct: Math.round(ratio * 100),
      band,
    });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={tc("dti.income")} inputMode="decimal" value={income} onChange={(e) => setIncome(e.target.value)} />
        <Field label={tc("dti.debt")} inputMode="decimal" value={debt} onChange={(e) => setDebt(e.target.value)} hint={tc("dti.hint")} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat value={`${formatPercent(ratio)} — ${tc(bandKey)}`} caption={tc("dti.caption")} tone={tone} />
        <div className="mt-4">
          <BarCompare
            items={[
              { label: tc("dti.incomeLabel"), value: grossMonthly, color: "#10b981" },
              { label: tc("dti.debtLabel"), value: monthlyDebt, color: "#f43f5e" },
            ]}
          />
        </div>
        <p className="mt-3 text-xs text-slate-500">{tc("dti.note")}</p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
