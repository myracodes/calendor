import type { BudgetSuggestion } from "../../../../budget/preset"
import "./BudgetSuggestions.css"

interface BudgetSuggestionsProps {
  /** Les suggestions du preset que la rubrique n'a pas encore. */
  suggestions: BudgetSuggestion[]
  /** Ajout en cours depuis une suggestion : les liens sont désactivés. */
  busy: boolean
  /** Ajoute le poste suggéré. */
  onPick: (suggestion: BudgetSuggestion) => void
}

/** Les postes courants que la rubrique n'a pas encore (src/budget/preset.ts), en liens « + Loyer ». */
export function BudgetSuggestions({
  suggestions,
  busy,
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
          aria-label={`Ajouter « ${suggestion.label} »`}
          disabled={busy}
          onClick={() => onPick(suggestion)}
        >
          + {suggestion.label}
        </button>
      ))}
    </div>
  )
}
