import { useState } from "react";
import { useWorkbook } from "../data/store";
import { rentVsBuy } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { BarCompare } from "../components/charts";
import { formatCurrency, num } from "../lib/format";

const REC_TEXT: Record<string, string> = {
  rent: "Renting looks cheaper over this time frame.",
  buy: "Buying looks cheaper over this time frame.",
  close: "It's close — other factors (flexibility, stability) may decide it.",
};

export default function RentVsBuyCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [homePrice, setHomePrice] = useState("400000");
  const [downPayment, setDown] = useState("40000");
  const [mortgageRate, setRate] = useState("7");
  const [loanYears, setLoanYears] = useState("30");
  const [monthlyRent, setRent] = useState("2200");
  const [years, setYears] = useState("7");

  const result = rentVsBuy({
    homePrice: num(homePrice),
    downPayment: num(downPayment),
    mortgageRate: num(mortgageRate) / 100,
    loanYears: Math.max(1, Math.round(num(loanYears))),
    monthlyRent: num(monthlyRent),
    years: Math.max(1, Math.round(num(years))),
  });

  const save = () =>
    setModuleInput(moduleId, "rentVsBuy", {
      homePrice: num(homePrice),
      monthlyRent: num(monthlyRent),
      years: num(years),
      monthlyMortgage: Math.round(result.monthlyMortgage),
      recommendation: result.recommendation,
    });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Home price ($)" inputMode="decimal" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} />
        <Field label="Down payment ($)" inputMode="decimal" value={downPayment} onChange={(e) => setDown(e.target.value)} />
        <Field label="Mortgage rate (%)" inputMode="decimal" value={mortgageRate} onChange={(e) => setRate(e.target.value)} />
        <Field label="Loan term (years)" inputMode="numeric" value={loanYears} onChange={(e) => setLoanYears(e.target.value)} />
        <Field label="Monthly rent ($)" inputMode="decimal" value={monthlyRent} onChange={(e) => setRent(e.target.value)} />
        <Field label="Years you'll stay" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat value={`${formatCurrency(result.monthlyMortgage)}/mo`} caption="Estimated mortgage payment (principal + interest)" tone="ink" />
        <div className="mt-4">
          <BarCompare
            items={[
              { label: `Rent (${num(years)} yrs)`, value: result.rentTotal, color: "#6366f1" },
              { label: `Buy, net of equity`, value: result.buyTotal, color: "#10b981" },
            ]}
          />
        </div>
        <p className="mt-3 text-sm font-semibold text-slate-700">{REC_TEXT[result.recommendation]}</p>
        <p className="mt-1 text-xs text-slate-500">Educational estimate; excludes rent increases, home appreciation, and taxes on gains.</p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
