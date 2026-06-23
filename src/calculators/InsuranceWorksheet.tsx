import { useState } from "react";
import { useWorkbook } from "../data/store";
import { SaveButton } from "../components/ui";

const COVERAGES = [
  { id: "health", label: "Health insurance", note: "Protects against large medical bills." },
  { id: "auto", label: "Auto (liability)", note: "Required to drive; covers damage you cause." },
  { id: "renters", label: "Renters insurance", note: "Cheap; covers your belongings and liability." },
  { id: "life", label: "Life insurance", note: "Matters when others depend on your income." },
  { id: "disability", label: "Disability insurance", note: "Replaces income if you can't work." },
];

const LEVELS = ["Need now", "Later", "N/A"] as const;
type Level = (typeof LEVELS)[number];

export default function InsuranceWorksheet({ moduleId }: { moduleId: string }) {
  const setModuleInput = useWorkbook((s) => s.setModuleInput);
  const [picks, setPicks] = useState<Record<string, Level>>({});

  const save = () => setModuleInput(moduleId, "insurance", { priorities: picks });

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">For each coverage, mark how urgent it is for your situation right now.</p>
      <div className="space-y-2">
        {COVERAGES.map((c) => (
          <div key={c.id} className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-semibold text-slate-800">{c.label}</div>
              <div className="text-xs text-slate-500">{c.note}</div>
            </div>
            <div className="flex gap-1">
              {LEVELS.map((lvl) => {
                const active = picks[c.id] === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => setPicks({ ...picks, [c.id]: lvl })}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      active
                        ? lvl === "Need now"
                          ? "bg-rose-500 text-white"
                          : lvl === "Later"
                            ? "bg-amber-400 text-ink-900"
                            : "bg-slate-300 text-slate-700"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <SaveButton onSave={save} />
    </div>
  );
}
