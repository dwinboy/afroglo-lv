'use client'

import { useEffect, useState } from 'react'
import { FESTIVE_OCCASIONS, getFestiveSeason, type FestiveOccasion, type FestiveSeason as Season } from '@/lib/season'
import FestiveSnow from './FestiveSnow'
import FestiveGreeting from './FestiveGreeting'

/**
 * Mounts the seasonal decorations on public pages between 1 Dec and 6 Jan.
 *
 * Decided on the client (local date, no SSR mismatch). To preview any time,
 * add ?festive=advent | christmas | newYear to a URL: it forces that occasion
 * and shows the card even if it was already dismissed, without recording it.
 */
export default function FestiveSeason() {
  const [state, setState] = useState<{ season: Season; forced: boolean } | null>(null)

  useEffect(() => {
    const now = new Date()
    const preview = new URLSearchParams(window.location.search).get('festive') as FestiveOccasion | null
    if (preview && FESTIVE_OCCASIONS.includes(preview)) {
      const seasonYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear()
      setState({ season: { occasion: preview, seasonYear }, forced: true })
      return
    }
    const season = getFestiveSeason(now)
    if (season) setState({ season, forced: false })
  }, [])

  if (!state) return null
  return (
    <>
      <FestiveSnow />
      <FestiveGreeting season={state.season} forced={state.forced} />
    </>
  )
}
