import { useState } from "react";
import { useWorkbook } from "../data/store";
import { rentVsBuy } from "../lib/planners";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { BarCompare } from "../components/charts";
import { formatCurrency, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

const REC_KEY: Record<string, string> = { rent: "rvb.recRent", buy: "rvb.recBuy", close: "rvb.recClose" };

export default function RentVsBuyCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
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
        <Field label={tc("rvb.homePrice")} inputMode="decimal" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} />
        <Field label={tc("rvb.down")} inputMode="decimal" value={downPayment} onChange={(e) => setDown(e.target.value)} />
        <Field label={tc("rvb.mortRate")} inputMode="decimal" value={mortgageRate} onChange={(e) => setRate(e.target.value)} />
        <Field label={tc("rvb.loanTerm")} inputMode="numeric" value={loanYears} onChange={(e) => setLoanYears(e.target.value)} />
        <Field label={tc("rvb.rent")} inputMode="decimal" value={monthlyRent} onChange={(e) => setRent(e.target.value)} />
        <Field label={tc("rvb.stay")} inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat value={`${formatCurrency(result.monthlyMortgage)}/mo`} caption={tc("rvb.mortgagePayment")} tone="ink" />
        <div className="mt-4">
          <BarCompare
            items={[
              { label: `${tc("rvb.rentLabel")} (${num(years)} ${tc("c.yrs")})`, value: result.rentTotal, color: "#6366f1" },
              { label: tc("rvb.buyLabel"), value: result.buyTotal, color: "#10b981" },
            ]}
          />
        </div>
        <p className="mt-3 text-sm font-semibold text-slate-700">{tc(REC_KEY[result.recommendation])}</p>
        <p className="mt-1 text-xs text-slate-500">{tc("rvb.disclaimer")}</p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
