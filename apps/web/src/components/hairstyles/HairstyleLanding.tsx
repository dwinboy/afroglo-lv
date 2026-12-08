import Link from 'next/link'
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock, Globe } from 'lucide-react'
import WhatsAppBookingButton from '@/components/booking/WhatsAppBookingButton'
import JsonLd from '@/components/seo/JsonLd'
import {
  HUB, hairstyleByKey, hairstylePath, matchServices,
  type Hairstyle, type Lang,
} from '@/content/hairstyles'
import { SALON_ID, SITE } from '@/lib/site'
import type { PublicService } from '@/lib/server-api'
import { UI, formatDuration, formatPrice } from './ui'

/**
 * A server-rendered landing page for one hairstyle in one language. All the
 * copy is in the HTML on first byte, which is what lets it rank; prices and
 * durations come from the live services so they are never stale.
 */
export default function HairstyleLanding({
  style,
  lang,
  services: allServices,
}: {
  style: Hairstyle
  lang: Lang
  services: PublicService[]
}) {
  const copy = style[lang]
  const ui = UI[lang]
  const other: Lang = lang === 'en' ? 'lt' : 'en'
  const services = matchServices(style, allServices).filter(s => s.price > 0)
  const heroImage = services.find(s => s.imageUrl)?.imageUrl ?? style.fallbackImage
  const fromPrice = services[0]?.price
  const bookHref = services.length === 1 ? `/book?service=${services[0].id}` : '/book'
  const pageUrl = `${SITE.url}${hairstylePath(style, lang)}`
  const related = style.related.map(hairstyleByKey).filter((s): s is Hairstyle => Boolean(s))

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: copy.h1,
      serviceType: copy.name,
      description: copy.metaDescription,
      url: pageUrl,
      image: heroImage.startsWith('http') ? heroImage : `${SITE.url}${heroImage}`,
      areaServed: { '@type': 'City', name: 'Vilnius' },
      provider: { '@type': 'HairSalon', '@id': SALON_ID, name: SITE.name },
      ...(services.length
        ? {
            offers: services.map(s => ({
              '@type': 'Offer',
              name: s.name,
              url: `${SITE.url}/book?service=${s.id}`,
              priceCurrency: 'EUR',
              priceSpecification: { '@type': 'PriceSpecification', minPrice: s.price, priceCurrency: 'EUR' },
            })),
          }
        : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: copy.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ui.home, item: SITE.url },
        { '@type': 'ListItem', position: 2, name: ui.hairstyles, item: `${SITE.url}${HUB[lang].path}` },
        { '@type': 'ListItem', position: 3, name: copy.name, item: pageUrl },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-luxury-black">
      <JsonLd data={schema} />

      {/* ══════════ Hero ══════════ */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(212,175,55,0.10),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="animate-fade-up">
            <nav aria-label="Breadcrumb" className="mb-6 text-xs text-gray-400">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-gold-400">{ui.home}</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={HUB[lang].path} className="hover:text-gold-400">{ui.hairstyles}</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-gray-300" aria-current="page">{copy.name}</li>
              </ol>
            </nav>

            <span className="badge-gold mb-5 uppercase tracking-widest">{copy.kicker}</span>
            <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-white md:text-6xl">{copy.h1}</h1>
            <div className="gold-line mb-8" />
            {copy.intro.map(p => (
              <p key={p.slice(0, 24)} className="mb-4 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">{p}</p>
            ))}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={bookHref} className="btn-gold px-7 py-3.5 text-base">
                <CalendarDays size={18} />
                {ui.book}
              </Link>
              <WhatsAppBookingButton className="px-7 py-3.5 text-base" message={ui.whatsapp(copy.name)} />
            </div>

            <Link
              href={hairstylePath(style, other)}
              hrefLang={other}
              className="mt-6 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-gold-400"
            >
              <Globe size={14} />
              {ui.switchLang}
            </Link>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-luxury-border shadow-luxury">
              {/* Plain <img>: service photos can come from any host the admin uses. */}
              <img
                src={heroImage}
                alt={`${copy.name} — ${SITE.name}, Vilnius`}
                className="h-full w-full object-cover grade-warm"
                fetchPriority="high"
              />
            </div>
            {fromPrice !== undefined && (
              <div className="absolute -bottom-5 left-6 rounded-2xl border border-gold-500/30 bg-luxury-surface/95 px-5 py-3 shadow-luxury backdrop-blur-xl">
                <p className="text-[11px] uppercase tracking-widest text-gray-400">{ui.priceFrom}</p>
                <p className="font-serif text-2xl font-bold text-gold-400">{formatPrice(fromPrice, lang)}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════ Prices ══════════ */}
      {services.length > 0 && (
        <section className="bg-luxury-charcoal/50 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-2 font-serif text-3xl font-bold text-white">{ui.pricesTitle}</h2>
            <p className="mb-8 text-sm text-gray-400">{ui.pricesNote}</p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map(s => (
                <div key={s.id} className="card-luxury flex flex-col gap-4 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-white">{s.name.trim()}</h3>
                    <p className="whitespace-nowrap font-serif text-xl font-bold text-gold-400">
                      <span className="mr-1 text-xs font-normal text-gray-400">{ui.from}</span>
                      {formatPrice(s.price, lang)}
                    </p>
                  </div>
                  <p className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock size={14} className="text-gold-500" />
                    {formatDuration(s.duration, lang)}
                  </p>
                  <Link href={`/book?service=${s.id}`} className="btn-outline-gold mt-auto py-2.5 text-sm">
                    {ui.bookThis}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════ What's included + details ══════════ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <aside className="card-luxury h-fit p-7">
            <h2 className="mb-5 font-serif text-2xl font-bold text-white">{ui.included}</h2>
            <ul className="space-y-3">
              {copy.highlights.map(h => (
                <li key={h} className="flex gap-3 text-sm text-gray-300">
                  <Check size={16} className="mt-0.5 flex-shrink-0 text-gold-400" />
                  {h}
                </li>
              ))}
            </ul>
          </aside>
          <div className="space-y-10 lg:col-span-2">
            {copy.sections.map(section => (
              <div key={section.heading}>
                <h2 className="mb-4 font-serif text-2xl font-bold text-white md:text-3xl">{section.heading}</h2>
                {section.body.map(p => (
                  <p key={p.slice(0, 24)} className="mb-4 leading-relaxed text-gray-300">{p}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="bg-luxury-charcoal/50 py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-white">{ui.faqTitle}</h2>
          <div className="space-y-3">
            {copy.faqs.map(f => (
              <details key={f.q} className="group card-luxury p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                  {f.q}
                  <ChevronDown size={18} className="flex-shrink-0 text-gold-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ Related ══════════ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-3xl font-bold text-white">{ui.related}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {related.map(r => (
              <Link
                key={r.key}
                href={hairstylePath(r, lang)}
                className="card-luxury card-lift group flex flex-col gap-2 p-6"
              >
                <h3 className="font-serif text-xl font-bold text-white group-hover:text-gold-400">{r[lang].name}</h3>
                <p className="text-sm text-gray-400">{r[lang].card}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-gold-400">
                  {ui.view} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
