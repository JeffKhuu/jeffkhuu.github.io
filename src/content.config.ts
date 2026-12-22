import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const quotes = defineCollection({
  loader: file("src/content/quotes.json"),
  schema: z.object({
    body: z.string(),
    originator: z.string(),
  }),
});

const posts = defineCollection({
  loader: glob({base: 'src/content/posts', pattern: '**/*.{md,mdx}'}),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    topics: z.array(z.string()).default([]),
  })
})

export const collections = { quotes, posts };