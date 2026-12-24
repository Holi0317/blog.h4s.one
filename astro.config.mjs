import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import UnoCSS from "@unocss/astro";
import { satteri } from "@astrojs/markdown-satteri";
import {
  autolinkHeadings,
  externalLinks,
  gemoji,
} from "./src/markdown/index.ts";

const DEV_PORT = 4321;

// https://astro.build/config
export default defineConfig({
  site: "https://h4s.one",
  base: "/",

  server: {
    port: DEV_PORT,
  },

  markdown: {
    processor: satteri({
      mdastPlugins: [gemoji],
      hastPlugins: [autolinkHeadings, externalLinks],
      features: {
        attributes: true,
      },
    }),
    shikiConfig: {
      theme: "one-dark-pro",
    },
  },
  compressHTML: true,

  integrations: [mdx(), UnoCSS()],
});
