import { defineCollection } from 'astro:content'
import { z } from 'zod'
import { glob } from 'astro/loaders'

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      dek: z.string(),
      pubDate: z.coerce.date(),
      pillar: z.enum(['Accessibility', 'Engineering', 'Off the Clock']),
      type: z.enum(['Article', 'Audit write-up', 'Project write-up', 'Case study']),
      readTime: z.string().optional(),
      card: image().optional(),
      ogImageAlt: z.string().optional(),
      draft: z.boolean().optional().default(false),
    }),
})

export const collections = { writing }
