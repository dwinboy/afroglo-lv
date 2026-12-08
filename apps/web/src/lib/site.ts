import type { Metadata } from 'next'

/**
 * Business facts used by search metadata and structured data. Keep these in
 * step with the footer and with the Google Business Profile: Google compares
 * name / address / phone across sources, and mismatches cost local ranking.
 */
export const SITE = {
  url: 'https://www.afroglowstudio.com',
  name: 'AfroGlow Studio',
  phone: '+37069150485',
  email: 'afroglowstudiostudio@gmail.com',
  address: {
    street: 'Kalvarijų g. 88',
    city: 'Vilnius',
    country: 'LT',
  },
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '21:00' },
    { days: ['Saturday'], opens: '09:00', closes: '19:00' },
    { days: ['Sunday'], opens: '10:00', closes: '17:00' },
  ],
  social: [
    'https://instagram.com/afroglowstudio370',
    'https://tiktok.com/@afroglow370',
    'https://facebook.com/afroglowlt',
  ],
} as const

export const SALON_ID = `${SITE.url}/#salon`

/**
 * Per-page metadata with a canonical URL and matching Open Graph tags.
 *
 * Next replaces (not merges) a parent's `openGraph` when a page sets one, so
 * this always fills the whole object. The share image comes from the
 * app/opengraph-image file, which overrides config and so survives.
 */
export function pageMetadata({
  title,
  description,
  path,
  languages,
  absoluteTitle = false,
  locale = 'en',
}: {
  title: string
  description: string
  path: string
  /** hreflang alternates, e.g. { en: '/hairstyles/x', lt: '/lt/sukuosenos/y' } */
  languages?: Record<string, string>
  /** Use the title as-is instead of appending " | AfroGlow Studio". */
  absoluteTitle?: boolean
  locale?: 'en' | 'lt'
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      ...(languages ? { languages: { ...languages, 'x-default': languages.en ?? path } } : {}),
    },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: locale === 'lt' ? 'lt_LT' : 'en_US',
      url: path,
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}
