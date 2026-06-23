import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useI18n } from "../i18n/i18n";

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const t = useI18n((s) => s.t);
  const lang = useI18n((s) => s.lang);
  const setLang = useI18n((s) => s.setLang);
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
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 text-xs text-slate-500">🔒 {t("footer.privacy")}</div>
      </footer>
    </div>
  );
}
