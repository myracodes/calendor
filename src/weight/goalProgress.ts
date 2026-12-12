import { sortByDay } from "./order"
import { roundToTenth } from "./rounding"
import { startPoint } from "./startPoint"
import type { WeightEntry } from "./types"

/** Où en est le poids par rapport à l'objectif. */
export type GoalProgress =
  | { reached: true }
  | {
      reached: false
      /** Les kilos qui restent, au dixième près (toujours positifs). */
      remainingKg: number
    }

/**
 * L'écart entre la dernière pesée et l'objectif. Le sens de l'objectif (perdre
 * ou prendre) se déduit du poids à la date de comparaison : parti au-dessus
 * de l'objectif, il est atteint dès qu'on passe dessous, et inversement.
 * @param startOn date de comparaison (voir startPoint) ; null = la première pesée
 * @returns null s'il n'y a pas d'objectif ou pas encore de pesée
 */
export function goalProgress(
  entries: WeightEntry[],
  goalKg: number | null,
  startOn: string | null,
): GoalProgress | null {
  const sorted = sortByDay(entries)
  const start = startPoint(sorted, startOn)
  const current = sorted.at(-1)
  if (goalKg === null || start === undefined || current === undefined) {
    return null
  }
  const remainingKg = roundToTenth(
    start.value >= goalKg
      ? current.weightKg - goalKg
      : goalKg - current.weightKg,
  )
  return remainingKg <= 0 ? { reached: true } : { reached: false, remainingKg }
}
