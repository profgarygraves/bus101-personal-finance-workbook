# BUS 101 — Personal Finance Digital Workbook

An interactive, **privacy-first**, AI-coached digital personal finance workbook for **BUS 101 (Fullerton College)** — released as an **Open Educational Resource (OER)** any community college can fork and adapt.

It modernizes the original BUS 101 paper workbook (Time Value of Money, goals, budgets, net worth, the capstone Financial Plan) into a web app that does the math for students, guides self-discovery, and generates personalized AI coaching prompts.

## Key principles

- **Your data stays on your device.** No backend, no accounts, no PII on a server. Everything lives in your browser (localStorage) and in a JSON file you can export/import. Strong FERPA posture by design.
- **Bring-your-own AI.** The app never calls an LLM or holds API keys. It assembles high-quality, personalized prompts you paste into your own ChatGPT / Claude / Gemini / Copilot. Prompts get smarter as you fill in your profile.
- **Forkable OER.** Static site, MIT licensed, deploys free to GitHub Pages.

## What's included

- **20 modules** (M0 welcome + 19 topic modules) across 6 units, authored as data in `src/content/modules.ts`.
- **Full calculator suite** with live SVG data-viz: Goal Builder, Budget, Cash Flow, TVM, Net Worth, Debt Payoff (avalanche/snowball), Credit Score Simulator, Savings, Investment Growth, Loan/Amortization, Rent-vs-Buy, Retirement, Future Income, Tax estimator, Insurance worksheet.
- **BYO-AI prompt generator** that upgrades from beginner→advanced with profile completeness, and responds in the student's language.
- **Portfolio Compiler** — assembles all work into a printable Financial Plan (Print → Save as PDF).
- **Instructor Mode** — import a student's exported file to review progress, calculations, reflections, AI coaching, and a completion rubric.
- **Gamification** — achievements and a confetti milestone celebration.
- **PWA** — installable + offline-capable.
- **i18n** — English/Spanish UI with a language toggle (module body content is English; the framework supports adding a Spanish content pack).
- **Modern fintech design** — dark hero, emerald/indigo palette, tabular numerals, accessible focus states.

## Tech stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Zustand (state) with localStorage persistence + schema versioning/migrations
- vite-plugin-pwa (service worker + manifest)
- Vitest — 31 tests; the finance engine is validated against the original workbook's printed answer keys

## Develop

```bash
npm install
npm run dev        # local dev server
npm test           # run the finance-engine tests
npm run build      # production build to dist/
npm run preview    # preview the production build
```

## Deploy (GitHub Pages)

Push to `main`. The included GitHub Actions workflow (`.github/workflows/deploy.yml`) tests, builds, and publishes to Pages. The Vite `base` is set to `"./"` and routing uses `HashRouter`, so it works on any project-site path without configuration.

## Project structure

```
src/
  lib/finance.ts        # single source of truth for all financial math (+ tests)
  lib/promptEngine.ts   # progressive AI prompt builder (beginner→advanced)
  data/types.ts         # workbook schema (the exported JSON shape)
  data/persistence.ts   # localStorage + export/import + versioned migrations
  data/store.ts         # Zustand store with autosave
  content/modules.ts    # the curriculum as data (8-part module template)
  calculators/          # TVM, Net Worth, Budget builders
  components/, pages/    # UI
```

## Adapting as an OER

Curriculum lives in `src/content/modules.ts` as plain data — edit titles, concepts, quiz questions, and AI prompts without touching app code. Theme colors are CSS variables in `src/index.css`. See the strategic plan for the full module roadmap and future-state features.

## Disclaimer

Educational use only. Not professional financial or legal advice.
