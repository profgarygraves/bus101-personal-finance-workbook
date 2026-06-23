import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

// Relative base ("./") keeps the build portable: it works locally, on GitHub
// Pages project sites (/<repo>/), and in any forked OER deployment without
// hard-coding a repository name. Routing uses HashRouter for the same reason.
// Test config lives in vitest.config.ts to avoid mixing Vite/Vitest types.
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg"],
      manifest: {
        name: "BUS 101 Personal Finance Workbook",
        short_name: "Finance Workbook",
        description: "An interactive, privacy-first personal finance learning companion.",
        theme_color: "#0b1020",
        background_color: "#0b1020",
        display: "standalone",
        icons: [
          { src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" },
        ],
      },
      // Keep the dev server free of a service worker; SW only in production builds.
      devOptions: { enabled: false },
    }),
  ],
});
