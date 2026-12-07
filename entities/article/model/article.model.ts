export const ARTICLE_TOPICS = ['Proyek & Margin', 'AI Organisasi', 'GT League', 'Regulasi'] as const

export type ArticleTopic = (typeof ARTICLE_TOPICS)[number]

export const ARTICLE_BASE_PATH = '/kabar-robust'

export interface ArticleSummary {
  slug: string
  title: string
  description: string
  publishedAt: Date
  topic: ArticleTopic
  cover: { src: string; width: number; height: number }
  readingMinutes: number
}

export const articlePath = (slug: string): string => `${ARTICLE_BASE_PATH}/${slug}`

const WORDS_PER_MINUTE = 200

export const readingMinutes = (body: string): number =>
  Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE))

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
})

export const formatArticleDate = (date: Date): string => dateFormatter.format(date)
