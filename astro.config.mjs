// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import { SITE } from "./src/config/site.ts";

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  integrations: [
    mdx(),
    sitemap({
      // Old pages that now redirect into the FAQ.
      filter: (page) => !/\/(feedback|support|docs)(\/|$)/.test(page),
    }),
  ],

  // Feedback, support and the guides now live in the FAQ.
  redirects: {
    "/feedback": "/faq/#feedback",
    "/support": "/faq/#support",
    "/docs": "/faq/",
    "/docs/data-format": "/faq/#data-format",
    "/docs/wind-direction-convention": "/faq/#direction-convention",
    "/docs/how-to-read-a-wind-rose": "/faq/#how-to-read-a-wind-rose",
    "/docs/wind-rose-for-sailing": "/faq/#common-applications",
    "/docs/wind-rose-wind-energy": "/faq/#common-applications",
    "/docs/how-it-works": "/faq/#how-it-works",
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
