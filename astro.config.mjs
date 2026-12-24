import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import UnoCSS from "@unocss/astro";
import { unified } from "@astrojs/markdown-remark";
import remarkEmoji from "remark-gemoji";
import rehypeSlug from "rehype-slug-custom-id";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";

const DEV_PORT = 4321;

// https://astro.build/config
export default defineConfig({
  site: "https://h4s.one",
  base: "/",

  server: {
    port: DEV_PORT,
  },

  // v7 defaults to the Sätteri markdown processor, which does not support
  // remark/rehype plugins. Stay on the unified pipeline for now.
  markdown: {
    processor: unified(),
    shikiConfig: {
      theme: "one-dark-pro",
    },

    remarkPlugins: [remarkEmoji],
    rehypePlugins: [
      [
        rehypeSlug,
        {
          enableCustomId: true,
        },
      ],
      [
        rehypeAutolinkHeadings,
        {
          behavior: "wrap",
        },
      ],
      [
        rehypeExternalLinks,
        {
          rel: ["nofollow", "noopener"],
          target: "_blank",
        },
      ],
    ],
  },
  // Keep HTML-aware whitespace compression. v7's new default ("jsx")
  // strips spaces between inline elements.
  compressHTML: true,

  integrations: [mdx(), UnoCSS()],
});
