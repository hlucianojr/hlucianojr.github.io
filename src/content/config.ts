import { defineCollection, z } from 'astro:content';

const insights = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    author: z.string().default('Hector Luciano'),
    lang: z.enum(['en', 'es']).default('es'),
    tags: z.array(z.string()),
    excerpt: z.string(),
    pillar: z
      .enum(['training', 'workflows', 'architecture', 'strategy', 'ai', 'cloud', 'future', 'leadership'])
      .optional(),
  }),
});

export const collections = { insights };
