import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const options = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/options' }),
  schema: z.object({
    code: z.enum(['A', 'B', 'C', 'D']),
    title: z.string(),
    subtitle: z.string(),
    countries: z.array(z.string()),
    cities: z.array(z.string()),
    vibe: z.array(z.string()),
    intensity: z.enum(['Low', 'Medium', 'High']),
    headlineStat: z.string(),
    order: z.number(),
    vibeChips: z.array(z.object({
      label: z.string(),
      level: z.enum(['strong', 'some', 'skip']),
    })).optional(),
  }),
});

export const collections = { options };
