import type { ChartPoint } from "./chartPoints"
import { DAYS_PER_WEEK, perDay } from "./pace"
import { roundToTenth } from "./rounding"

/** L'évolution d'une courbe sur une période sélectionnée. */
export interface RangeChange {
  /** Sa première valeur dans la période. */
  start: ChartPoint
  /** Sa dernière valeur dans la période. */
  end: ChartPoint
  /** La dernière moins la première, au dixième près : négatif quand la valeur a baissé. */
  difference: number
  /** Le rythme moyen par semaine, au dixième près. */
  perWeek: number
}

/**
 * L'évolution d'une courbe du jour `from` au jour `to` inclus : de sa
 * première valeur dans la période à sa dernière. Une mesure qui n'a pas été
 * prise l'un des deux jours part ainsi de sa valeur la plus proche, dans la
 * période.
 * @param points les points de la courbe, le plus ancien en premier
 * @returns null si la courbe a moins de deux points dans la période
 */
export function rangeChange(
  points: ChartPoint[],
  from: string,
  to: string,
): RangeChange | null {
  const inRange = points.filter(point => point.day >= from && point.day <= to)
  const start = inRange.at(0)
  const end = inRange.at(-1)
  if (start === undefined || end === undefined) return null
  const pace = perDay(start, end)
  if (pace === null) return null
  return {
    start,
    end,
    difference: roundToTenth(end.value - start.value),
    perWeek: roundToTenth(pace * DAYS_PER_WEEK),
  }
}
