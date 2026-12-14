import { LOCALE_META, type Locale, type Localized } from '@/shared/i18n'

export const ARTICLE_TOPICS = ['Proyek & Margin', 'AI Organisasi', 'GT League', 'Regulasi'] as const

export type ArticleTopic = (typeof ARTICLE_TOPICS)[number]

/** Topics stay Indonesian in frontmatter so both editions share one enum; only the label changes. */
export const ARTICLE_TOPIC_LABELS: Localized<Record<ArticleTopic, string>> = {
  id: {
    'Proyek & Margin': 'Proyek & Margin',
    'AI Organisasi': 'AI Organisasi',
    'GT League': 'GT League',
    Regulasi: 'Regulasi',
  },
  en: {
    'Proyek & Margin': 'Projects & Margin',
    'AI Organisasi': 'AI in the Organisation',
    'GT League': 'GT League',
    Regulasi: 'Regulation',
  },
}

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

export const formatArticleDate = (date: Date, locale: Locale = 'id'): string =>
  new Intl.DateTimeFormat(LOCALE_META[locale].date, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date)
