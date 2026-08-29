/**
 * i18n.ts — lightweight internationalization. A tiny persisted language store
 * plus a string dictionary for the app chrome. English + Spanish ship at
 * launch (large Fullerton ESL population). Module body content is authored in
 * src/content/modules.ts; adding an `es` content pack there extends coverage
 * without touching app code.
 */
import { create } from "zustand";

export type Lang = "en" | "es";
const KEY = "bus101-lang";

type Dict = Record<string, string>;

const en: Dict = {
  "nav.dashboard": "Dashboard",
  "nav.plan": "Plan",
  "nav.instructor": "Instructor",
  "nav.data": "My Data",
  "footer.privacy":
    "Your data stays on this device. Nothing is sent to a server. Educational use only — not professional financial or legal advice.",
  "hero.tag": "Your financial command center",
  "hero.welcome": "Welcome to your Finance Workbook.",
  "hero.welcomeBack": "Welcome back",
  "hero.subtitle":
    "Learn by doing. Work the modules, watch your numbers update live, and generate a personal AI coach prompt at every step.",
  "stat.modules": "Modules complete",
  "stat.goals": "Goals set",
  "stat.profile": "Profile complete",
  "ring.course": "Course",
  "lang.label": "Language",
  "nav.privacy": "Privacy, Safety & FERPA",
  "footer.safety": "Never enter account numbers, SSNs, or passwords.",
  "back.dashboard": "← Dashboard",
  "step.learn": "Learn",
  "step.do": "Do — interactive exercise",
  "step.goal": "Set a goal for this topic",
  "step.reflect": "Reflect",
  "step.ai": "AI coach",
  "step.check": "Knowledge check",
  "step.resources": "Resources",
  "step.completion": "Completion",
  "module.objective": "Objective:",
  "reflect.guidance":
    "Take a moment to connect this topic to your life. Strong reflections note: what you learned, why it matters to you, and one thing you'll do differently. These notes are saved and appear in your Financial Plan — they're often the most personal, valuable part of it.",
  "ai.stepIntro":
    "Generate a personalized prompt, run it in your own AI tool, then paste the answer back to keep it with your work.",
  "resources.intro": "Trusted places to go next (opens in a new tab):",
  "resources.zipTip": "💡 Add your ZIP code on the dashboard to tailor the location-based resources above.",
  "completion.custom": "Mark this bonus module complete once you've set up your AI companion.",
  "completion.adds": "Finishing this module adds",
  "completion.toPlan": "to your Financial Plan portfolio.",
  "completion.mark": "Mark module complete",
  "completion.again": "Mark complete again",
  "celebration.title": "Module complete!",
  "wellness.title": "Financial Wellness Score",
  "wellness.of100": "of 100",
  "wellness.opportunity": "Biggest opportunity:",
  "next.title": "Recommended next step",
  "next.go": "Go →",
  "save.toPlan": "Save to my plan",
  "save.update": "Update my plan",
  "save.saved": "✓ Saved to your plan",
  "save.savedShort": "✓ Saved",
  "quiz.check": "Check my answers",
  "quiz.tryAgain": "Try again",
  "quiz.scored": "You scored",
};

const es: Dict = {
  "nav.dashboard": "Inicio",
  "nav.plan": "Plan",
  "nav.instructor": "Instructor",
  "nav.data": "Mis datos",
  "footer.privacy":
    "Tus datos permanecen en este dispositivo. No se envía nada a un servidor. Solo para fines educativos — no es asesoría financiera ni legal profesional.",
  "hero.tag": "Tu centro de control financiero",
  "hero.welcome": "Bienvenido a tu cuaderno de finanzas.",
  "hero.welcomeBack": "Bienvenido de nuevo",
  "hero.subtitle":
    "Aprende haciendo. Completa los módulos, observa tus números en vivo y genera un mensaje de coach de IA personalizado en cada paso.",
  "stat.modules": "Módulos completos",
  "stat.goals": "Metas establecidas",
  "stat.profile": "Perfil completo",
  "ring.course": "Curso",
  "lang.label": "Idioma",
  "nav.privacy": "Privacidad, seguridad y FERPA",
  "footer.safety": "Nunca ingreses números de cuenta, de Seguro Social ni contraseñas.",
  "back.dashboard": "← Inicio",
  "step.learn": "Aprende",
  "step.do": "Practica — ejercicio interactivo",
  "step.goal": "Fija una meta para este tema",
  "step.reflect": "Reflexiona",
  "step.ai": "Coach de IA",
  "step.check": "Verificación de conocimiento",
  "step.resources": "Recursos",
  "step.completion": "Finalización",
  "module.objective": "Objetivo:",
  "reflect.guidance":
    "Tómate un momento para conectar este tema con tu vida. Las buenas reflexiones anotan: qué aprendiste, por qué te importa y una cosa que harás distinto. Estas notas se guardan y aparecen en tu Plan Financiero; suelen ser la parte más personal y valiosa.",
  "ai.stepIntro":
    "Genera un mensaje personalizado, ejecútalo en tu propia herramienta de IA y luego pega la respuesta aquí para guardarla con tu trabajo.",
  "resources.intro": "Lugares confiables para seguir (se abren en una pestaña nueva):",
  "resources.zipTip": "💡 Agrega tu código postal en el inicio para adaptar los recursos locales de arriba.",
  "completion.custom": "Marca este módulo extra como completo una vez que hayas configurado tu compañero de IA.",
  "completion.adds": "Al terminar este módulo se agrega",
  "completion.toPlan": "a tu portafolio del Plan Financiero.",
  "completion.mark": "Marcar módulo como completo",
  "completion.again": "Marcar como completo otra vez",
  "celebration.title": "¡Módulo completado!",
  "wellness.title": "Puntaje de bienestar financiero",
  "wellness.of100": "de 100",
  "wellness.opportunity": "Mayor oportunidad:",
  "next.title": "Siguiente paso recomendado",
  "next.go": "Ir →",
  "save.toPlan": "Guardar en mi plan",
  "save.update": "Actualizar mi plan",
  "save.saved": "✓ Guardado en tu plan",
  "save.savedShort": "✓ Guardado",
  "quiz.check": "Revisar mis respuestas",
  "quiz.tryAgain": "Intentar de nuevo",
  "quiz.scored": "Obtuviste",
};

const DICTS: Record<Lang, Dict> = { en, es };

function initialLang(): Lang {
  try {
    const v = localStorage.getItem(KEY);
    return v === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

interface I18nState {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

// Bind `t` to a specific language so its identity CHANGES when the language
// changes. Components that select only `t` then re-render on a language switch.
function makeT(lang: Lang) {
  return (key: string) => DICTS[lang][key] ?? en[key] ?? key;
}

export const useI18n = create<I18nState>((set) => {
  const lang = initialLang();
  return {
    lang,
    t: makeT(lang),
    setLang: (l) => {
      try {
        localStorage.setItem(KEY, l);
      } catch {
        /* ignore */
      }
      set({ lang: l, t: makeT(l) });
    },
  };
});
