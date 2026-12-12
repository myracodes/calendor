import { weightPoints } from "./chartPoints"
import { sortByDay } from "./order"
import { DAYS_PER_WEEK, perDay } from "./pace"
import { roundToTenth } from "./rounding"
import { startPoint } from "./startPoint"
import type { WeightEntry } from "./types"

/** L'évolution du poids entre la date de comparaison et la dernière pesée. */
export interface WeightChange {
  /** La date de comparaison (ou la pesée la plus proche, voir startPoint), au format ISO. */
  since: string
  /** La dernière pesée moins le poids à la date de comparaison, au dixième près : négatif quand on a perdu. */
  differenceKg: number
  /** Le rythme moyen, au dixième près (négatif quand on perd) ; null si les deux points sont du même jour. */
  kgPerWeek: number | null
}

/**
 * L'écart entre le poids à la date de comparaison et la dernière pesée, et le
 * rythme moyen entre les deux.
 * @param startOn date de comparaison (voir startPoint) ; null = la première pesée
 * @returns null tant qu'il n'y a pas de pesée après la date de comparaison
 */
export function weightChange(
  entries: WeightEntry[],
  startOn: string | null,
): WeightChange | null {
  const sorted = sortByDay(entries)
  const start = startPoint(sorted, startOn)
  const current = weightPoints(sorted).at(-1)
  if (
    start === undefined ||
    current === undefined ||
    start.day === current.day
  ) {
    return null
  }
  const pace = perDay(start, current)
  return {
    since: start.day,
    differenceKg: roundToTenth(current.value - start.value),
    kgPerWeek: pace === null ? null : roundToTenth(pace * DAYS_PER_WEEK),
  }
}
