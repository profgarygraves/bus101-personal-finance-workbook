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
