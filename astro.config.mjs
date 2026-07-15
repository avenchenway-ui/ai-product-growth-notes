import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

export default defineConfig({
  site: process.env.SITE_URL || "https://avenchenway-ui.github.io",
  base: process.env.BASE_URL || "/ai-product-growth-notes",
  output: "static",
  integrations: [
    mdx(),
    sitemap({ changefreq: "weekly", priority: 0.7 }),
    tailwind(),
    react(),
  ],
});
