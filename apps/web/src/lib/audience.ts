/**
 * Service audience segments — Women / Men / Children, plus "Everyone" for
 * unisex services. The admin sets this per service (Admin → Services), it is
 * stored on `Service.audience`, and it drives the segment tabs on /services,
 * the badges on every service card and the quick links on the homepage.
 */
export type Audience = 'WOMEN' | 'MEN' | 'KIDS' | 'ALL'

/** Segment tabs in display order. 'ALL' is last — it reads as "unisex". */
export const AUDIENCES: Audience[] = ['WOMEN', 'MEN', 'KIDS', 'ALL']

/** The values the admin can pick from (same order as the public tabs). */
export const AUDIENCE_OPTIONS: Audience[] = AUDIENCES

type Locale = 'en' | 'lt'

const LABELS: Record<Audience, Record<Locale, string>> = {
  WOMEN: { en: 'Women',    lt: 'Moterims'  },
  MEN:   { en: 'Men',      lt: 'Vyrams'    },
  KIDS:  { en: 'Children', lt: 'Vaikams'   },
  ALL:   { en: 'Everyone', lt: 'Visiems'   },
}

const TAGLINES: Record<Audience, Record<Locale, string>> = {
  WOMEN: {
    en: 'Braids, locs, wigs, colour and styling',
    lt: 'Pynimai, dredai, perukai, dažymas ir stilizavimas',
  },
  MEN: {
    en: 'Fades, line-ups, beards and grooming',
    lt: 'Kirpimai, kontūrai, barzdos ir priežiūra',
  },
  KIDS: {
    en: 'Gentle cuts and styles for little ones',
    lt: 'Švelnūs kirpimai ir šukuosenos mažiesiems',
  },
  ALL: {
    en: 'Unisex services everyone can book',
    lt: 'Universalios paslaugos visiems',
  },
}

export function audienceLabel(audience: Audience, locale: Locale = 'en') {
  return LABELS[audience][locale]
}

export function audienceTagline(audience: Audience, locale: Locale = 'en') {
  return TAGLINES[audience][locale]
}

/** Slug used in URLs, e.g. /services?for=women. */
export function audienceSlug(audience: Audience) {
  return audience.toLowerCase()
}

export function audienceFromSlug(slug?: string | null): Audience | null {
  const raw = (slug ?? '').trim().toUpperCase()
  if (raw === 'FEMALE' || raw === 'WOMAN') return 'WOMEN'
  if (raw === 'MALE' || raw === 'MAN') return 'MEN'
  if (raw === 'CHILDREN' || raw === 'CHILD' || raw === 'KID') return 'KIDS'
  if (raw === 'EVERYONE' || raw === 'UNISEX') return 'ALL'
  return (AUDIENCES as string[]).includes(raw) ? (raw as Audience) : null
}

/**
 * Keyword fallback for services saved before the segment field existed (or
 * while the API is still on an older deploy and omits `audience`). Only strong
 * signals classify — anything ambiguous stays "Everyone" rather than guessing.
 */
const KEYWORDS: { audience: Audience; keys: string[] }[] = [
  { audience: 'KIDS',  keys: ['kid', 'child', 'junior', 'baby', 'toddler', 'vaik'] },
  { audience: 'MEN',   keys: ['men', "men's", 'beard', 'shave', 'barber', 'moustache', 'mustache', 'vyr', 'barzd', 'skut'] },
  { audience: 'WOMEN', keys: ['women', "women's", 'ladies', 'wig', 'weave', 'lash', 'nail', 'manicure', 'pedicure', 'moter', 'perukas'] },
]

type ServiceLike = {
  audience?: string | null
  name?: string | null
  category?: string | null
  description?: string | null
}

/** The segment a service belongs to — explicit value first, keywords second. */
export function resolveAudience(service: ServiceLike): Audience {
  const explicit = audienceFromSlug(service.audience)
  if (explicit) return explicit

  const hay = `${service.name ?? ''} ${service.category ?? ''} ${service.description ?? ''}`.toLowerCase()
  return KEYWORDS.find(k => k.keys.some(key => hay.includes(key)))?.audience ?? 'ALL'
}

/**
 * Does a service belong in the given tab? Unisex services show in every
 * segment, so a client browsing "Men" still sees the shared treatments.
 */
export function matchesAudience(service: ServiceLike, tab: Audience | 'EVERY'): boolean {
  if (tab === 'EVERY') return true
  const resolved = resolveAudience(service)
  return resolved === tab || resolved === 'ALL'
}
