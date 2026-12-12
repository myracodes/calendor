import { dayNumber } from "../dates"
import type { ChartPoint } from "./chartPoints"

export const DAYS_PER_WEEK = 7

/**
 * Le rythme moyen entre deux points d'une courbe, par jour (négatif quand la
 * valeur baisse).
 * @returns null s'ils sont du même jour
 */
export function perDay(first: ChartPoint, last: ChartPoint): number | null {
  const elapsedDays = dayNumber(last.day) - dayNumber(first.day)
  if (elapsedDays === 0) return null
  return (last.value - first.value) / elapsedDays
}
