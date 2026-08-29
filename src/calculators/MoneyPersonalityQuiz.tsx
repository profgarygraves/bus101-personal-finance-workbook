import { useState } from "react";
import { useWorkbook } from "../data/store";
import { Button } from "../components/ui";

type Type = "planner" | "saver" | "spender" | "avoider";

const TYPES: Record<Type, { label: string; blurb: string; strength: string; growth: string }> = {
  planner: {
    label: "The Planner",
    blurb: "You think ahead and like structure. Goals and systems come naturally to you.",
    strength: "You turn intentions into plans.",
    growth: "Leave a little room for flexibility and fun — plans should serve you, not box you in.",
  },
  saver: {
    label: "The Saver",
    blurb: "You're careful with money and find real security in saving.",
    strength: "You build safety nets others wish they had.",
    growth: "It's okay to spend on what matters — saving is a tool, not the whole goal.",
  },
  spender: {
    label: "The Spender",
    blurb: "You enjoy money in the moment and value experiences.",
    strength: "You know how to enjoy life and invest in relationships.",
    growth: "Pay yourself first — automate savings so 'fun money' is what's left, not the reverse.",
  },
  avoider: {
    label: "The Avoider",
    blurb: "Money can feel stressful, so it's tempting not to look. You're far from alone.",
    strength: "Once you engage, you make thoughtful, values-driven choices.",
    growth: "Small, regular check-ins beat one big scary one. This workbook is built for exactly that.",
  },
};

const QUESTIONS: { q: string; options: { text: string; type: Type }[] }[] = [
  {
    q: "When money comes in, your first instinct is to…",
    options: [
      { text: "Make a plan for it", type: "planner" },
      { text: "Put some into savings", type: "saver" },
      { text: "Treat yourself a little", type: "spender" },
      { text: "Not think about it yet", type: "avoider" },
    ],
  },
  {
    q: "Checking your bank balance feels…",
    options: [
      { text: "Satisfying — I like to know", type: "planner" },
      { text: "Reassuring when it's growing", type: "saver" },
      { text: "Fine — I check when I need to", type: "spender" },
      { text: "Stressful — I avoid it", type: "avoider" },
    ],
  },
  {
    q: "A surprise $500 shows up. You…",
    options: [
      { text: "Assign it to specific goals", type: "planner" },
      { text: "Save most of it", type: "saver" },
      { text: "Spend some on something fun", type: "spender" },
      { text: "Let it sit and decide later", type: "avoider" },
    ],
  },
  {
    q: "Budgeting sounds…",
    options: [
      { text: "Empowering", type: "planner" },
      { text: "Smart and worth it", type: "saver" },
      { text: "A little restrictive", type: "spender" },
      { text: "Overwhelming", type: "avoider" },
    ],
  },
  {
    q: "Your biggest money goal is about…",
    options: [
      { text: "Hitting specific targets", type: "planner" },
      { text: "Building a safety net", type: "saver" },
      { text: "Enjoying life now", type: "spender" },
      { text: "Getting by without worry", type: "avoider" },
    ],
  },
];

export default function MoneyPersonalityQuiz(_props: { moduleId: string }) {
  const savedType = useWorkbook((s) => s.workbook.profile.moneyPersonality);
  const updateProfile = useWorkbook((s) => s.updateProfile);
  const [answers, setAnswers] = useState<Record<number, Type>>({});

  const allAnswered = QUESTIONS.every((_, i) => answers[i]);

  const finish = () => {
    const tally: Record<Type, number> = { planner: 0, saver: 0, spender: 0, avoider: 0 };
    Object.values(answers).forEach((t) => (tally[t] += 1));
    const winner = (Object.keys(tally) as Type[]).sort((a, b) => tally[b] - tally[a])[0];
    updateProfile({ moneyPersonality: TYPES[winner].label });
  };

  const result = savedType ? Object.values(TYPES).find((t) => t.label === savedType) : null;

  return (
    <div className="space-y-5">
      {result ? (
        <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-brand-700">Your money personality</div>
          <h3 className="text-xl font-extrabold text-slate-900">{result.label}</h3>
          <p className="mt-1 text-sm text-slate-700">{result.blurb}</p>
          <p className="mt-2 text-sm text-slate-700"><strong>Strength:</strong> {result.strength}</p>
          <p className="text-sm text-slate-700"><strong>Growth edge:</strong> {result.growth}</p>
          <p className="mt-2 text-xs text-slate-500">
            Saved to your profile — your AI coach will tailor its tone to this.
          </p>
          <Button variant="secondary" className="mt-3" onClick={() => updateProfile({ moneyPersonality: undefined })}>
            Retake quiz
          </Button>
        </div>
      ) : (
        <>
          {QUESTIONS.map((question, i) => (
            <fieldset key={i} className="rounded-xl border border-slate-200 p-4">
              <legend className="px-1 text-sm font-semibold text-slate-800">
                {i + 1}. {question.q}
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {question.options.map((opt, oi) => {
                  const chosen = answers[i] === opt.type;
                  return (
                    <label
                      key={oi}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                        chosen ? "border-brand-400 bg-brand-50" : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`mp-${i}`}
                        checked={chosen}
                        onChange={() => setAnswers({ ...answers, [i]: opt.type })}
                      />
                      <span>{opt.text}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
          <Button onClick={finish} disabled={!allAnswered}>
            See my money personality
          </Button>
        </>
      )}
    </div>
  );
}
