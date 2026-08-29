import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useWorkbook } from "./data/store";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";
import Settings from "./pages/Settings";
import Portfolio from "./pages/Portfolio";
import Certificate from "./pages/Certificate";
import Instructor from "./pages/Instructor";
import Privacy from "./pages/Privacy";

/** Reset scroll to the top whenever the route changes (SPA nav keeps it otherwise). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // "instant" jumps immediately, overriding the page's CSS smooth-scroll.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  const init = useWorkbook((s) => s.init);
  const initialized = useWorkbook((s) => s.initialized);

  // Hydrate from localStorage once on startup.
  useEffect(() => {
    init();
  }, [init]);

  if (!initialized) {
    return (
      <div className="grid min-h-screen place-items-center text-slate-500">Loading your workbook…</div>
    );
  }

  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/module/:id" element={<ModulePage />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/certificate" element={<Certificate />} />
        <Route path="/instructor" element={<Instructor />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
