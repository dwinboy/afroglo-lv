'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarDays, ChevronLeft, ChevronRight, Images, Star, X } from 'lucide-react'
import { api } from '@/contexts/AuthContext'
import { useI18n } from '@/contexts/I18nContext'
import { cn } from '@/lib/utils'

interface GalleryPhoto {
  id: string
  title: string
  caption?: string | null
  imageUrl: string
  category?: string | null
  tags?: string[]
  isFeatured?: boolean
  createdAt?: string
}

/** Shown only until the admin has uploaded the first photo. */
const CURATED: GalleryPhoto[] = [
  { id: 'c1', title: 'Chair Service',      imageUrl: '/images/haircuts/black-hair-barber-1.jpg',    caption: 'Professional barber care in a clean studio setting', isFeatured: true },
  { id: 'c2', title: 'Skin Fade & Beard',  imageUrl: '/images/haircuts/beard-fade.jpg',             caption: 'Smooth blend, shaped beard, polished profile' },
  { id: 'c3', title: 'Cut Design',         imageUrl: '/images/haircuts/design-beard.jpg',           caption: 'Precise line work and beard sculpting' },
  { id: 'c4', title: 'Crisp Line-up',      imageUrl: '/images/haircuts/crisp-lineup.jpeg',          caption: 'Sharp edges for a fresh everyday look' },
  { id: 'c5', title: 'High Top Fade',      imageUrl: '/images/haircuts/high-top-fade-chair.avif',   caption: 'Volume up top, clean taper at the sides' },
  { id: 'c6', title: 'The Studio',         imageUrl: '/images/studio/interior.jpg',                 caption: 'Our space in the heart of Vilnius' },
]

const COPY = {
  en: {
    badge: 'Our work',
    title: ['Afroglow', 'Gallery'],
    lead: 'Every photo here comes straight from our studio — braids, locs, fades and finished looks on real clients.',
    all: 'All photos',
    empty: 'No photos have been published yet.',
    emptyLead: 'The gallery fills up as our team uploads fresh work from the studio.',
    count: (n: number) => `${n} ${n === 1 ? 'photo' : 'photos'}`,
    featured: 'Featured',
    close: 'Close',
    prev: 'Previous photo',
    next: 'Next photo',
    ctaTitle: 'Like what you see?',
    ctaText: 'Book a chair with one of our verified professionals and leave with a look worth photographing.',
    book: 'Book an Appointment',
    services: 'View Services',
  },
  lt: {
    badge: 'Mūsų darbai',
    title: ['Afroglow', 'galerija'],
    lead: 'Visos nuotraukos — tiesiai iš mūsų salono: pynimai, dredai, kirpimai ir baigti įvaizdžiai ant tikrų klientų.',
    all: 'Visos nuotraukos',
    empty: 'Nuotraukų kol kas nepaskelbta.',
    emptyLead: 'Galerija pildosi, kai komanda įkelia naujus darbus iš salono.',
    count: (n: number) => `${n} ${n === 1 ? 'nuotrauka' : 'nuotraukos'}`,
    featured: 'Išskirtinė',
    close: 'Uždaryti',
    prev: 'Ankstesnė nuotrauka',
    next: 'Kita nuotrauka',
    ctaTitle: 'Patiko tai, ką matote?',
    ctaText: 'Rezervuokite vizitą pas patikrintą specialistą ir išeikite su įvaizdžiu, vertu nuotraukos.',
    book: 'Rezervuoti vizitą',
    services: 'Peržiūrėti paslaugas',
  },
} as const

