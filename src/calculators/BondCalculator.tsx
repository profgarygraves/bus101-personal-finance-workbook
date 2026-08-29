import { useState } from "react";
import { useWorkbook } from "../data/store";
import { bondValue } from "../lib/finance";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { formatCurrency, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

export default function BondCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const tc = useCalc();
  const [face, setFace] = useState("1000");
  const [couponPct, setCouponPct] = useState("5");
  const [marketPct, setMarketPct] = useState("6");
  const [years, setYears] = useState("10");

  const faceValue = num(face);
  const coupon = num(couponPct) / 100;
  const market = num(marketPct) / 100;
  const n = Math.max(1, Math.round(num(years)));
  const value = bondValue(faceValue, coupon, market, n);

  const statusKey =
    value > faceValue * 1.001 ? "bond.premium" : value < faceValue * 0.999 ? "bond.discount" : "bond.par";
  const tone = value >= faceValue ? "money" : "danger";

  const save = () =>
    setModuleInput(moduleId, "bond", {
      faceValue,
      couponPct: num(couponPct),
      marketPct: num(marketPct),
      years: n,
      value: Math.round(value),
    });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={tc("bond.face")} inputMode="decimal" value={face} onChange={(e) => setFace(e.target.value)} />
        <Field label={tc("bond.coupon")} inputMode="decimal" value={couponPct} onChange={(e) => setCouponPct(e.target.value)} />
        <Field label={tc("bond.market")} inputMode="decimal" value={marketPct} onChange={(e) => setMarketPct(e.target.value)} />
        <Field label={tc("bond.maturity")} inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat
          value={formatCurrency(value)}
          caption={`${tc("bond.worth1")} ${tc(statusKey)} ${tc("bond.worth2")} ${formatCurrency(faceValue)}${tc("bond.worth3")}`}
          tone={tone}
        />
        <p className="mt-2 text-xs text-slate-500">{tc("bond.note")}</p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
