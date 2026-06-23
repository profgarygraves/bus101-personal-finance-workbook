/**
 * markdown.ts — render a workbook as a clean Markdown document. This is ideal
 * for pasting into a custom GPT / AI agent for deeper analysis later: it's
 * human-readable and preserves the student's profile, goals, results, and
 * reflections in plain text.
 */
import type { Workbook } from "./types";
import { MODULES, goalTopicLabel } from "../content/modules";
import { summarizeModuleInputs } from "../lib/summarize";

export function workbookToMarkdown(wb: Workbook): string {
  const p = wb.profile;
  const L: string[] = [];
  const completed = MODULES.filter((m) => wb.modules[m.id]?.status === "complete").length;

  L.push(`# Personal Finance Workbook — ${p.nickname || "Student"}`);
  L.push("");
  L.push(`_Exported ${new Date().toLocaleString()} · ${completed}/${MODULES.length} modules complete_`);
  L.push("");

  // Profile
  L.push("## Profile");
  L.push(`- **Life stage:** ${p.lifeStage}`);
  if (p.incomeRange) L.push(`- **Monthly income:** ${p.incomeRange}`);
  if (p.jobTitle || p.employer) L.push(`- **Work:** ${[p.jobTitle, p.employer].filter(Boolean).join(" @ ")}`);
  if (p.hoursPerWeek || p.hourlyRate)
    L.push(`- **Hours/rate:** ${p.hoursPerWeek || "?"} hrs/week at $${p.hourlyRate || "?"}/hr`);
  if (p.fieldOfStudy) L.push(`- **Studying:** ${p.fieldOfStudy}`);
  if (p.educationGoal) L.push(`- **Education goal:** ${p.educationGoal}`);
  if (p.careerInterest) L.push(`- **Career interest:** ${p.careerInterest}`);
  if (p.zipCode) L.push(`- **ZIP:** ${p.zipCode}`);
  L.push("");

  // Goals — grouped by topic, with stable G## numbering across the full list.
  L.push("## Goals");
  if (wb.goals.length === 0) {
    L.push("_No goals recorded._");
  } else {
    const groups = new Map<string, { text: string }[]>();
    wb.goals.forEach((g, i) => {
      const id = `G${String(i + 1).padStart(2, "0")}`;
      const meta = [g.category, g.cost != null ? `$${g.cost}` : null, g.targetDate ? `by ${g.targetDate}` : null]
        .filter(Boolean)
        .join(" · ");
      const topic = goalTopicLabel(g.sourceModule);
      if (!groups.has(topic)) groups.set(topic, []);
      groups.get(topic)!.push({ text: `**${id}** — ${g.text}${meta ? ` (${meta})` : ""}` });
    });
    for (const [topic, items] of groups) {
      L.push("");
      L.push(`### ${topic}`);
      items.forEach((it) => L.push(`- ${it.text}`));
    }
  }
  L.push("");

  // Modules
  for (const m of MODULES) {
    const mp = wb.modules[m.id];
    if (!mp || mp.status === "not-started") continue;
    L.push(`## ${m.id} — ${m.title}`);
    L.push(`_${m.unit} · ${mp.status}${mp.score != null ? ` · quiz ${Math.round(mp.score * 100)}%` : ""}_`);
    const summary = summarizeModuleInputs(mp.inputs);
    if (summary.length) {
      L.push("");
      L.push("**Results:**");
      summary.forEach((s) => L.push(`- ${s}`));
    }
    if (mp.reflections.length) {
      L.push("");
      L.push("**Reflections:**");
      mp.reflections.forEach((r) => {
        const [q, ...rest] = r.split("\n");
        L.push(`- _${q}_`);
        if (rest.length) L.push(`  - ${rest.join(" ")}`);
      });
    }
    if (mp.aiResponses.length) {
      L.push("");
      L.push("**AI coaching saved:**");
      mp.aiResponses.forEach((a) => L.push(`- ${a.response.replace(/\n+/g, " ")}`));
    }
    L.push("");
  }

  L.push("---");
  L.push("_Educational use only — not professional financial or legal advice._");
  return L.join("\n");
}

export function downloadMarkdown(wb: Workbook): void {
  const safeName = (wb.profile.nickname || "student").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const date = new Date().toISOString().slice(0, 10);
  const blob = new Blob([workbookToMarkdown(wb)], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `bus101-workbook-${safeName}-${date}.md`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