export default function GalleryPage() {
  const { locale } = useI18n()
  const copy = COPY[locale]

  const [photos,   setPhotos]   = useState<GalleryPhoto[]>([])
  const [loading,  setLoading]  = useState(true)
  const [usingFallback, setUsingFallback] = useState(false)
  const [category, setCategory] = useState('All')
  const [lightbox, setLightbox] = useState<number | null>(null)

  useEffect(() => {
    let mounted = true
    api.get<GalleryPhoto[]>('/gallery?limit=500')
      .then(({ data }) => {
        if (!mounted) return
        const list = Array.isArray(data) ? data : []
        setPhotos(list.length ? list : CURATED)
        setUsingFallback(list.length === 0)
      })
      .catch(() => {
        if (!mounted) return
        setPhotos(CURATED)
        setUsingFallback(true)
      })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(photos.map(p => p.category?.trim()).filter(Boolean) as string[])).sort()],
    [photos],
  )

  const visible = useMemo(
    () => category === 'All' ? photos : photos.filter(p => p.category?.trim() === category),
    [photos, category],
  )

  const step = useCallback((delta: number) => {
    setLightbox(current => {
      if (current === null || visible.length === 0) return current
      return (current + delta + visible.length) % visible.length
    })
  }, [visible.length])

  // Keyboard control for the lightbox, and no background scroll while it's open.
  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     setLightbox(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft')  step(-1)
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [lightbox, step])

  // Filtering can shrink the list under an open lightbox index.
  useEffect(() => {
    setLightbox(current => (current !== null && current >= visible.length ? null : current))
  }, [visible.length])

  const active = lightbox === null ? null : visible[lightbox] ?? null

  return (
    <div className="min-h-screen bg-luxury-black pt-20">

      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-gold-500/40 mb-6">
              <Images size={14} className="text-gold-400" />
              <span className="text-xs font-semibold tracking-widest text-gold-400 uppercase">{copy.badge}</span>
            </div>
            <h1 className="section-title mb-6">{copy.title[0]} <span className="gold-shimmer">{copy.title[1]}</span></h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">{copy.lead}</p>
            {!loading && !usingFallback && (
              <p className="text-sm text-gold-400 mt-5 font-semibold tracking-wide">{copy.count(photos.length)}</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      {!loading && categories.length > 1 && (
        <section className="py-6 bg-luxury-charcoal/30 sticky top-16 z-40 border-y border-luxury-border backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3 justify-center">
              {categories.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)}
                  className={cn('px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    category === cat
                      ? 'bg-gradient-gold text-luxury-black shadow-gold'
                      : 'border border-luxury-border text-gray-400 hover:border-gold-500/30 hover:text-gold-400')}>
                  {cat === 'All' ? copy.all : cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Masonry grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="mb-5 break-inside-avoid">
                  <div className="skeleton-luxury rounded-xl" style={{ height: 220 + (i % 3) * 70 }} />
                </div>
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="card-luxury mx-auto max-w-xl p-12 text-center">
              <Images size={34} className="mx-auto mb-4 text-gold-400" />
              <h2 className="font-serif text-2xl font-bold text-white mb-2">{copy.empty}</h2>
              <p className="text-sm text-gray-400">{copy.emptyLead}</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
              {visible.map((photo, i) => (
                <motion.button
                  key={photo.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.05 }}
                  onClick={() => setLightbox(i)}
                  className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-xl
                             border border-luxury-border bg-luxury-charcoal text-left
                             hover:border-gold-500/40 transition-colors"
                >
                  <div className="on-dark-media relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full object-cover grade-warm transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90" />

                    {photo.isFeatured && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-gold-500/40
                                       bg-black/55 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-gold-300">
                        <Star size={11} className="fill-gold-400 text-gold-400" /> {copy.featured}
                      </span>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="text-white font-semibold text-sm">{photo.title}</h3>
                      {photo.caption && (
                        <p className="text-xs text-gray-300 mt-1 line-clamp-2">{photo.caption}</p>
                      )}
                      {photo.category && (
                        <span className="mt-2 inline-block text-[10px] uppercase tracking-widest text-gold-400">
                          {photo.category}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-luxury-charcoal/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-3"><div className="gold-line" /></div>
          <h2 className="section-title mb-5">{copy.ctaTitle}</h2>
          <p className="text-gray-400 mb-8">{copy.ctaText}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="btn-gold text-base px-8 py-4">
              <CalendarDays size={18} /> {copy.book}
            </Link>
            <Link href="/services" className="btn-outline-gold text-base px-8 py-4">{copy.services}</Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label={copy.close}
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full
                         border border-luxury-border bg-black/60 text-gray-300 hover:text-gold-400 hover:border-gold-500/40 transition-colors"
            >
              <X size={20} />
            </button>

            {visible.length > 1 && (
              <>
                <button
                  onClick={e => { e.stopPropagation(); step(-1) }}
                  aria-label={copy.prev}
                  className="absolute left-3 sm:left-6 z-10 flex h-12 w-12 items-center justify-center rounded-full
                             border border-luxury-border bg-black/60 text-gray-300 hover:text-gold-400 hover:border-gold-500/40 transition-colors"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={e => { e.stopPropagation(); step(1) }}
                  aria-label={copy.next}
                  className="absolute right-3 sm:right-6 z-10 flex h-12 w-12 items-center justify-center rounded-full
                             border border-luxury-border bg-black/60 text-gray-300 hover:text-gold-400 hover:border-gold-500/40 transition-colors"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <motion.figure
              key={active.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={e => e.stopPropagation()}
              className="max-w-5xl w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.imageUrl}
                alt={active.title}
                className="w-full max-h-[74vh] object-contain rounded-xl border border-luxury-border bg-luxury-charcoal"
              />
              <figcaption className="mt-4 text-center">
                <h3 className="font-serif text-xl font-bold text-white">{active.title}</h3>
                {active.caption && <p className="text-sm text-gray-400 mt-1">{active.caption}</p>}
                <p className="text-xs text-gray-600 mt-3">
                  {(lightbox ?? 0) + 1} / {visible.length}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
