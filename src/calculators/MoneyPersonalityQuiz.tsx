import { useState } from "react";
import { useWorkbook } from "../data/store";
import { useI18n } from "../i18n/i18n";
import { Button } from "../components/ui";

type Type = "planner" | "saver" | "spender" | "avoider";
type Copy = { label: string; blurb: string; strength: string; growth: string };

// Each type has an English `en.label` that is what gets stored (stable, and
// used by the AI prompt); display copy is localized.
const TYPES: Record<Type, { en: Copy; es: Copy }> = {
  planner: {
    en: {
      label: "The Planner",
      blurb: "You think ahead and like structure. Goals and systems come naturally to you.",
      strength: "You turn intentions into plans.",
      growth: "Leave a little room for flexibility and fun — plans should serve you, not box you in.",
    },
    es: {
      label: "El Planificador",
      blurb: "Piensas a futuro y te gusta la estructura. Las metas y los sistemas te salen naturales.",
      strength: "Conviertes las intenciones en planes.",
      growth: "Deja algo de espacio para la flexibilidad y la diversión: los planes deben servirte, no encerrarte.",
    },
  },
  saver: {
    en: {
      label: "The Saver",
      blurb: "You're careful with money and find real security in saving.",
      strength: "You build safety nets others wish they had.",
      growth: "It's okay to spend on what matters — saving is a tool, not the whole goal.",
    },
    es: {
      label: "El Ahorrador",
      blurb: "Eres cuidadoso con el dinero y encuentras verdadera seguridad en ahorrar.",
      strength: "Construyes redes de seguridad que otros quisieran tener.",
      growth: "Está bien gastar en lo que importa: ahorrar es una herramienta, no la meta completa.",
    },
  },
  spender: {
    en: {
      label: "The Spender",
      blurb: "You enjoy money in the moment and value experiences.",
      strength: "You know how to enjoy life and invest in relationships.",
      growth: "Pay yourself first — automate savings so 'fun money' is what's left, not the reverse.",
    },
    es: {
      label: "El Gastador",
      blurb: "Disfrutas el dinero en el momento y valoras las experiencias.",
      strength: "Sabes disfrutar la vida e invertir en las relaciones.",
      growth: "Págate primero: automatiza el ahorro para que el 'dinero para diversión' sea lo que sobra, no al revés.",
    },
  },
  avoider: {
    en: {
      label: "The Avoider",
      blurb: "Money can feel stressful, so it's tempting not to look. You're far from alone.",
      strength: "Once you engage, you make thoughtful, values-driven choices.",
      growth: "Small, regular check-ins beat one big scary one. This workbook is built for exactly that.",
    },
    es: {
      label: "El Evasor",
      blurb: "El dinero puede dar estrés, así que es tentador no mirar. No estás nada solo.",
      strength: "Cuando te involucras, tomas decisiones reflexivas y guiadas por tus valores.",
      growth: "Revisiones pequeñas y frecuentes superan a una grande y aterradora. Este cuaderno está hecho justo para eso.",
    },
  },
};

