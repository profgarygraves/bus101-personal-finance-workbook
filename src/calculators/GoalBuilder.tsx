import { useState } from "react";
import { useWorkbook } from "../data/store";
import type { Goal, GoalCategory } from "../data/types";
import { goalTopicLabel } from "../content/modules";
import { Button, Field, Pill } from "../components/ui";
import { formatCurrency, num } from "../lib/format";
import { useCalc } from "../i18n/calc";

const CATEGORY_IDS: GoalCategory[] = ["career", "community", "education", "family", "personal"];

// moduleId is part of the calculator contract but goals are stored globally.
export default function GoalBuilder(_props: { moduleId: string }) {
  const tc = useCalc();
  const goals = useWorkbook((s) => s.workbook.goals);
  const addGoal = useWorkbook((s) => s.addGoal);
  const removeGoal = useWorkbook((s) => s.removeGoal);

  const [text, setText] = useState("");
  const [category, setCategory] = useState<GoalCategory>("personal");
  const [cost, setCost] = useState("");
  const [targetDate, setTargetDate] = useState("");

  const add = () => {
    if (!text.trim()) return;
    const goal: Goal = {
      id: `${Date.now()}-${Math.round(performance.now())}`,
      category,
      text: text.trim(),
      cost: cost ? num(cost) : null,
      targetDate: targetDate || null,
      monthlyBudget: null,
      smartValidated: Boolean(cost && targetDate),
      sourceModule: "M1",
    };
    addGoal(goal);
    setText("");
    setCost("");
    setTargetDate("");
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label={tc("goal.text")} value={text} onChange={(e) => setText(e.target.value)} placeholder={tc("goal.textPlaceholder")} />
        </div>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">{tc("goal.category")}</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as GoalCategory)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
          >
            {CATEGORY_IDS.map((id) => (
              <option key={id} value={id}>
                {tc(`goal.cat.${id}`)}
              </option>
            ))}
          </select>
        </label>
        <Field label={tc("goal.cost")} inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} />
        <div className="sm:col-span-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">{tc("goal.date")}</span>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
            />
          </label>
        </div>
      </div>
      <Button onClick={add} disabled={!text.trim()}>
        {tc("goal.add")}
      </Button>

      {goals.length > 0 && (
        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-700">
            {tc("goal.master")} ({goals.length}) {tc("goal.byTopic")}
          </p>
          {groupByTopic(goals).map(([topic, items]) => (
            <div key={topic}>
              <h4 className="mb-1.5 text-xs font-bold uppercase tracking-wide text-slate-400">{topic}</h4>
              <ul className="space-y-2">
                {items.map(({ goal: g, index }) => (
                  <li key={g.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="tnum rounded bg-brand-100 px-1.5 py-0.5 text-xs font-bold text-brand-700">
                          G{String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-medium text-slate-800">{g.text}</span>
                        {g.smartValidated && <Pill tone="green">SMART</Pill>}
                      </div>
                      <div className="text-xs text-slate-500">
                        {tc(`goal.cat.${g.category}`)}
                        {g.cost != null && ` · ${formatCurrency(g.cost)}`}
                        {g.targetDate && ` · ${g.targetDate}`}
                      </div>
                    </div>
                    <button onClick={() => removeGoal(g.id)} aria-label="Remove goal" className="px-2 text-slate-400 hover:text-rose-600">
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Group goals by their source-module topic, preserving each goal's global index for G## labels. */
function groupByTopic(goals: Goal[]): [string, { goal: Goal; index: number }[]][] {
  const map = new Map<string, { goal: Goal; index: number }[]>();
  goals.forEach((goal, index) => {
    const topic = goalTopicLabel(goal.sourceModule);
    if (!map.has(topic)) map.set(topic, []);
    map.get(topic)!.push({ goal, index });
  });
  return Array.from(map.entries());
}
