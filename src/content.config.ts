import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const tagCollection = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/tag" }),
  schema: z.object({
    color: z.string(),
  }),
});

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    /**
     * Title of the post
     */
    title: z.string(),

    /**
     * Small snippet for preview
     */
    snippet: z.string(),

    /**
     * Publish date
     */
    pubDate: z.coerce.date(),

    /**
     * Github discussion ID for this post
     */
    discuss: z.coerce.number().optional(),

    tags: z.array(reference("tag")).default(() => []),

    /**
     * If true, do not include this in production site
     */
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  tag: tagCollection,
  blog: blogCollection,
};
