import type { BudgetSuggestion } from "../../../../budget/preset"
import "./BudgetSuggestions.css"

interface BudgetSuggestionsProps {
  /** Les suggestions du preset que la rubrique n'a pas encore. */
  suggestions: BudgetSuggestion[]
  /** Remplit la ligne d'ajout avec la suggestion. */
  onPick: (suggestion: BudgetSuggestion) => void
}

/** Les postes courants que la rubrique n'a pas encore (src/budget/preset.ts), en liens « + Loyer ». */
export function BudgetSuggestions({
  suggestions,
  onPick,
}: BudgetSuggestionsProps) {
  if (suggestions.length === 0) return null

  return (
    <div className="budget-suggestions" role="group" aria-label="Suggestions">
      <span>Suggestions :</span>
      {suggestions.map(suggestion => (
        <button
          key={suggestion.label}
          type="button"
          className="btn-link"
          aria-label={`Préremplir avec « ${suggestion.label} »`}
          onClick={() => onPick(suggestion)}
        >
          + {suggestion.label}
        </button>
      ))}
    </div>
  )
}
