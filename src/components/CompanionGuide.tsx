import { useState } from "react";
import { useWorkbook } from "../data/store";
import { exportWorkbook } from "../data/persistence";
import { downloadMarkdown } from "../data/markdown";
import { Card, Button, SectionTitle } from "./ui";

const CUSTOM_INSTRUCTIONS = `You are my personal finance, career, and education coach. I'm a community college student who built a financial plan in my BUS 101 Personal Finance Workbook, and I've attached it (my goals, budget, net worth, credit, savings/investing, retirement, career, and reflections).

Your job:
- Help me reach the goals in my plan. Reference my actual numbers and goals when you answer.
- Coach me on money, career, and education decisions in plain language. Define any jargon.
- Ask me clarifying questions before giving advice when something is unclear.
- Be encouraging and realistic. Break big goals into small, specific next steps.
- When I share an update, help me adjust my plan and flag the single biggest risk.

Important rules:
- You are an AI, not a licensed professional. Remind me to verify important decisions with a qualified financial, tax, legal, or career professional. Results are not guaranteed.
- Never ask me for sensitive identifiers (Social Security number, full account or card numbers, passwords, or logins). If I paste any by accident, tell me to remove them.
- Keep your guidance educational.

Start by greeting me, giving a 3-bullet summary of my plan, and asking what I'd like to work on first.`;

function CopyBox({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div>
      <div className="max-h-64 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4">
        <pre className="whitespace-pre-wrap break-words font-sans text-sm text-slate-800">{text}</pre>
      </div>
      <div className="mt-2">
        <Button onClick={copy}>{copied ? "✓ Copied!" : "Copy custom instructions"}</Button>
      </div>
    </div>
  );
}

function GuideStep({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <Card>
      <div className="mb-3 flex items-center gap-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-fuchsia-600 text-sm font-bold text-white">{n}</span>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      </div>
      {children}
    </Card>
  );
}

export default function CompanionGuide() {
  const wb = useWorkbook((s) => s.workbook);

  return (
    <div className="space-y-5">
      <Card className="border-fuchsia-200 bg-fuchsia-50">
        <p className="text-sm text-slate-700">
          🎁 <strong>Bonus module.</strong> You've built a complete financial plan. Now turn it into a private AI
          companion — a custom ChatGPT, Gemini Gem, or Claude Project that knows your goals and helps you with money,
          career, and life long after this course ends.
        </p>
      </Card>

      {/* SAFETY FIRST */}
      <Card className="border-rose-300 bg-rose-50">
        <SectionTitle>⚠️ Protect yourself first</SectionTitle>
        <p className="mb-2 text-sm text-slate-700">
          AI tools are helpful, but treat them like a public place. <strong>Never give an AI information that could be
          used to steal your money or identity:</strong>
        </p>
        <ul className="mb-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>Social Security number or government IDs</li>
          <li>Full bank account, debit, or credit card numbers</li>
          <li>Passwords, PINs, or login credentials</li>
          <li>Routing numbers or anything that grants access to your accounts</li>
        </ul>
        <p className="text-sm text-slate-700">
          Your exported plan uses goals, ranges, and round numbers — not account details — so it's safe to share. Use
          nicknames (e.g., "Card A") instead of real account numbers, and skim your file before uploading it.
        </p>
      </Card>

      <GuideStep n={1} title="Export your plan">
        <p className="mb-3 text-sm text-slate-600">
          Download your plan to upload as the AI's knowledge. Markdown (.md) works best for AI tools; JSON is a full
          backup.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => downloadMarkdown(wb)}>Download my plan (.md)</Button>
          <Button variant="secondary" onClick={() => exportWorkbook(wb)}>
            Download backup (.json)
          </Button>
        </div>
      </GuideStep>

      <GuideStep n={2} title="Copy your custom instructions">
        <p className="mb-3 text-sm text-slate-600">
          These tell the AI how to act as your coach. Copy them now — you'll paste them in the next step. Feel free to
          tweak the wording to fit you.
        </p>
        <CopyBox text={CUSTOM_INSTRUCTIONS} />
      </GuideStep>

      <GuideStep n={3} title="Build it in your AI tool">
        <p className="mb-4 text-sm text-slate-600">Pick whichever tool you have access to and follow its steps:</p>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-bold text-slate-900">ChatGPT — Custom GPT</h3>
            <p className="mb-1 text-xs text-slate-500">Requires a paid ChatGPT plan.</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
              <li>Go to <a href="https://chatgpt.com/gpts/editor" target="_blank" rel="noreferrer noopener" className="font-semibold text-fuchsia-700 underline">chatgpt.com/gpts/editor</a> (Explore GPTs → Create).</li>
              <li>Open the <em>Configure</em> tab. Name it "My Money Coach."</li>
              <li>Paste your custom instructions into the <em>Instructions</em> box.</li>
              <li>Under <em>Knowledge</em>, upload your <strong>.md</strong> plan file.</li>
              <li>Save (Create), keep it private, and start chatting.</li>
            </ol>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-bold text-slate-900">Google Gemini — Gem</h3>
            <p className="mb-1 text-xs text-slate-500">Free with a Google account.</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
              <li>Open <a href="https://gemini.google.com" target="_blank" rel="noreferrer noopener" className="font-semibold text-fuchsia-700 underline">gemini.google.com</a> → <em>Gems</em> → <em>New Gem</em>.</li>
              <li>Name it "My Money Coach" and paste your custom instructions.</li>
              <li>Add knowledge: upload your <strong>.md</strong> file (or paste its contents).</li>
              <li>Save the Gem and start chatting.</li>
            </ol>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-bold text-slate-900">Claude — Project</h3>
            <p className="mb-1 text-xs text-slate-500">Requires a paid Claude plan.</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
              <li>Open <a href="https://claude.ai" target="_blank" rel="noreferrer noopener" className="font-semibold text-fuchsia-700 underline">claude.ai</a> → <em>Projects</em> → <em>New Project</em>.</li>
              <li>Add your custom instructions under the project's <em>Set custom instructions</em>.</li>
              <li>Upload your <strong>.md</strong> plan to the project <em>Knowledge</em>.</li>
              <li>Start a chat inside the project.</li>
            </ol>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          No paid plan? The free tier of any of these still works — just paste your plan and custom instructions at the
          start of a normal chat.
        </p>
      </GuideStep>

      <GuideStep n={4} title="Start using your companion">
        <p className="mb-2 text-sm text-slate-600">Try prompts like:</p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>"Give me a 3-step plan this month to reach my top goal."</li>
          <li>"I just got a raise to $X/hour — update my budget and savings plan."</li>
          <li>"What career paths fit my degree, and what should I do this semester?"</li>
          <li>"Quiz me on what I learned, then help me build one new habit."</li>
        </ul>
        <p className="mt-3 text-sm text-slate-600">
          Re-export and re-upload your plan whenever your numbers change, so your companion stays current.
        </p>
      </GuideStep>

      <p className="text-xs text-slate-400">
        Reminder: an AI is not a human and not a licensed professional. Its guidance is educational, may be incomplete
        or inaccurate, and results are not guaranteed. Verify important money, tax, legal, and career decisions with a
        qualified professional.
      </p>
    </div>
  );
}
