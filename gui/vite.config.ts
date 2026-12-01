import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const pagesBase = process.env.AKRIBIA_BASE;

// Visit counts for the web page only; the desktop app never loads this.
const goatcounter: Plugin = {
  name: "goatcounter",
  transformIndexHtml: () => [
    {
      tag: "script",
      attrs: {
        "data-goatcounter": "https://londopy.goatcounter.com/count",
        async: true,
        src: "https://gc.zgo.at/count.js",
      },
      injectTo: "body",
    },
  ],
};

// `base` is "/" for local dev and the Tauri desktop build (assets served from
// the app root), and "/akribia/" for the GitHub Pages deploy (set via the
// AKRIBIA_BASE env var in .github/workflows/pages.yml).
export default defineConfig({
  base: pagesBase ?? "/",
  plugins: [react(), pagesBase ? goatcounter : null],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  clearScreen: false,
  server: { port: 5173, strictPort: true },
});
