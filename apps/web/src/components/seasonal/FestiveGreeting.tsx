'use client'

import { useCallback, useEffect, useId, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, X } from 'lucide-react'
import { useI18n } from '@/contexts/I18nContext'
import type { FestiveSeason } from '@/lib/season'

/**
 * A once-per-occasion holiday card: rises in a moment after the page settles,
 * remembers its dismissal per occasion (so it greets returning visitors again
 * on Christmas Eve, then again for New Year), and never takes focus or blocks
 * the page. Always dark — a black-and-gold card reads as premium on both themes.
 */

type Copy = {
  kicker: string
  title: string
  subtitle: string
  body: string
  signature: string
  cta: string
  close: string
  label: string
}

const COPY: Record<'en' | 'lt', { christmas: Copy; newYear: (year: number) => Copy }> = {
  en: {
    christmas: {
      kicker:    "Season's Greetings",
      title:     'Merry Christmas',
      subtitle:  '& a radiant New Year',
      body:      'Thank you for trusting us with your hair this year. We wish you warmth, joy and a season that truly glows.',
      signature: 'With love, the AfroGlow Studio team',
      cta:       'Book your festive look',
      close:     'Close greeting',
      label:     'Christmas greeting from AfroGlow Studio',
    },
    newYear: year => ({
      kicker:    "Season's Greetings",
      title:     'Happy New Year',
      subtitle:  `Here's to a radiant ${year}`,
      body:      'Thank you for a beautiful year in our chairs. We can’t wait to see you glow again in the year ahead.',
      signature: 'With love, the AfroGlow Studio team',
      cta:       'Book your first look of the year',
      close:     'Close greeting',
      label:     'New Year greeting from AfroGlow Studio',
    }),
  },
  lt: {
    christmas: {
      kicker:    'Šventiniai sveikinimai',
      title:     'Linksmų šventų Kalėdų',
      subtitle:  'ir spindinčių Naujųjų metų',
      body:      'Dėkojame, kad šiais metais patikėjote mums savo plaukus. Linkime šilumos, džiaugsmo ir tikrai spindinčių švenčių.',
      signature: 'Su meile, AfroGlow Studio komanda',
      cta:       'Rezervuoti šventinį įvaizdį',
      close:     'Uždaryti sveikinimą',
      label:     'AfroGlow Studio kalėdinis sveikinimas',
    },
    newYear: year => ({
      kicker:    'Šventiniai sveikinimai',
      title:     'Laimingų Naujųjų metų',
      subtitle:  `Tegul ${year}-ieji spindi`,
      body:      'Dėkojame už nuostabius metus kartu. Nekantraujame vėl pamatyti jūsų spindesį ateinančiais metais.',
      signature: 'Su meile, AfroGlow Studio komanda',
      cta:       'Rezervuoti pirmąjį metų vizitą',
      close:     'Uždaryti sveikinimą',
      label:     'AfroGlow Studio naujametinis sveikinimas',
    }),
  },
}

const SHOW_AFTER_MS = 1800

export default function FestiveGreeting({
  season,
  forced = false,
}: {
  season: FestiveSeason
  /** Preview mode (?festive=…): show even if already dismissed, and don't record it. */
  forced?: boolean
}) {
  const { locale } = useI18n()
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)

  const storageKey = `afroglow_festive_${season.seasonYear}_${season.occasion}`
  const pack = COPY[locale]
  const copy = season.occasion === 'newYear' ? pack.newYear(season.seasonYear + 1) : pack.christmas

  useEffect(() => {
    if (!forced) {
      try {
        if (localStorage.getItem(storageKey)) return
      } catch {
        /* storage blocked: still greet, just can't remember it */
      }
    }
    const id = window.setTimeout(() => setOpen(true), SHOW_AFTER_MS)
    return () => window.clearTimeout(id)
  }, [storageKey, forced])

  const dismiss = useCallback(() => {
    setOpen(false)
    if (forced) return
    try {
      localStorage.setItem(storageKey, String(Date.now()))
    } catch {
      /* ignore */
    }
  }, [storageKey, forced])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, dismiss])

  return (
    <AnimatePresence>
      {open && (
        // Phones: above the sticky booking bar. Tablets: bottom centre. Desktop:
        // bottom-right, clear of the hero's primary "Book" button on the left.
        <div className="fixed inset-x-3 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))_+_5rem)] z-[48]
                        md:bottom-8 lg:inset-x-auto lg:bottom-6 lg:right-6">
          <motion.aside
            role="complementary"
            aria-label={copy.label}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.96, filter: 'blur(8px)' }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98, filter: 'blur(4px)' }}
            transition={{ duration: reduceMotion ? 0.3 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="on-dark-media festive-card relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl
                       px-5 pb-5 pt-[3.75rem] text-center md:px-6 md:pb-6 md:pt-[4.75rem] lg:w-[336px]"
          >
            {/* Inner hairline: the double-rule border of an engraved card */}
            <div className="pointer-events-none absolute inset-[6px] rounded-[0.9rem] border border-gold-500/15" />
            {/* Warm halo behind the bauble */}
            <div className="pointer-events-none absolute -top-16 left-1/2 h-48 w-72 -translate-x-1/2
                            bg-[radial-gradient(closest-side,rgba(212,175,55,0.22),transparent)]" />
            {/* One light sweep across the card once it has landed */}
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                           bg-gradient-to-r from-transparent via-gold-200/15 to-transparent"
                initial={{ x: '0%' }}
                animate={{ x: '420%' }}
                transition={{ duration: 1.6, delay: 1, ease: 'easeInOut' }}
              />
            )}

            <Bauble />

            <button
              type="button"
              onClick={dismiss}
              aria-label={copy.close}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full
                         text-gray-400 transition-colors hover:bg-white/5 hover:text-gold-300
                         focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/60"
            >
              <X size={15} />
            </button>

            <p className="relative text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-400">
              {copy.kicker}
            </p>
            <h2 className="festive-foil relative mt-2 text-balance font-serif text-[1.7rem] font-semibold italic leading-[1.15] md:text-[2.1rem]">
              {copy.title}
            </h2>
            <p className="relative mt-1 font-serif text-base text-gold-200/90 md:text-lg">{copy.subtitle}</p>

            <div className="relative my-3 flex md:my-4 items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-500/60" />
              <span className="text-[9px] text-gold-400">✦</span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-500/60" />
            </div>

            <p className="relative text-[13px] leading-relaxed text-gray-300 md:text-sm">{copy.body}</p>
            <p className="relative mt-3 font-serif text-sm italic text-gold-300/90">— {copy.signature}</p>

            <Link href="/book" onClick={dismiss} className="btn-gold relative mt-4 w-full py-2.5 md:mt-5">
              <CalendarDays size={16} />
              {copy.cta}
            </Link>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

