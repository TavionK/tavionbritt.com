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
      series: z.enum(['Accessibility', "A Coder's Journey"]),
      readTime: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      card: image().optional(),
      ogImageAlt: z.string().optional(),
      draft: z.boolean().optional().default(false),
    }),
})

export const collections = { writing }
