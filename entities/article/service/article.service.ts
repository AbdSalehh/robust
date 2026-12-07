import { getCollection, getEntry, type CollectionEntry } from 'astro:content'
import { readingMinutes, type ArticleSummary } from '../model/article.model'

export type ArticleEntry = CollectionEntry<'kabar'>

const toSummary = (entry: ArticleEntry): ArticleSummary => ({
  slug: entry.id,
  ...entry.data,
  readingMinutes: readingMinutes(entry.body ?? ''),
})

export const ArticleService = {
  async list(): Promise<ArticleSummary[]> {
    const entries = await getCollection('kabar')
    return entries
      .map(toSummary)
      .sort((first, second) => second.publishedAt.getTime() - first.publishedAt.getTime())
  },

  async find(slug: string): Promise<ArticleEntry | undefined> {
    return getEntry('kabar', slug)
  },

  summarize: toSummary,

  /** Same topic first (newest first), then the newest of the rest. */
  async related(article: ArticleSummary, limit = 3): Promise<ArticleSummary[]> {
    const others = (await this.list()).filter((candidate) => candidate.slug !== article.slug)
    const sameTopic = others.filter((candidate) => candidate.topic === article.topic)
    const rest = others.filter((candidate) => candidate.topic !== article.topic)
    return [...sameTopic, ...rest].slice(0, limit)
  },
}
