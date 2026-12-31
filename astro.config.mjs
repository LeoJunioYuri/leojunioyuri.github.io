// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build
export default defineConfig({
  // GitHub Pages user site -> served at the domain root.
  site: "https://leojunioyuri.github.io",
  base: "/",
  trailingSlash: "ignore",
  integrations: [sitemap(), mdx()],
  i18n: {
    defaultLocale: "pt",
    locales: ["pt", "en"],
    routing: {
      // PT lives at "/", EN lives at "/en/".
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    shikiConfig: {
      // Both palettes ship as CSS variables; global.css picks one per theme.
      themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
