import { useState } from "react";
import { useWorkbook } from "../data/store";
import { monthlyLoanPayment } from "../lib/finance";
import { amortizationSeries } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { GrowthArea } from "../components/charts";
import { formatCurrency, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

export default function LoanCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [amount, setAmount] = useState("18000");
  const [ratePct, setRatePct] = useState("7");
  const [years, setYears] = useState("5");

  const p = num(amount);
  const r = num(ratePct) / 100;
  const y = Math.max(1, Math.round(num(years)));

  const payment = monthlyLoanPayment(p, r, y);
  const totalPaid = payment * y * 12;
  const totalInterest = totalPaid - p;
  const series = amortizationSeries(p, r, y).map((row) => row.balance);

  const save = () =>
    setModuleInput(moduleId, "loan", { amount: p, ratePct: num(ratePct), years: y, monthlyPayment: Math.round(payment), totalInterest: Math.round(totalInterest) });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={tc("loan.amount")} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <Field label={tc("c.rate")} inputMode="decimal" value={ratePct} onChange={(e) => setRatePct(e.target.value)} />
        <Field label={tc("loan.term")} inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <ResultStat value={`${formatCurrency(payment)}/mo`} caption={`${tc("loan.for")} ${y} ${tc("c.yrs")}`} tone="ink" />
          <div className="text-right text-xs text-slate-500">
            <div className="tnum">{tc("loan.totalPaid")} <span className="font-semibold text-slate-700">{formatCurrency(totalPaid)}</span></div>
            <div className="tnum">{tc("loan.totalInterest")} <span className="font-semibold text-rose-600">{formatCurrency(totalInterest)}</span></div>
          </div>
        </div>
        <div className="mt-3">
          <GrowthArea values={series} color="#6366f1" xLabel={`${tc("loan.balanceDown")} ${y} ${tc("inv.yearsWord")}`} />
        </div>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
