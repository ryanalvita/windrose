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
      filter: (page) => !/\/(feedback|support)\/?$/.test(page),
    }),
  ],

  // Feedback and support are questions on the FAQ page now.
  redirects: {
    "/feedback": "/faq/#feedback",
    "/support": "/faq/#support",
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
