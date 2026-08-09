'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Clock, ChevronRight, Scissors } from 'lucide-react'
import { ServiceGlyph, AudienceIcon } from '@/components/icons/ServiceIcons'
import { cn } from '@/lib/utils'
import { serviceImage } from '@/lib/serviceImage'
import {
  AUDIENCES, audienceLabel, audienceTagline, audienceSlug, audienceFromSlug,
  matchesAudience, resolveAudience, type Audience,
} from '@/lib/audience'
import { api } from '@/contexts/AuthContext'
import { useI18n } from '@/contexts/I18nContext'

interface Service {
  id: string; name: string; category: string; price: number
  duration: number; icon: string | null; description: string | null; imageUrl: string | null
  isPopular: boolean; audience?: string | null
}

/** 'EVERY' is the unfiltered view — it groups the list by segment. */
type Segment = Audience | 'EVERY'

const COPY = {
  en: {
    all: 'All',
    heroTitle: ['Our', 'Services'],
    heroText: 'Premium hair & beauty services delivered by verified experts. All services include a complimentary consultation.',
    popular: 'Popular',
    book: 'Book',
    min: 'min',
    empty: 'No services available yet.',
    fallback: (name: string) => `Book a ${name} with one of our professionals.`,
    ctaTitle: "Can't Find What You Need?",
    ctaText: "Contact us and we'll connect you with the perfect professional for your specific needs.",
    consultation: 'Book a Consultation',
    browse: 'Browse Professionals',
    emptyCta: 'Explore professionals',
    segmentTitle: "Browse by who it's for",
    segmentLead: 'Every service is grouped for women, men and children — pick a segment to see only what applies to you.',
    showAll: 'All services',
    count: (n: number) => `${n} ${n === 1 ? 'service' : 'services'}`,
    segmentEmpty: 'Nothing in this segment yet — browse everything instead.',
    unisexNote: 'Unisex services appear in every segment.',
  },
  lt: {
    all: 'Visos',
    heroTitle: ['Mūsų', 'paslaugos'],
    heroText: 'Aukštos kokybės plaukų ir grožio paslaugos, kurias teikia patikrinti specialistai. Kiekviena paslauga apima trumpą konsultaciją.',
    popular: 'Populiaru',
    book: 'Rezervuoti',
    min: 'min.',
    empty: 'Paslaugų kol kas nėra.',
    fallback: (name: string) => `Rezervuokite paslaugą „${name}“ pas vieną iš mūsų specialistų.`,
    ctaTitle: 'Neradote tinkamos paslaugos?',
    ctaText: 'Susisiekite su mumis ir padėsime rasti tinkamiausią specialistą jūsų poreikiams.',
    consultation: 'Rezervuoti konsultaciją',
    browse: 'Peržiūrėti specialistus',
    emptyCta: 'Peržiūrėti specialistus',
    segmentTitle: 'Kam skirta paslauga',
    segmentLead: 'Visos paslaugos suskirstytos moterims, vyrams ir vaikams — pasirinkite, kas aktualu jums.',
    showAll: 'Visos paslaugos',
    count: (n: number) => `${n} ${n === 1 ? 'paslauga' : 'paslaugos'}`,
    segmentEmpty: 'Šioje grupėje paslaugų dar nėra — peržiūrėkite visas.',
    unisexNote: 'Universalios paslaugos rodomos visose grupėse.',
  },
} as const

function ServiceCardSkeleton() {
  return (
    <div className="card-luxury overflow-hidden">
      <div className="skeleton-luxury h-44 rounded-none" />
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between">
          <div className="skeleton-luxury h-10 w-10 rounded-xl" />
          <div className="skeleton-luxury h-6 w-16" />
        </div>
        <div className="skeleton-luxury h-5 w-2/3" />
        <div className="space-y-2">
          <div className="skeleton-luxury h-3 w-full" />
          <div className="skeleton-luxury h-3 w-4/5" />
        </div>
        <div className="flex items-center justify-between border-t border-luxury-border pt-4">
          <div className="skeleton-luxury h-4 w-20" />
          <div className="skeleton-luxury h-8 w-20" />
        </div>
      </div>
    </div>
  )
}

