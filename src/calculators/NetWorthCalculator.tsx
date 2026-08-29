import { useState } from "react";
import { useWorkbook } from "../data/store";
import { netWorth } from "../lib/finance";
import { Button, ResultStat, SaveButton } from "../components/ui";
import { BarCompare, GrowthArea } from "../components/charts";
import { formatCurrency, num } from "../lib/format";

const ASSET_FIELDS = ["Cash & checking", "Savings", "Investments", "Retirement (IRA/401k)", "Vehicle", "Other"];
const LIABILITY_FIELDS = ["Credit cards", "Student loans", "Auto loan", "Other loans"];

export default function NetWorthCalculator({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const recordNetWorth = useWorkbook((s) => s.recordNetWorth);
  const history = useWorkbook((s) => s.workbook.netWorthHistory);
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
        <Column title="What you own (assets)" fields={ASSET_FIELDS} values={assets} onChange={setAssets} />
        <Column title="What you owe (liabilities)" fields={LIABILITY_FIELDS} values={liabilities} onChange={setLiabilities} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <ResultStat
          value={formatCurrency(result.netWorth)}
          caption="Net worth = assets − liabilities"
          tone={result.netWorth < 0 ? "danger" : "money"}
        />
        <div className="mt-4">
          <BarCompare
            items={[
              { label: "Assets", value: result.totalAssets, color: "#10b981" },
              { label: "Liabilities", value: result.totalLiabilities, color: "#f43f5e" },
            ]}
          />
        </div>
        {result.netWorth < 0 && (
          <p className="mt-3 text-xs text-slate-500">
            A negative net worth is normal for students with loans — what matters is the trajectory over time.
          </p>
        )}
      </div>

      {/* Net worth over time — snapshot and trajectory */}
      <div className="rounded-2xl border border-slate-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-semibold text-slate-800">Track it over time</h4>
            <p className="text-xs text-slate-500">Save a snapshot now, then again later in the term to see your trajectory.</p>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              recordNetWorth(Math.round(result.netWorth));
              setSnapped(true);
              setTimeout(() => setSnapped(false), 2000);
            }}
          >
            {snapped ? "✓ Snapshot saved" : "📸 Record snapshot"}
          </Button>
        </div>
        {history.length > 1 ? (
          <div className="mt-3">
            <GrowthArea values={history.map((h) => h.value)} color="#6366f1" xLabel={`${history.length} snapshots`} />
          </div>
        ) : (
          <p className="mt-3 text-xs text-slate-500">
            {history.length === 1 ? "1 snapshot saved — record another later to see the line." : "No snapshots yet."}
          </p>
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
}: {
  title: string;
  fields: string[];
  values: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
}) {
  return (
    <div>
      <h4 className="mb-2 font-semibold text-slate-800">{title}</h4>
      <div className="space-y-2">
        {fields.map((f) => (
          <label key={f} className="flex items-center justify-between gap-2 text-sm">
            <span className="text-slate-600">{f}</span>
            <input
              inputMode="decimal"
              value={values[f] ?? ""}
              onChange={(e) => onChange({ ...values, [f]: e.target.value })}
              placeholder="0"
              aria-label={f}
              className="tnum w-28 rounded-lg border border-slate-300 px-2 py-1 text-right focus:border-brand-500 focus:outline-none"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
