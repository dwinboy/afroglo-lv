/**
 * Festive season window: 1 December – 6 January, in the visitor's LOCAL time
 * (Three Kings' Day, 6 January, is when Lithuanian homes take the tree down).
 *
 * Outside the window nothing seasonal renders, so the decorations switch
 * themselves on and off each year with no deploy.
 */

export type FestiveOccasion = 'advent' | 'christmas' | 'newYear'

export type FestiveSeason = {
  /**
   * advent    1–23 Dec   → "Merry Christmas"
   * christmas 24–26 Dec  → "Merry Christmas" (own key, so the card greets
   *                        returning visitors again on the day itself)
   * newYear   27 Dec–6 Jan → "Happy New Year"
   */
  occasion: FestiveOccasion
  /** The year the season began in, i.e. December's year, even in January. */
  seasonYear: number
}

export const FESTIVE_OCCASIONS: readonly FestiveOccasion[] = ['advent', 'christmas', 'newYear']

export function getFestiveSeason(now: Date = new Date()): FestiveSeason | null {
  const month = now.getMonth()
  const day = now.getDate()

  if (month === 11) {
    const seasonYear = now.getFullYear()
    if (day <= 23) return { occasion: 'advent', seasonYear }
    if (day <= 26) return { occasion: 'christmas', seasonYear }
    return { occasion: 'newYear', seasonYear }
  }
  if (month === 0 && day <= 6) {
    return { occasion: 'newYear', seasonYear: now.getFullYear() - 1 }
  }
  return null
}
