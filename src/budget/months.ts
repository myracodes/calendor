import { MONTH, type Month } from "../constants/months"
import { monthShortName } from "../dates"
import type { BudgetLine } from "./types"

/** Les douze mois, dans l'ordre de l'année. */
export const ALL_MONTHS: Month[] = Object.values(MONTH)

/** Vrai si le poste tombe ce mois-ci. */
export function appliesIn(line: BudgetLine, month: Month): boolean {
  return line.months === null || line.months.includes(month)
}

/** Les postes qui tombent ce mois-ci : ceux du mois affiché et de sa feuille. */
export function linesForMonth(lines: BudgetLine[], month: Month): BudgetLine[] {
  return lines.filter(line => appliesIn(line, month))
}

/**
 * Les mois cochés, prêts à enregistrer : triés, sans doublon, et null si les
 * douze sont cochés (le poste tombe alors chaque mois).
 */
export function normalizeMonths(months: Month[]): Month[] | null {
  const sorted = ALL_MONTHS.filter(month => months.includes(month))
  return sorted.length === ALL_MONTHS.length ? null : sorted
}

/** Les mois qui se suivent regroupés en plages : [1, 2, 3, 6] → [[1, 3], [6, 6]]. */
function monthRanges(months: Month[]): [Month, Month][] {
  const ranges: [Month, Month][] = []
  for (const month of months) {
    const last = ranges.at(-1)
    if (last !== undefined && month === last[1] + 1) last[1] = month
    else ranges.push([month, month])
  }
  return ranges
}

/**
 * Quand tombe le poste, en abrégé pour la colonne « Mois » : « Chaque mois »,
 * « mars », « janv. à oct. », « févr., mai, sept. ».
 */
export function monthsSummary(months: Month[] | null): string {
  if (months === null) return "Chaque mois"
  return monthRanges(months)
    .map(([first, last]) =>
      first === last
        ? monthShortName(first)
        : `${monthShortName(first)} à ${monthShortName(last)}`,
    )
    .join(", ")
}
