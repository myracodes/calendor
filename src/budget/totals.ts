import { roundToCent } from "./amount"
import type { BudgetCategory, BudgetLine } from "./types"

/** Les lignes d'une rubrique, la première ajoutée en premier. */
export function linesOf(
  lines: BudgetLine[],
  category: BudgetCategory,
): BudgetLine[] {
  return lines
    .filter(line => line.category === category)
    .sort((first, second) => first.createdAt.localeCompare(second.createdAt))
}

/** Total d'une rubrique, sans les postes dont le montant n'est pas encore connu ; 0 sans ligne. */
export function categoryTotal(
  lines: BudgetLine[],
  category: BudgetCategory,
): number {
  // Arrondi à la fin : additionner des centimes en flottants laisse des « 0,30000000004 ».
  return roundToCent(
    linesOf(lines, category).reduce((sum, line) => sum + (line.amount ?? 0), 0),
  )
}

/**
 * Ce qui reste des revenus une fois les dépenses payées et l'épargne et les
 * investissements mis de côté, sans les postes dont le montant n'est pas
 * encore connu ; négatif si le budget ne tient pas.
 */
export function balance(lines: BudgetLine[]): number {
  return roundToCent(
    lines.reduce((sum, line) => {
      const amount = line.amount ?? 0
      return line.category === "income" ? sum + amount : sum - amount
    }, 0),
  )
}

/** Les postes dont le montant n'est pas encore connu : les totaux ne les comptent pas. */
export function countMissingAmounts(lines: BudgetLine[]): number {
  return lines.filter(line => line.amount === null).length
}

/**
 * Vrai si les postes ont tous un montant (et qu'il y en a au moins un) : sur
 * la feuille, seul un total complet est imprimé, un total partiel tromperait.
 */
export function isTotalComplete(lines: BudgetLine[]): boolean {
  return lines.length > 0 && countMissingAmounts(lines) === 0
}

/**
 * La part des revenus que représente ce montant (0.42 pour 42 %) : le poids
 * d'une rubrique, la part épargnée ou investie ; null sans revenus.
 */
export function shareOfIncome(
  amount: number,
  lines: BudgetLine[],
): number | null {
  const income = categoryTotal(lines, "income")
  return income === 0 ? null : amount / income
}