const QUESTIONS: { en: string; es: string; options: { en: string; es: string; type: Type }[] }[] = [
  {
    en: "When money comes in, your first instinct is to…",
    es: "Cuando llega dinero, tu primer instinto es…",
    options: [
      { en: "Make a plan for it", es: "Hacer un plan para él", type: "planner" },
      { en: "Put some into savings", es: "Poner algo en ahorros", type: "saver" },
      { en: "Treat yourself a little", es: "Darte un gusto", type: "spender" },
      { en: "Not think about it yet", es: "No pensar en ello aún", type: "avoider" },
    ],
  },
  {
    en: "Checking your bank balance feels…",
    es: "Revisar tu saldo bancario se siente…",
    options: [
      { en: "Satisfying — I like to know", es: "Satisfactorio: me gusta saber", type: "planner" },
      { en: "Reassuring when it's growing", es: "Tranquilizador cuando crece", type: "saver" },
      { en: "Fine — I check when I need to", es: "Bien: reviso cuando lo necesito", type: "spender" },
      { en: "Stressful — I avoid it", es: "Estresante: lo evito", type: "avoider" },
    ],
  },
  {
    en: "A surprise $500 shows up. You…",
    es: "Aparecen $500 de sorpresa. Tú…",
    options: [
      { en: "Assign it to specific goals", es: "Lo asignas a metas específicas", type: "planner" },
      { en: "Save most of it", es: "Ahorras la mayor parte", type: "saver" },
      { en: "Spend some on something fun", es: "Gastas algo en algo divertido", type: "spender" },
      { en: "Let it sit and decide later", es: "Lo dejas y decides después", type: "avoider" },
    ],
  },
  {
    en: "Budgeting sounds…",
    es: "Hacer un presupuesto suena…",
    options: [
      { en: "Empowering", es: "Empoderante", type: "planner" },
      { en: "Smart and worth it", es: "Inteligente y que vale la pena", type: "saver" },
      { en: "A little restrictive", es: "Un poco restrictivo", type: "spender" },
      { en: "Overwhelming", es: "Abrumador", type: "avoider" },
    ],
  },
  {
    en: "Your biggest money goal is about…",
    es: "Tu mayor meta con el dinero es sobre…",
    options: [
      { en: "Hitting specific targets", es: "Alcanzar objetivos específicos", type: "planner" },
      { en: "Building a safety net", es: "Construir una red de seguridad", type: "saver" },
      { en: "Enjoying life now", es: "Disfrutar la vida ahora", type: "spender" },
      { en: "Getting by without worry", es: "Salir adelante sin preocupaciones", type: "avoider" },
    ],
  },
];

const UI = {
  en: {
    yourType: "Your money personality",
    strength: "Strength:",
    growth: "Growth edge:",
    saved: "Saved to your profile — your AI coach will tailor its tone to this.",
    retake: "Retake quiz",
    see: "See my money personality",
  },
  es: {
    yourType: "Tu personalidad financiera",
    strength: "Fortaleza:",
    growth: "Área de crecimiento:",
    saved: "Guardado en tu perfil: tu coach de IA ajustará su tono a esto.",
    retake: "Repetir el cuestionario",
    see: "Ver mi personalidad financiera",
  },
};

export default function MoneyPersonalityQuiz(_props: { moduleId: string }) {
  const savedType = useWorkbook((s) => s.workbook.profile.moneyPersonality);
  const updateProfile = useWorkbook((s) => s.updateProfile);
  const lang = useI18n((s) => s.lang);
  const [answers, setAnswers] = useState<Record<number, Type>>({});

  const u = UI[lang];
  const allAnswered = QUESTIONS.every((_, i) => answers[i]);

  const finish = () => {
    const tally: Record<Type, number> = { planner: 0, saver: 0, spender: 0, avoider: 0 };
    Object.values(answers).forEach((t) => (tally[t] += 1));
    const winner = (Object.keys(tally) as Type[]).sort((a, b) => tally[b] - tally[a])[0];
    // Store the stable English label.
    updateProfile({ moneyPersonality: TYPES[winner].en.label });
  };

  // Find the type by its stored English label, then show localized copy.
  const resultType = savedType
    ? (Object.keys(TYPES) as Type[]).find((t) => TYPES[t].en.label === savedType)
    : undefined;
  const result = resultType ? TYPES[resultType][lang] : null;

  return (
    <div className="space-y-5">
      {result ? (
        <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-brand-700">{u.yourType}</div>
          <h3 className="text-xl font-extrabold text-slate-900">{result.label}</h3>
          <p className="mt-1 text-sm text-slate-700">{result.blurb}</p>
          <p className="mt-2 text-sm text-slate-700"><strong>{u.strength}</strong> {result.strength}</p>
          <p className="text-sm text-slate-700"><strong>{u.growth}</strong> {result.growth}</p>
          <p className="mt-2 text-xs text-slate-500">{u.saved}</p>
          <Button variant="secondary" className="mt-3" onClick={() => updateProfile({ moneyPersonality: undefined })}>
            {u.retake}
          </Button>
        </div>
      ) : (
        <>
          {QUESTIONS.map((question, i) => (
            <fieldset key={i} className="rounded-xl border border-slate-200 p-4">
              <legend className="px-1 text-sm font-semibold text-slate-800">
                {i + 1}. {question[lang]}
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
                      <span>{opt[lang]}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
          <Button onClick={finish} disabled={!allAnswered}>
            {u.see}
          </Button>
        </>
      )}
    </div>
  );
}
