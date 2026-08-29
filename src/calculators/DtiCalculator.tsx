import { useState } from "react";
import { useWorkbook } from "../data/store";
import { debtToIncome } from "../lib/finance";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { BarCompare } from "../components/charts";
import { formatPercent, num } from "../lib/format";

export default function DtiCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [income, setIncome] = useState("2000");
  const [debt, setDebt] = useState("600");

  const grossMonthly = num(income);
  const monthlyDebt = num(debt);
  const ratio = debtToIncome(monthlyDebt, grossMonthly);

  const band = ratio <= 0.36 ? "Healthy" : ratio <= 0.43 ? "Caution" : "Too high";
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
        <Field label="Gross monthly income ($)" inputMode="decimal" value={income} onChange={(e) => setIncome(e.target.value)} />
        <Field label="Total monthly debt payments ($)" inputMode="decimal" value={debt} onChange={(e) => setDebt(e.target.value)} hint="Rent/mortgage, cards, loans, auto — the minimums you owe each month." />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat value={`${formatPercent(ratio)} — ${band}`} caption="Debt-to-income ratio (debt payments ÷ gross income)" tone={tone} />
        <div className="mt-4">
          <BarCompare
            items={[
              { label: "Monthly income", value: grossMonthly, color: "#10b981" },
              { label: "Monthly debt", value: monthlyDebt, color: "#f43f5e" },
            ]}
          />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Lenders generally like to see 36% or less. Above ~43% makes it hard to qualify for new loans and signals your
          payments may be unmanageable.
        </p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
