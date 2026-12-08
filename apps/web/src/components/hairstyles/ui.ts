import type { Lang } from '@/content/hairstyles'

export const UI = {
  en: {
    home: 'Home',
    hairstyles: 'Hairstyles',
    book: 'Book an appointment',
    bookThis: 'Book this service',
    whatsapp: (name: string) => `Hi AfroGlow Studio! I'd like to book: ${name}.`,
    switchLang: 'Skaityti lietuviškai',
    priceFrom: 'Prices from',
    from: 'from',
    pricesTitle: 'Prices & booking',
    pricesNote: 'Starting prices — your stylist confirms the final price at your free consultation.',
    included: 'What’s included',
    faqTitle: 'Frequently asked questions',
    related: 'More hairstyles',
    view: 'View style',
  },
  lt: {
    home: 'Pradžia',
    hairstyles: 'Šukuosenos',
    book: 'Rezervuoti vizitą',
    bookThis: 'Rezervuoti šią paslaugą',
    whatsapp: (name: string) => `Sveiki, AfroGlow Studio! Norėčiau užsiregistruoti: ${name}.`,
    switchLang: 'Read in English',
    priceFrom: 'Kainos nuo',
    from: 'nuo',
    pricesTitle: 'Kainos ir rezervacija',
    pricesNote: 'Pradinės kainos – galutinę kainą stilistas patvirtins nemokamos konsultacijos metu.',
    included: 'Ką apima paslauga',
    faqTitle: 'Dažniausiai užduodami klausimai',
    related: 'Kitos šukuosenos',
    view: 'Plačiau',
  },
} as const

export function formatPrice(price: number, lang: Lang): string {
  const amount = Number.isInteger(price) ? String(price) : price.toFixed(2)
  return lang === 'lt' ? `${amount.replace('.', ',')} €` : `€${amount}`
}

export function formatDuration(minutes: number, lang: Lang): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  const hourUnit = lang === 'lt' ? 'val.' : 'h'
  if (!h) return `${m} min`
  return m ? `${h} ${hourUnit} ${m} min` : `${h} ${hourUnit}`
}
