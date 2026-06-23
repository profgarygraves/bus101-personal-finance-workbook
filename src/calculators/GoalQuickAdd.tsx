import { useState } from "react";
import { useWorkbook } from "../data/store";
import type { Goal } from "../data/types";
import { Button, Field, Pill } from "../components/ui";
import { formatCurrency, num } from "../lib/format";

/**
 * GoalQuickAdd — a compact goal adder shown inside a topical module. Goals
 * created here are tagged with the module (sourceModule) and roll up into the
 * master list in Module 1 (Goal Setting) and the Financial Plan, organized by
 * topic.
 */
export default function GoalQuickAdd({ moduleId }: { moduleId: string }) {
  const allGoals = useWorkbook((s) => s.workbook.goals);
  const addGoal = useWorkbook((s) => s.addGoal);
  const removeGoal = useWorkbook((s) => s.removeGoal);

  const mine = allGoals.filter((g) => g.sourceModule === moduleId);
  const [text, setText] = useState("");
  const [cost, setCost] = useState("");
  const [targetDate, setTargetDate] = useState("");

  const add = () => {
    if (!text.trim()) return;
    const goal: Goal = {
      id: `${Date.now()}-${Math.round(performance.now())}`,
      category: "personal",
      text: text.trim(),
      cost: cost ? num(cost) : null,
      targetDate: targetDate || null,
      monthlyBudget: null,
      smartValidated: Boolean(cost && targetDate),
      sourceModule: moduleId,
    };
    addGoal(goal);
    setText("");
    setCost("");
    setTargetDate("");
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        Set a goal related to this topic. It will be added to your master goal list (Module 1) and your Financial
        Plan, organized by topic.
      </p>
      <Field label="Goal for this topic" value={text} onChange={(e) => setText(e.target.value)} placeholder="Be specific — include an amount and a date" />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Cost ($, optional)" inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} />
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Target date (optional)</span>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
          />
        </label>
      </div>
      <Button onClick={add} disabled={!text.trim()}>
        + Add this goal
      </Button>

      {mine.length > 0 && (
        <ul className="space-y-2 pt-1">
          {mine.map((g) => (
            <li key={g.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 text-sm">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-800">{g.text}</span>
                  {g.smartValidated && <Pill tone="green">SMART</Pill>}
                </div>
                {(g.cost != null || g.targetDate) && (
                  <div className="text-xs text-slate-500">
                    {g.cost != null && formatCurrency(g.cost)} {g.targetDate && `· by ${g.targetDate}`}
                  </div>
                )}
              </div>
              <button onClick={() => removeGoal(g.id)} aria-label="Remove goal" className="px-2 text-slate-400 hover:text-rose-600">
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
