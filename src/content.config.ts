import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    moduleId: z.string(),
    service: z.string(),
    statusBadge: z.string(),
    featuredOrder: z.number().default(1),
    coreTech: z.array(z.string()),
    summary: z.string(),
    highlights: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
        context: z.string().optional(),
      })
    ),
    githubUrl: z.string().url().optional(),
    liveDemoUrl: z.string().url().optional(),
  }),
});

export const collections = {
  'case-studies': caseStudies,
};
