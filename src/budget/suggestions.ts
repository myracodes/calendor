import { type BudgetSuggestion, BUDGET_PRESET } from "./preset"
import type { BudgetCategory, BudgetLine } from "./types"

/** Les suggestions du preset pour la rubrique, sauf celles déjà ajoutées (même libellé, casse ignorée). */
export function remainingSuggestions(
  category: BudgetCategory,
  lines: BudgetLine[],
): BudgetSuggestion[] {
  const taken = new Set(
    lines
      .filter(line => line.category === category)
      .map(line => line.label.toLocaleLowerCase("fr-FR")),
  )
  return BUDGET_PRESET[category].filter(
    suggestion => !taken.has(suggestion.label.toLocaleLowerCase("fr-FR")),
  )
}
