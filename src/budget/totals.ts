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

/** Total d'une rubrique ; 0 sans ligne. */
export function categoryTotal(
  lines: BudgetLine[],
  category: BudgetCategory,
): number {
  // Arrondi à la fin : additionner des centimes en flottants laisse des « 0,30000000004 ».
  return roundToCent(
    linesOf(lines, category).reduce((sum, line) => sum + line.amount, 0),
  )
}

/** Ce qui reste des revenus une fois les dépenses payées et l'épargne mise de côté ; négatif si le budget ne tient pas. */
export function balance(lines: BudgetLine[]): number {
  return roundToCent(
    lines.reduce(
      (sum, line) =>
        line.category === "income" ? sum + line.amount : sum - line.amount,
      0,
    ),
  )
}

/**
 * La part des revenus que représente ce montant (0.42 pour 42 %) : le poids
 * d'une rubrique, le taux d'épargne ; null sans revenus.
 */
export function shareOfIncome(
  amount: number,
  lines: BudgetLine[],
): number | null {
  const income = categoryTotal(lines, "income")
  return income === 0 ? null : amount / income
}
