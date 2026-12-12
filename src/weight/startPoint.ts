import { dayNumber } from "../dates"
import { type ChartPoint, weightPoints } from "./chartPoints"
import type { WeightEntry } from "./types"

/**
 * Le poids à la date de comparaison, d'où l'on compte les kilos perdus, le
 * rythme, le sens de l'objectif et l'écart de l'infobulle. Sans pesée ce
 * jour-là, il est estimé entre la pesée d'avant et celle d'après, au prorata
 * des jours : c'est le point de la courbe à cette date, puisqu'elle relie les
 * pesées en ligne droite. Avant la première pesée ou après la dernière, rien à
 * estimer : c'est la pesée la plus proche, à son propre jour.
 * @param entries toutes les pesées, la plus ancienne en premier
 * @param startOn date de comparaison ; null = la première pesée
 * @returns undefined s'il n'y a pas encore de pesée
 */
export function startPoint(
  entries: WeightEntry[],
  startOn: string | null,
): ChartPoint | undefined {
  const points = weightPoints(entries)
  if (startOn === null) return points.at(0)
  const nextIndex = points.findIndex(point => point.day >= startOn)
  if (nextIndex === -1) return points.at(-1)
  const next = points[nextIndex]
  if (nextIndex === 0 || next.day === startOn) return next
  const previous = points[nextIndex - 1]
  const elapsedShare =
    (dayNumber(startOn) - dayNumber(previous.day)) /
    (dayNumber(next.day) - dayNumber(previous.day))
  return {
    day: startOn,
    value: previous.value + (next.value - previous.value) * elapsedShare,
  }
}
