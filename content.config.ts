import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { ARTICLE_TOPICS } from '@/entities/article/model/article.model'

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  topic: z.enum(ARTICLE_TOPICS),
  cover: z.object({ src: z.string(), width: z.number(), height: z.number() }),
  cta: z.string().optional(),
})

/** Kabar Robust articles, moved from the old WordPress site; the file name is the URL slug. */
const kabar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/kabar' }),
  schema: articleSchema,
})

/** English editions of the same articles, under the same slugs. */
const kabarEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/kabar-en' }),
  schema: articleSchema,
})

export const collections = { kabar, kabarEn }
