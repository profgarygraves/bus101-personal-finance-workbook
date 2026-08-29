import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useI18n } from "../i18n/i18n";
import { useTheme, type Theme } from "../theme/useTheme";
import { useStorageStatus } from "../data/storageStatus";
import { useWorkbook } from "../data/store";
import { exportWorkbook } from "../data/persistence";

const THEME_OPTIONS: { id: Theme; icon: string; label: string }[] = [
  { id: "light", icon: "☀", label: "Light" },
  { id: "dark", icon: "☾", label: "Dark" },
  { id: "auto", icon: "◐", label: "Auto" },
];

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const t = useI18n((s) => s.t);
  const lang = useI18n((s) => s.lang);
  const setLang = useI18n((s) => s.setLang);
  const theme = useTheme((s) => s.theme);
  const setTheme = useTheme((s) => s.setTheme);
  const storageFailed = useStorageStatus((s) => s.failed);
  const storageDismissed = useStorageStatus((s) => s.dismissed);
  const dismissStorage = useStorageStatus((s) => s.dismiss);
  const workbook = useWorkbook((s) => s.workbook);
  const isActive = (p: string) => (p === "/" ? pathname === "/" : pathname.startsWith(p));
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-ink-800 bg-ink-900/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
          <Link to="/" className="flex items-center gap-2.5 font-extrabold text-white">
            <span
              aria-hidden
              className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-emerald-400 text-base text-ink-950 shadow-lg shadow-brand-600/30"
            >
              ◈
            </span>
            <span className="bg-gradient-to-r from-brand-200 to-emerald-200 bg-clip-text leading-tight tracking-tight text-transparent">
              PERSONAL FINANCE WORKBOOK
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1 whitespace-nowrap text-sm font-semibold">
            {[
              { to: "/", label: t("nav.dashboard") },
              { to: "/portfolio", label: t("nav.plan") },
              { to: "/instructor", label: t("nav.instructor") },
              { to: "/settings", label: t("nav.data") },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`rounded-lg px-2.5 py-1.5 transition sm:px-3 ${
                  isActive(l.to) ? "bg-ink-700 text-white" : "text-slate-300 hover:bg-ink-800 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="ml-1 flex overflow-hidden rounded-lg border border-ink-700" role="group" aria-label={t("lang.label")}>
              {(["en", "es"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-2 py-1 text-xs font-bold uppercase ${lang === l ? "bg-brand-600 text-white" : "text-slate-300 hover:bg-ink-800"}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="flex overflow-hidden rounded-lg border border-ink-700" role="group" aria-label="Theme">
              {THEME_OPTIONS.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setTheme(o.id)}
                  aria-pressed={theme === o.id}
                  title={o.label}
                  className={`px-2 py-1 text-sm ${theme === o.id ? "bg-brand-600 text-white" : "text-slate-300 hover:bg-ink-800"}`}
                >
                  <span aria-hidden>{o.icon}</span>
                  <span className="sr-only">{o.label}</span>
                </button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      {storageFailed && !storageDismissed && (
        <div role="alert" className="border-b border-rose-300 bg-rose-100 text-rose-900">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm">
            <span>
              ⚠️ Your browser couldn't save your latest changes (storage may be full). Download a backup so you don't
              lose your work.
            </span>
            <span className="flex gap-2">
              <button
                onClick={() => exportWorkbook(workbook)}
                className="rounded-lg bg-rose-600 px-3 py-1 font-semibold text-white hover:bg-rose-700"
              >
                Download backup
              </button>
              <button onClick={dismissStorage} className="rounded-lg px-3 py-1 font-semibold text-rose-700 hover:bg-rose-200">
                Dismiss
              </button>
            </span>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 text-xs text-slate-500">
          🔒 {t("footer.privacy")} {t("footer.safety")}{" "}
          <Link to="/privacy" className="font-semibold text-brand-700 underline">
            {t("nav.privacy")}
          </Link>
        </div>
      </footer>
    </div>
  );
}
