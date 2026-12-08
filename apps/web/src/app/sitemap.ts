import type { MetadataRoute } from 'next'
import { HAIRSTYLES, hairstyleLanguages } from '@/content/hairstyles'
import { getServices } from '@/lib/server-api'
import { SITE } from '@/lib/site'

export const revalidate = 86400

const abs = (path: string) => `${SITE.url}${path}`

const withAlternates = (languages: Record<string, string>) => ({
  alternates: { languages: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, abs(v)])) },
})

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const core: MetadataRoute.Sitemap = [
    { url: abs('/'), priority: 1, changeFrequency: 'weekly' },
    { url: abs('/services'), priority: 0.9, changeFrequency: 'weekly' },
    { url: abs('/gallery'), priority: 0.6, changeFrequency: 'weekly' },
    { url: abs('/about'), priority: 0.6, changeFrequency: 'monthly' },
    { url: abs('/professionals'), priority: 0.6, changeFrequency: 'weekly' },
    { url: abs('/book'), priority: 0.7, changeFrequency: 'monthly' },
    { url: abs('/rent-a-spot'), priority: 0.5, changeFrequency: 'monthly' },
    { url: abs('/privacy'), priority: 0.2, changeFrequency: 'yearly' },
    { url: abs('/terms'), priority: 0.2, changeFrequency: 'yearly' },
    { url: abs('/gdpr'), priority: 0.2, changeFrequency: 'yearly' },
  ].map(entry => ({ ...entry, lastModified: now })) as MetadataRoute.Sitemap

  const hubLanguages = hairstyleLanguages()
  const hubs: MetadataRoute.Sitemap = Object.values(hubLanguages).map(path => ({
    url: abs(path),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
    ...withAlternates(hubLanguages),
  }))

  const styles: MetadataRoute.Sitemap = HAIRSTYLES.flatMap(style => {
    const languages = hairstyleLanguages(style)
    return Object.values(languages).map(path => ({
      url: abs(path),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      ...withAlternates(languages),
    }))
  })

  const services: MetadataRoute.Sitemap = (await getServices()).map(s => ({
    url: abs(`/services/${s.id}`),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [...core, ...hubs, ...styles, ...services]
}
