import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string(),
    authorImage: z.string().optional(),
    date: z.string(),
    image: z.string(),
    tags: z.array(z.string()).min(1),
    featured: z.boolean().optional(),
    related: z.array(z.string()).optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
  }),
});

export const collections = { essays, pages };
