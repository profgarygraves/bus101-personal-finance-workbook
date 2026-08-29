# Adopting & Contributing

This workbook is an **open educational resource (MIT licensed)**. You're welcome to fork it, adapt it for your own
course, and deploy your own copy. This guide covers both.

## Adopt it for your course (fork & rebrand)

1. **Fork** the repository on GitHub (or "Use this template" / clone it).
2. **Install and run:**
   ```bash
   npm install
   npm run dev
   ```
3. **Rebrand** — no code changes needed for the basics:
   - App name: `index.html` `<title>` and the logo text in `src/components/Layout.tsx`.
   - Colors: the theme tokens in `src/index.css` (`--color-brand-*`, `--color-money-*`) and the per-unit colors in `src/content/units.ts`.
   - PWA name/icon: `vite.config.ts` (`manifest`) and `public/icon.svg`.
4. **Edit the curriculum** — it's all data in `src/content/modules.ts`. Each module is one object; change titles, objectives, concepts, quiz questions, reflection prompts, AI prompts, and resources without touching app code. See "Content model" below.
5. **Localize resources** — swap in your own campus links (financial aid, career/transfer centers) in the `resources` arrays.

## Deploy

- **GitHub Pages (free):** push to `main`; the included workflow (`.github/workflows/deploy.yml`) tests, builds, and publishes. The build uses `base: "./"` + `HashRouter`, so it works at any path with no server config.
- **Any static host / campus server (e.g. IIS):** `npm run build` and upload `dist/`. A `web.config` (in `public/`) supplies the IIS MIME types the PWA needs. `npm run deploy` also stages the build for a Dreamweaver-based workflow (see `scripts/stage-for-dreamweaver.mjs`).

## Content model

`src/content/modules.ts` exports `MODULES: ModuleDef[]`. Each module has:

| Field | Purpose |
|---|---|
| `id`, `unit`, `title`, `blurb` | Identity and dashboard card |
| `objectives`, `concepts` | The "Learn" step |
| `calculators` | Interactive tools shown in "Do" (ids resolved in `src/pages/ModulePage.tsx`) |
| `reflectionPrompts` | The "Reflect" step |
| `aiTopic`, `aiAsks` | Feed the BYO-AI prompt generator |
| `knowledgeCheck` | Auto-graded quiz (3–5 questions) |
| `planBlock` | What the module contributes to the Financial Plan |
| `resources` | Trusted external links (gov/nonprofit) |

Spanish translations live in `src/content/modules.es.ts` (an overrides map); UI-chrome strings live in `src/i18n/i18n.ts`.

**Adding a calculator:** create a component in `src/calculators/`, register it in the `CALCULATORS` map in `src/pages/ModulePage.tsx`, add its id to `CalculatorId` in `modules.ts`, and reference it from a module's `calculators` array. Financial math belongs in `src/lib/finance.ts` / `planners.ts` (both unit-tested).

## Principles to preserve when contributing

- **Privacy-first:** no backend, no accounts; student data stays on-device (localStorage + export/import). Don't add code that transmits student data.
- **BYO-AI:** the app never calls an LLM or holds API keys — it generates prompts the student runs in their own AI tool.
- **Accessible:** keep semantic HTML, labeled controls, visible focus, and WCAG-AA contrast in both themes.
- **Tested math:** add a Vitest test for any new financial calculation.

Run `npm test` and `npm run build` before opening a pull request.