export default function ServicesPage() {
  const { locale } = useI18n()
  const copy = COPY[locale]
  const [services,       setServices]       = useState<Service[]>([])
  const [loading,        setLoading]        = useState(true)
  const [segment,        setSegment]        = useState<Segment>('EVERY')
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    api.get('/services').then(({ data }) => {
      setServices(Array.isArray(data) ? data : [])
    }).catch(() => setServices([])).finally(() => setLoading(false))
  }, [])

  // Deep links from the homepage / nav land straight on a segment: ?for=women
  useEffect(() => {
    const fromUrl = audienceFromSlug(new URLSearchParams(window.location.search).get('for'))
    if (fromUrl) setSegment(fromUrl)
  }, [])

  const chooseSegment = (next: Segment) => {
    setSegment(next)
    setActiveCategory('All')
    // Keep the URL shareable without re-rendering the route.
    const url = next === 'EVERY' ? '/services' : `/services?for=${audienceSlug(next)}`
    window.history.replaceState(null, '', url)
  }

  /** How many services each segment offers (unisex ones count everywhere). */
  const counts = useMemo(() => {
    const tally = { EVERY: services.length } as Record<Segment, number>
    AUDIENCES.forEach(a => { tally[a] = services.filter(s => matchesAudience(s, a)).length })
    return tally
  }, [services])

  const inSegment = useMemo(
    () => services.filter(s => matchesAudience(s, segment)),
    [services, segment],
  )

  // Category tabs follow the chosen segment, so they never offer a dead filter.
  const categories = ['All', ...Array.from(new Set(inSegment.map(s => s.category))).sort()]

  const filtered = activeCategory === 'All'
    ? inSegment
    : inSegment.filter(s => s.category === activeCategory)

  // Default view keeps the classification visible: one titled block per segment.
  const grouped = segment === 'EVERY' && activeCategory === 'All'
  const groups = useMemo(
    () => AUDIENCES
      .map(a => ({ audience: a, items: services.filter(s => resolveAudience(s) === a) }))
      .filter(g => g.items.length > 0),
    [services],
  )

  return (
    <div className="min-h-screen bg-luxury-black pt-20">

      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex justify-center mb-4"><div className="gold-line" /></div>
            <h1 className="section-title mb-6">{copy.heroTitle[0]} <span className="gold-shimmer">{copy.heroTitle[1]}</span></h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {copy.heroText}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Audience segments — women / men / children / unisex */}
      {!loading && services.length > 0 && (
        <section className="pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
              <div>
                <div className="gold-line mb-3" />
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">{copy.segmentTitle}</h2>
                <p className="text-sm text-gray-400 mt-2 max-w-xl">{copy.segmentLead}</p>
              </div>
              <button
                onClick={() => chooseSegment('EVERY')}
                className={cn('text-sm px-5 py-2.5 rounded-xl border transition-all duration-200',
                  segment === 'EVERY'
                    ? 'border-gold-500/50 text-gold-400 bg-gold-500/10'
                    : 'border-luxury-border text-gray-400 hover:text-gold-400 hover:border-gold-500/30')}
              >
                {copy.showAll} · {counts.EVERY}
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {AUDIENCES.map((audience, i) => {
                const active = segment === audience
                return (
                  <motion.button
                    key={audience}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => chooseSegment(active ? 'EVERY' : audience)}
                    aria-pressed={active}
                    className={cn(
                      'group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300',
                      active
                        ? 'border-gold-500/60 bg-gradient-to-br from-gold-500/20 via-gold-500/5 to-transparent shadow-gold'
                        : 'border-luxury-border bg-luxury-charcoal/60 hover:border-gold-500/35 hover:-translate-y-1',
                    )}
                  >
                    <span className={cn(
                      'inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-colors',
                      active
                        ? 'border-gold-500/60 bg-gold-500/20 text-gold-300'
                        : 'border-gold-500/20 bg-gold-500/10 text-gold-400 group-hover:border-gold-500/40',
                    )}>
                      <AudienceIcon audience={audience} size={26} />
                    </span>

                    <h3 className={cn('font-serif text-lg font-bold mt-4 transition-colors',
                      active ? 'text-gold-300' : 'text-white group-hover:text-gold-400')}>
                      {audienceLabel(audience, locale)}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed line-clamp-2">
                      {audienceTagline(audience, locale)}
                    </p>
                    <p className={cn('text-xs font-semibold mt-3 tracking-wide',
                      active ? 'text-gold-400' : 'text-gray-500')}>
                      {copy.count(counts[audience] ?? 0)}
                    </p>
                  </motion.button>
                )
              })}
            </div>

            <p className="text-xs text-gray-500 mt-4">{copy.unisexNote}</p>
          </div>
        </section>
      )}

      {/* Category filter — scoped to the selected segment */}
      {!loading && (categories.length > 1 || segment !== 'EVERY') && (
        <section className="py-8 mt-8 bg-luxury-charcoal/30 sticky top-16 z-40 border-y border-luxury-border backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3 justify-center">
              {segment !== 'EVERY' && (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 text-sm font-semibold">
                  <AudienceIcon audience={segment} size={16} />
                  {audienceLabel(segment, locale)}
                </span>
              )}
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={cn('px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    activeCategory === cat
                      ? 'bg-gradient-gold text-luxury-black shadow-gold'
                      : 'border border-luxury-border text-gray-400 hover:border-gold-500/30 hover:text-gold-400')}>
                  {cat === 'All' ? copy.all : cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" aria-label="Loading services">
              {Array.from({ length: 8 }).map((_, i) => <ServiceCardSkeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="card-luxury mx-auto max-w-xl p-10 text-center">
              <Scissors size={34} className="mx-auto mb-4 text-gold-400" />
              <h2 className="font-serif text-2xl font-bold text-white mb-2">
                {services.length === 0 ? copy.empty : copy.segmentEmpty}
              </h2>
              <p className="text-sm text-gray-400 mb-6">{copy.ctaText}</p>
              {services.length === 0 ? (
                <Link href="/professionals" className="btn-outline-gold">
                  {copy.emptyCta} <ChevronRight size={16} />
                </Link>
              ) : (
                <button onClick={() => chooseSegment('EVERY')} className="btn-outline-gold">
                  {copy.showAll} <ChevronRight size={16} />
                </button>
              )}
            </div>
          ) : grouped ? (
            <div className="space-y-20">
              {groups.map(group => (
                <div key={group.audience}>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-luxury-border">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-400">
                        <AudienceIcon audience={group.audience} size={26} />
                      </span>
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-white">
                          {audienceLabel(group.audience, locale)}
                        </h2>
                        <p className="text-xs text-gray-400 mt-0.5">{audienceTagline(group.audience, locale)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => chooseSegment(group.audience)}
                      className="text-xs text-gray-400 hover:text-gold-400 inline-flex items-center gap-1 transition-colors"
                    >
                      {copy.count(group.items.length)} <ChevronRight size={13} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {group.items.map((service, i) => (
                      <ServiceCard key={service.id} service={service} index={i} copy={copy} locale={locale} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((service, i) => (
                <ServiceCard key={service.id} service={service} index={i} copy={copy} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-luxury-charcoal/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title mb-6">{copy.ctaTitle}</h2>
          <p className="text-gray-400 mb-8">
            {copy.ctaText}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="btn-gold text-base px-8 py-4">{copy.consultation}</Link>
            <Link href="/professionals" className="btn-outline-gold text-base px-8 py-4">{copy.browse}</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function ServiceCard({
  service, index, copy, locale,
}: {
  service: Service
  index: number
  copy: typeof COPY['en'] | typeof COPY['lt']
  locale: 'en' | 'lt'
}) {
  const imgSrc = serviceImage(service)
  const audience = resolveAudience(service)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index, 8) * 0.04 }}
      className="card-luxury card-lift overflow-hidden flex flex-col">
      <Link href={`/services/${service.id}`} className="group flex flex-1 flex-col">
        {imgSrc ? (
          <div className="on-dark-media relative h-44 border-b border-luxury-border overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSrc}
              alt={service.name}
              className="w-full h-full object-cover grade-warm transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            {/* Segment badge — the classification stays visible on every card */}
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-gold-500/40
                             bg-black/55 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-gold-300">
              <AudienceIcon audience={audience} size={13} />
              {audienceLabel(audience, locale)}
            </span>
          </div>
        ) : null}
        <div className="p-6 flex flex-1 flex-col">
          <div className="flex items-start justify-between mb-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/20 bg-gold-500/10 text-gold-400">
              <ServiceGlyph icon={service.icon} size={24} />
            </span>
            <div className="flex flex-col items-end gap-1">
              {service.isPopular && <span className="badge-gold text-xs">{copy.popular}</span>}
              <span className="text-lg font-bold text-gradient-gold">€{service.price}</span>
            </div>
          </div>
          <h3 className="font-semibold text-white mb-2 group-hover:text-gold-400 transition-colors">{service.name}</h3>
          <p className="text-sm text-gray-400 leading-relaxed flex-1">
            {service.description ?? copy.fallback(service.name)}
          </p>
        </div>
      </Link>
      <div className="flex items-center gap-4 px-6 py-4 border-t border-luxury-border">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Clock size={13} className="text-gold-400" />
          {service.duration} {copy.min}
        </div>
        <Link href={`/book?service=${service.id}`}
          className="ml-auto btn-gold text-xs py-1.5 px-4">
          {copy.book} <ChevronRight size={12} />
        </Link>
      </div>
    </motion.div>
  )
}
