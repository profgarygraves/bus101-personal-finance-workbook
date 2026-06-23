import { useState } from "react";
import { useWorkbook } from "../data/store";
import { Button } from "./ui";

export default function Reflection({ moduleId, prompts }: { moduleId: string; prompts: string[] }) {
  const addReflection = useWorkbook((s) => s.addReflection);
  // Select the stored reference directly (stable); apply the [] fallback
  // OUTSIDE the selector. Returning `?? []` inside the selector creates a new
  // array every render, which trips Zustand's getSnapshot infinite-loop guard.
  const reflections = useWorkbook((s) => s.workbook.modules[moduleId]?.reflections);
  const saved = reflections ?? [];
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [flash, setFlash] = useState<number | null>(null);

  const save = (i: number, prompt: string) => {
    const text = (drafts[i] ?? "").trim();
    if (!text) return;
    addReflection(moduleId, `${prompt}\n${text}`);
    setDrafts({ ...drafts, [i]: "" });
    setFlash(i);
    setTimeout(() => setFlash(null), 1500);
  };

  return (
    <div className="space-y-4">
      {prompts.map((p, i) => (
        <div key={i}>
          <label htmlFor={`refl-${i}`} className="mb-1 block text-sm font-medium text-slate-700">
            {p}
          </label>
          <textarea
            id={`refl-${i}`}
            rows={3}
            value={drafts[i] ?? ""}
            onChange={(e) => setDrafts({ ...drafts, [i]: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          />
          <div className="mt-2">
            <Button variant="secondary" onClick={() => save(i, p)} disabled={!(drafts[i] ?? "").trim()}>
              {flash === i ? "✓ Saved" : "Save reflection"}
            </Button>
          </div>
        </div>
      ))}
      {saved.length > 0 && (
        <p className="text-xs text-slate-500">
          {saved.length} reflection{saved.length === 1 ? "" : "s"} saved to your workbook.
        </p>
      )}
    </div>
  );
}
