import { defineConfig } from "vite";
import { resolve } from "node:path";

// One HTML shell per page; src/site/main.ts renders the page named by <body data-page>.
// Absolute base ("/"): pages live in folders (/work/peguin/), so asset paths must not be relative.
const pages = ["index", "about/index", "work/index", "work/peguin/index", "work/dopple/index", "work/pennai/index", "systems/index", "contact/index", "terminal/index", "404"];

export default defineConfig({
  base: "/",
  build: {
    target: "es2022", assetsInlineLimit: 0, chunkSizeWarningLimit: 1200,
    rollupOptions: { input: Object.fromEntries(pages.map((p) => [p.replace(/\/index$/, "") || "index", resolve(__dirname, `${p}.html`)])) },
  },
});
