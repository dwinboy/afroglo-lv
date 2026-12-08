import Link from 'next/link'
import { ArrowRight, CalendarDays, Globe } from 'lucide-react'
import JsonLd from '@/components/seo/JsonLd'
import { HAIRSTYLES, HUB, hairstylePath, matchServices, type Lang } from '@/content/hairstyles'
import { SITE } from '@/lib/site'
import type { PublicService } from '@/lib/server-api'
import { UI, formatPrice } from './ui'

/** Index of every style page — the hub that targets "Afro hair salon Vilnius". */
export default function HairstyleHub({ lang, services }: { lang: Lang; services: PublicService[] }) {
  const hub = HUB[lang]
  const ui = UI[lang]
  const other: Lang = lang === 'en' ? 'lt' : 'en'

  const cards = HAIRSTYLES.map(style => {
    const matched = matchServices(style, services).filter(s => s.price > 0)
    return {
      style,
      from: matched[0]?.price,
      image: matched.find(s => s.imageUrl)?.imageUrl ?? style.fallbackImage,
    }
  })

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: hub.h1,
    itemListElement: HAIRSTYLES.map((style, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: style[lang].name,
      url: `${SITE.url}${hairstylePath(style, lang)}`,
    })),
  }

  return (
    <div className="min-h-screen bg-luxury-black">
      <JsonLd data={schema} />

      <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,175,55,0.10),transparent_70%)]" />
        <div className="relative mx-auto max-w-3xl animate-fade-up px-4 text-center sm:px-6">
          <span className="badge-gold mb-5 uppercase tracking-widest">{hub.kicker}</span>
          <h1 className="mb-6 font-serif text-4xl font-bold text-white md:text-6xl">{hub.h1}</h1>
          <div className="mb-8 flex justify-center"><div className="gold-line" /></div>
          <p className="text-lg leading-relaxed text-gray-300">{hub.intro}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/book" className="btn-gold px-7 py-3.5">
              <CalendarDays size={18} />
              {ui.book}
            </Link>
            <Link
              href={HUB[other].path}
              hrefLang={other}
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gold-400"
            >
              <Globe size={14} />
              {ui.switchLang}
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {cards.map(({ style, from, image }) => (
            <Link
              key={style.key}
              href={hairstylePath(style, lang)}
              className="card-luxury card-lift group flex flex-col overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image}
                  alt={`${style[lang].name} — ${SITE.name}, Vilnius`}
                  loading="lazy"
                  className="h-full w-full object-cover grade-warm transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h2 className="font-serif text-xl font-bold text-white group-hover:text-gold-400">{style[lang].name}</h2>
                <p className="text-sm text-gray-400">{style[lang].card}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  {from !== undefined ? (
                    <span className="text-sm text-gray-400">
                      {ui.from} <span className="font-semibold text-gold-400">{formatPrice(from, lang)}</span>
                    </span>
                  ) : <span />}
                  <ArrowRight size={16} className="text-gold-400 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
