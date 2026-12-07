export interface UtmParams {
  source: string
  medium: string
  campaign: string
  content?: string
}

/** Tags an outbound share URL so visits it brings back show up per network in GA4. */
export const withUtm = (url: string, { source, medium, campaign, content }: UtmParams): string => {
  const tagged = new URL(url)
  tagged.searchParams.set('utm_source', source)
  tagged.searchParams.set('utm_medium', medium)
  tagged.searchParams.set('utm_campaign', campaign)
  if (content) tagged.searchParams.set('utm_content', content)
  return tagged.toString()
}
