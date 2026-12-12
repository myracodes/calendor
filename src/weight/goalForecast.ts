import { dayFromNumber, dayNumber } from "../dates"
import { weightPoints } from "./chartPoints"
import { sortByDay } from "./order"
import { perDay } from "./pace"
import { startPoint } from "./startPoint"
import type { WeightEntry } from "./types"

/**
 * Le jour où l'objectif serait atteint en gardant le rythme moyen depuis la
 * date de comparaison, projeté à partir de la dernière pesée.
 * @param startOn date de comparaison (voir startPoint) ; null = la première pesée
 * @returns le jour ISO ; null s'il n'y a pas d'objectif, pas de pesée après
 * la date de comparaison, un objectif déjà atteint, ou un rythme qui ne va
 * pas vers l'objectif
 */
export function goalForecast(
  entries: WeightEntry[],
  goalKg: number | null,
  startOn: string | null,
): string | null {
  if (goalKg === null) return null
  const sorted = sortByDay(entries)
  const start = startPoint(sorted, startOn)
  const current = weightPoints(sorted).at(-1)
  if (start === undefined || current === undefined) return null
  const pace = perDay(start, current)
  if (pace === null) return null
  // Négatif quand le rythme s'éloigne de l'objectif (ou qu'il est dépassé),
  // infini ou NaN quand le poids ne bouge pas : pas de date à donner.
  const daysLeft = (goalKg - current.value) / pace
  if (!Number.isFinite(daysLeft) || daysLeft <= 0) return null
  return dayFromNumber(dayNumber(current.day) + Math.ceil(daysLeft))
}
