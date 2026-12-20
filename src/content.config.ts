import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    id: z.string(),
    order: z.number(),
    title: z.string(),
    domain: z.string(),
    category: z.enum(['hardware', 'embedded', 'software']),
    status: z.enum(['In Progress', 'Completed']),
    date: z.string(),
    location: z.string(),
    role: z.string(),
    summary: z.string(),
    headlineMetric: z.string(),
    tools: z.array(z.string()),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    coverImage: z.string().optional(),
    coverPosition: z.string().optional(),
    featured: z.boolean().default(true),
    specs: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
    figures: z
      .array(
        z.object({
          label: z.string(),
          title: z.string(),
          caption: z.string(),
          recommendedPath: z.string(),
          src: z.string().optional(),
        })
      )
      .optional(),
  }),
});

export const collections = { projects };
