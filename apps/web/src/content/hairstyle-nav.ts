/**
 * Slugs and names of the hairstyle pages, kept apart from the page copy
 * (content/hairstyles.ts) so client components like the footer can link to
 * every style without shipping all of that text to the browser.
 */

export type NavLang = 'en' | 'lt'

export const HUB_PATHS: Record<NavLang, string> = {
  en: '/hairstyles',
  lt: '/lt/sukuosenos',
}

export const HAIRSTYLE_NAV = {
  'dreadlocks':      { en: { slug: 'dreadlocks',       name: 'Dreadlocks & Locs' },           lt: { slug: 'dredai',            name: 'Dredai' } },
  'box-braids':      { en: { slug: 'box-braids',       name: 'Box Braids' },                  lt: { slug: 'afro-kasytes',      name: 'Afro kasytės (box braids)' } },
  'knotless-braids': { en: { slug: 'knotless-braids',  name: 'Knotless Braids' },             lt: { slug: 'knotless-kasytes',  name: 'Knotless kasytės' } },
  'cornrows':        { en: { slug: 'cornrows',         name: 'Cornrows & Stitch Braids' },    lt: { slug: 'cornrows-kasytes',  name: 'Cornrows ir stitch kasytės' } },
  'afro-barber':     { en: { slug: 'afro-barber',      name: 'Afro Barber & Fades' },         lt: { slug: 'barberis',          name: 'Barberis ir fade kirpimai' } },
  'wigs':            { en: { slug: 'wig-installation', name: 'Wig Installation' },            lt: { slug: 'peruku-uzdejimas',  name: 'Perukų uždėjimas' } },
  'natural-hair':    { en: { slug: 'natural-hair',     name: 'Natural Hair, Colour & Care' }, lt: { slug: 'garbanoti-plaukai', name: 'Afro ir garbanoti plaukai' } },
  'kids':            { en: { slug: 'kids-hair',        name: 'Kids’ Haircuts & Braids' },     lt: { slug: 'vaiku-kirpimai',    name: 'Vaikų kirpimai ir kasytės' } },
} as const

export type HairstyleKey = keyof typeof HAIRSTYLE_NAV

export const nav = (key: HairstyleKey, lang: NavLang) => HAIRSTYLE_NAV[key][lang]

export const hairstyleLinks = (lang: NavLang) =>
  (Object.keys(HAIRSTYLE_NAV) as HairstyleKey[]).map(key => ({
    key,
    href: `${HUB_PATHS[lang]}/${HAIRSTYLE_NAV[key][lang].slug}`,
    label: HAIRSTYLE_NAV[key][lang].name,
  }))
