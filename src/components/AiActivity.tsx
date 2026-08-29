import { useMemo, useState } from "react";
import type { ModuleDef } from "../content/modules";
import { useWorkbook } from "../data/store";
import { useI18n } from "../i18n/i18n";
import { buildPrompt, type PromptTier } from "../lib/promptEngine";
import { Button, Pill } from "./ui";

const TIER_LABEL: Record<PromptTier, string> = {
  beginner: "Starter",
  intermediate: "Personalized",
  advanced: "Fully personalized",
};

const AI_TOOLS = [
  { name: "ChatGPT", url: "https://chat.openai.com" },
  { name: "Claude", url: "https://claude.ai" },
  { name: "Gemini", url: "https://gemini.google.com" },
  { name: "Copilot", url: "https://copilot.microsoft.com" },
];

export default function AiActivity({ module }: { module: ModuleDef }) {
  const wb = useWorkbook((s) => s.workbook);
  const addAiResponse = useWorkbook((s) => s.addAiResponse);
  const lang = useI18n((s) => s.lang);

  const [override, setOverride] = useState<PromptTier | undefined>(undefined);
  const [copied, setCopied] = useState(false);
  const [response, setResponse] = useState("");
  const [saved, setSaved] = useState(false);

  const built = useMemo(() => buildPrompt(module, wb, override, lang), [module, wb, override, lang]);

  const copy = async () => {
    await navigator.clipboard.writeText(built.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const saveResponse = () => {
    if (!response.trim()) return;
    addAiResponse(module.id, {
      promptTier: built.tier,
      prompt: built.text,
      response: response.trim(),
      savedAt: new Date().toISOString(),
    });
    setSaved(true);
    setResponse("");
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        <strong>A quick note on AI:</strong> An AI tool is not a human. Its responses are for general informational
        purposes only and may be inaccurate or incomplete. They are not a substitute for professional financial,
        career, or life advice — always consult a qualified professional to discuss your goals and results. Results
        cannot be guaranteed. <strong>Never paste sensitive information</strong> — Social Security numbers, full account
        or card numbers, or passwords — into an AI tool.
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Pill tone="indigo">Prompt level: {TIER_LABEL[built.tier]}</Pill>
        <span className="text-xs text-slate-500">
          Fill in more of your profile to unlock a more personalized prompt.
        </span>
      </div>

      <div className="flex gap-2 text-xs">
        <button
          onClick={() => setOverride("beginner")}
          className={`rounded-lg px-2 py-1 font-semibold ${built.tier === "beginner" ? "bg-brand-100 text-brand-700" : "bg-slate-100 text-slate-600"}`}
        >
          Simpler
        </button>
        <button
          onClick={() => setOverride(undefined)}
          className="rounded-lg bg-slate-100 px-2 py-1 font-semibold text-slate-600"
        >
          Auto
        </button>
        <button
          onClick={() => setOverride("advanced")}
          className={`rounded-lg px-2 py-1 font-semibold ${built.tier === "advanced" ? "bg-brand-100 text-brand-700" : "bg-slate-100 text-slate-600"}`}
        >
          More detailed
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <pre className="whitespace-pre-wrap break-words font-sans text-sm text-slate-800">{built.text}</pre>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={copy}>{copied ? "✓ Copied!" : "Copy prompt"}</Button>
        <span className="text-xs text-slate-500">Open in:</span>
        {AI_TOOLS.map((t) => (
          <a
            key={t.name}
            href={t.url}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-brand-700 underline"
          >
            {t.name}
          </a>
        ))}
      </div>

      <div>
        <label htmlFor="ai-paste" className="mb-1 block text-sm font-medium text-slate-700">
          Paste what your AI said (saved to your workbook)
        </label>
        <textarea
          id="ai-paste"
          value={response}
          onChange={(e) => setResponse(e.target.value)}
          rows={4}
          placeholder="Paste the AI's response here so it's saved with your work…"
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
        />
        <div className="mt-2">
          <Button variant="secondary" onClick={saveResponse} disabled={!response.trim()}>
            {saved ? "✓ Saved" : "Save AI response"}
          </Button>
        </div>
      </div>
    </div>
  );
}
