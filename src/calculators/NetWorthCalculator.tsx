import { useState } from "react";
import { useWorkbook } from "../data/store";
import { netWorth } from "../lib/finance";
import { Button, ResultStat, SaveButton } from "../components/ui";
import { BarCompare, GrowthArea } from "../components/charts";
import { formatCurrency, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

// key = stable storage key (English); tk = translation key for the label.
const ASSET_FIELDS = [
  { key: "Cash & checking", tk: "nw.cash" },
  { key: "Savings", tk: "nw.savings" },
  { key: "Investments", tk: "nw.investments" },
  { key: "Retirement (IRA/401k)", tk: "nw.retirement" },
  { key: "Vehicle", tk: "nw.vehicle" },
  { key: "Other", tk: "nw.other" },
];
const LIABILITY_FIELDS = [
  { key: "Credit cards", tk: "nw.cards" },
  { key: "Student loans", tk: "nw.student" },
  { key: "Auto loan", tk: "nw.auto" },
  { key: "Other loans", tk: "nw.otherLoans" },
];

export default function NetWorthCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const recordNetWorth = useWorkbook((s) => s.recordNetWorth);
  const history = useWorkbook((s) => s.workbook.netWorthHistory);
  const tc = useCalc();
  const [assets, setAssets] = useState<Record<string, string>>({});
  const [liabilities, setLiabilities] = useState<Record<string, string>>({});
  const [snapped, setSnapped] = useState(false);

  const toNums = (o: Record<string, string>) =>
    Object.fromEntries(Object.entries(o).map(([k, v]) => [k, num(v)]));

  const result = netWorth({ assets: toNums(assets), liabilities: toNums(liabilities) });

  const save = () =>
    setModuleInput(moduleId, "netWorth", {
      assets: toNums(assets),
      liabilities: toNums(liabilities),
      netWorth: Math.round(result.netWorth),
    });

  return (
    <div className="space-y-4">
      <div className="grid gap-6 sm:grid-cols-2">
        <Column title={tc("nw.assetsTitle")} fields={ASSET_FIELDS} values={assets} onChange={setAssets} tc={tc} />
        <Column title={tc("nw.liabTitle")} fields={LIABILITY_FIELDS} values={liabilities} onChange={setLiabilities} tc={tc} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat value={formatCurrency(result.netWorth)} caption={tc("nw.formula")} tone={result.netWorth < 0 ? "danger" : "money"} />
        <div className="mt-4">
          <BarCompare
            items={[
              { label: tc("nw.assets"), value: result.totalAssets, color: "#10b981" },
              { label: tc("nw.liabilities"), value: result.totalLiabilities, color: "#f43f5e" },
            ]}
          />
        </div>
        {result.netWorth < 0 && <p className="mt-3 text-xs text-slate-500">{tc("nw.negNote")}</p>}
      </div>

      <div className="rounded-2xl border border-slate-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-semibold text-slate-800">{tc("nw.trackTitle")}</h4>
            <p className="text-xs text-slate-500">{tc("nw.trackNote")}</p>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              recordNetWorth(Math.round(result.netWorth));
              setSnapped(true);
              setTimeout(() => setSnapped(false), 2000);
            }}
          >
            {snapped ? tc("nw.snapSaved") : tc("nw.snapshot")}
          </Button>
        </div>
        {history.length > 1 ? (
          <div className="mt-3">
            <GrowthArea values={history.map((h) => h.value)} color="#6366f1" xLabel={`${history.length} ${tc("nw.snaps")}`} />
          </div>
        ) : (
          <p className="mt-3 text-xs text-slate-500">{history.length === 1 ? tc("nw.oneSnap") : tc("nw.noSnap")}</p>
        )}
      </div>

      <SaveButton onSave={save} />
    </div>
  );
}

function Column({
  title,
  fields,
  values,
  onChange,
  tc,
}: {
  title: string;
  fields: { key: string; tk: string }[];
  values: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
  tc: (k: string) => string;
}) {
  return (
    <div>
      <h4 className="mb-2 font-semibold text-slate-800">{title}</h4>
      <div className="space-y-2">
        {fields.map((f) => (
          <label key={f.key} className="flex items-center justify-between gap-2 text-sm">
            <span className="text-slate-600">{tc(f.tk)}</span>
            <input
              inputMode="decimal"
              value={values[f.key] ?? ""}
              onChange={(e) => onChange({ ...values, [f.key]: e.target.value })}
              placeholder="0"
              aria-label={tc(f.tk)}
              className="tnum w-28 rounded-lg border border-slate-300 px-2 py-1 text-right focus:border-brand-500 focus:outline-none"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