/** A gold bauble hanging from the card's top edge, swaying, with twinkling glints. */
function Bauble() {
  const id = useId().replace(/:/g, '')
  const sphere = `bauble-sphere-${id}`
  const cap = `bauble-cap-${id}`
  const shine = `bauble-shine-${id}`

  return (
    <div className="pointer-events-none absolute left-1/2 top-0 h-[3.75rem] w-24 -translate-x-1/2 md:h-[4.75rem]" aria-hidden="true">
      <svg viewBox="0 0 96 76" className="festive-sway h-full w-full overflow-visible">
        <defs>
          <radialGradient id={sphere} cx="38%" cy="34%" r="70%">
            <stop offset="0%" stopColor="#FFF6D8" />
            <stop offset="22%" stopColor="#E3CC82" />
            <stop offset="52%" stopColor="#D4AF37" />
            <stop offset="82%" stopColor="#927820" />
            <stop offset="100%" stopColor="#4E4012" />
          </radialGradient>
          <linearGradient id={cap} x1="0" x2="1">
            <stop offset="0%" stopColor="#705C19" />
            <stop offset="45%" stopColor="#ECDEB1" />
            <stop offset="100%" stopColor="#927820" />
          </linearGradient>
          <radialGradient id={shine} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Thread from the card's top edge */}
        <line x1="48" y1="0" x2="48" y2="22" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="0.9" />
        <circle cx="48" cy="24" r="2.6" fill="none" stroke="#E3CC82" strokeWidth="1" />
        {/* Cap */}
        <rect x="43" y="25.5" width="10" height="6" rx="1.4" fill={`url(#${cap})`} />
        {/* Sphere */}
        <circle cx="48" cy="50" r="19" fill={`url(#${sphere})`} />
        {/* Engraved band */}
        <ellipse cx="48" cy="50" rx="19" ry="4.4" fill="none" stroke="#4E4012" strokeOpacity="0.55" strokeWidth="0.9" />
        <ellipse cx="48" cy="50" rx="19" ry="4.4" fill="none" stroke="#FFF6D8" strokeOpacity="0.35" strokeWidth="0.5"
                 strokeDasharray="1 2.6" />
        {/* Highlight */}
        <ellipse cx="41.5" cy="42.5" rx="5.5" ry="3.6" fill={`url(#${shine})`} transform="rotate(-28 41.5 42.5)" />

        {/* Glints */}
        <Glint x={73} y={34} size={5} delay="0s" />
        <Glint x={22} y={52} size={3.6} delay="1.1s" />
        <Glint x={68} y={66} size={3} delay="2.2s" />
      </svg>
    </div>
  )
}

function Glint({ x, y, size, delay }: { x: number; y: number; size: number; delay: string }) {
  const s = size
  const k = s * 0.22
  return (
    <path
      className="festive-twinkle"
      style={{ animationDelay: delay }}
      d={`M${x} ${y - s} L${x + k} ${y - k} L${x + s} ${y} L${x + k} ${y + k} L${x} ${y + s} L${x - k} ${y + k} L${x - s} ${y} L${x - k} ${y - k} Z`}
      fill="#FFF3C4"
    />
  )
}
