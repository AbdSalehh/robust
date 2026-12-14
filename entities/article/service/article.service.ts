import { getCollection, getEntry, type CollectionEntry } from 'astro:content'
import type { Locale } from '@/shared/i18n'
import { readingMinutes, type ArticleSummary } from '../model/article.model'

export type ArticleEntry = CollectionEntry<'kabar'> | CollectionEntry<'kabarEn'>

const COLLECTION = { id: 'kabar', en: 'kabarEn' } as const

const toSummary = (entry: ArticleEntry): ArticleSummary => ({
  slug: entry.id,
  ...entry.data,
  readingMinutes: readingMinutes(entry.body ?? ''),
})

export const ArticleService = {
  async list(locale: Locale = 'id'): Promise<ArticleSummary[]> {
    const entries = await getCollection(COLLECTION[locale])
    return entries
      .map(toSummary)
      .sort((first, second) => second.publishedAt.getTime() - first.publishedAt.getTime())
  },

  async slugs(): Promise<string[]> {
    return (await getCollection('kabar')).map((entry) => entry.id)
  },

  /** Falls back to the Indonesian edition when an article has no translation yet. */
  async find(slug: string, locale: Locale = 'id'): Promise<ArticleEntry | undefined> {
    return (await getEntry(COLLECTION[locale], slug)) ?? getEntry('kabar', slug)
  },

  summarize: toSummary,

  /** Same topic first (newest first), then the newest of the rest. */
  async related(
    article: ArticleSummary,
    locale: Locale = 'id',
    limit = 3,
  ): Promise<ArticleSummary[]> {
    const others = (await this.list(locale)).filter((candidate) => candidate.slug !== article.slug)
    const sameTopic = others.filter((candidate) => candidate.topic === article.topic)
    const rest = others.filter((candidate) => candidate.topic !== article.topic)
    return [...sameTopic, ...rest].slice(0, limit)
  },
}
