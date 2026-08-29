import { useState } from "react";
import { useWorkbook } from "../data/store";
import { bondValue } from "../lib/finance";
import { Field, ResultStat, SaveButton } from "../components/ui";
import { formatCurrency, num } from "../lib/format";

export default function BondCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [face, setFace] = useState("1000");
  const [couponPct, setCouponPct] = useState("5");
  const [marketPct, setMarketPct] = useState("6");
  const [years, setYears] = useState("10");

  const faceValue = num(face);
  const coupon = num(couponPct) / 100;
  const market = num(marketPct) / 100;
  const n = Math.max(1, Math.round(num(years)));
  const value = bondValue(faceValue, coupon, market, n);

  const status =
    value > faceValue * 1.001 ? "at a premium" : value < faceValue * 0.999 ? "at a discount" : "at par";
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
        <Field label="Face (par) value ($)" inputMode="decimal" value={face} onChange={(e) => setFace(e.target.value)} />
        <Field label="Coupon rate (%)" inputMode="decimal" value={couponPct} onChange={(e) => setCouponPct(e.target.value)} />
        <Field label="Market interest rate (%)" inputMode="decimal" value={marketPct} onChange={(e) => setMarketPct(e.target.value)} />
        <Field label="Years to maturity" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat value={formatCurrency(value)} caption={`This bond is worth ${status} vs. its ${formatCurrency(faceValue)} face value.`} tone={tone} />
        <p className="mt-2 text-xs text-slate-500">
          When the market rate rises above the coupon, the bond's price falls below face value (a discount) — and vice
          versa. This is why bond prices move opposite to interest rates.
        </p>
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}
