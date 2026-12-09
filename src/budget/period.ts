import type { Month } from "../constants/months"
import { addMonths, monthName, monthOf } from "../dates"
import { prefixWithDe } from "../french"
import type { BudgetPeriod } from "./types"

/** À partir de ce jour du mois, la page propose le mois suivant : on prépare son budget avant qu'il commence. */
const NEXT_MONTH_FROM_DAY = 20

/** Nombre de mois proposés dans la liste, à partir du mois en cours. */
const PERIOD_OPTION_COUNT = 12

function periodAfter(period: BudgetPeriod, offset: number): BudgetPeriod {
  const { year, month } = addMonths(period.year, period.month, offset)
  return { year, month: month as Month }
}

function currentPeriod(today: Date): BudgetPeriod {
  return { year: today.getFullYear(), month: monthOf(today) }
}

/** Le mois proposé à l'ouverture de la page : le mois en cours, ou le suivant à partir du 20. */
export function defaultPeriod(today = new Date()): BudgetPeriod {
  const current = currentPeriod(today)
  return today.getDate() >= NEXT_MONTH_FROM_DAY
    ? periodAfter(current, 1)
    : current
}

/** Les mois proposés dans la liste : le mois en cours et les suivants. */
export function periodOptions(today = new Date()): BudgetPeriod[] {
  const current = currentPeriod(today)
  return Array.from({ length: PERIOD_OPTION_COUNT }, (_, offset) =>
    periodAfter(current, offset),
  )
}

/** « 2026-12 » : la valeur d'un mois dans la liste. */
export function periodKey(period: BudgetPeriod): string {
  return `${period.year}-${String(period.month).padStart(2, "0")}`
}

/** Le mois d'une valeur de la liste (« 2026-12 »). */
export function parsePeriodKey(key: string): BudgetPeriod {
  const [year, month] = key.split("-").map(Number)
  return { year, month: month as Month }
}

/** « décembre 2026 » */
export function periodName(period: BudgetPeriod): string {
  return `${monthName(period.month)} ${period.year}`
}

/** « Décembre 2026 » : un mois de la liste. */
export function periodLabel(period: BudgetPeriod): string {
  const name = periodName(period)
  return `${name.charAt(0).toUpperCase()}${name.slice(1)}`
}

/** « Budget de décembre 2026 », « Budget d'avril 2027 » : le titre de la feuille. */
export function budgetTitle(period: BudgetPeriod): string {
  return `Budget ${prefixWithDe(periodName(period))}`
}

/** « budget-2026-12.pdf » */
export function budgetFileName(period: BudgetPeriod): string {
  return `budget-${periodKey(period)}.pdf`
}
