import { useRef, useState } from "react"
import { formatAmount } from "../../../../budget/amount"
import type { BudgetCategoryInfo } from "../../../../budget/categories"
import { emptyDraft } from "../../../../budget/drafts"
import { linesForMonth } from "../../../../budget/months"
import type { BudgetSuggestion } from "../../../../budget/preset"
import { remainingSuggestions } from "../../../../budget/suggestions"
import { categoryTotal, linesOf } from "../../../../budget/totals"
import type { BudgetPeriod } from "../../../../budget/types"
import type { BudgetLines } from "../../../../budget/useBudgetLines"
import { isDraftComplete } from "../../../../budget/validation"
import { Accordion } from "../../../../shared/Accordion/Accordion"
import type { useToast } from "../../../../shared/Toast/useToast"
import { useInlineAction } from "../../../../shared/useInlineAction"
import { BudgetLineAddRows } from "../BudgetLineAddRows/BudgetLineAddRows"
import { BudgetLinesTable } from "../BudgetLinesTable/BudgetLinesTable"
import { BudgetSuggestions } from "../BudgetSuggestions/BudgetSuggestions"
import "./BudgetCategorySection.css"
import { useAddBudgetLine } from "./useAddBudgetLine"

interface BudgetCategorySectionProps {
  category: BudgetCategoryInfo
  /** Le mois affiché : le total du titre ne compte que ses postes. */
  period: BudgetPeriod
  budget: BudgetLines
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * Une rubrique du budget, repliable, avec un liseré de la couleur de son
 * bandeau sur la feuille : ses postes et leur ligne d'ajout, puis les
 * suggestions du preset, qui créent le poste d'un clic (sans montant, à
 * remplir plus tard). Le titre donne le total du mois affiché.
 */
export function BudgetCategorySection({
  category,
  period,
  budget,
  showToast,
}: BudgetCategorySectionProps) {
  const [newDraft, setNewDraft] = useState(() => emptyDraft(category.id))
  const labelRef = useRef<HTMLInputElement>(null)
  const addLine = useAddBudgetLine(category, budget, showToast)
  // Ajout depuis une suggestion : ses liens sont désactivés le temps de l'enregistrement.
  const suggestionAction = useInlineAction(showToast)
  const lines = linesOf(budget.lines, category.id)
  const total = categoryTotal(
    linesForMonth(budget.lines, period.month),
    category.id,
  )

  function pickSuggestion(suggestion: BudgetSuggestion) {
    const draft = {
      ...emptyDraft(category.id, suggestion.months ?? null),
      label: suggestion.label,
    }
    // Mois à choisir (un rattrapage dont le mois varie) : le poste ne peut
    // pas s'enregistrer tel quel, la suggestion remplit la ligne d'ajout.
    if (!isDraftComplete(draft)) {
      setNewDraft(draft)
      labelRef.current?.focus()
      return
    }
    suggestionAction.run(async () => {
      await addLine(draft)
    })
  }

  return (
    <div className={`budget-category budget-category--${category.id}`}>
      <Accordion
        title={`${category.label} · ${formatAmount(total)}`}
        defaultOpen
      >
        <div className="budget-category-content">
          <BudgetLinesTable
            category={category}
            lines={lines}
            period={period}
            budget={budget}
            showToast={showToast}
            addRows={
              <BudgetLineAddRows
                category={category}
                draft={newDraft}
                onChange={setNewDraft}
                labelRef={labelRef}
                onAdd={addLine}
                showToast={showToast}
              />
            }
          />
          <BudgetSuggestions
            suggestions={remainingSuggestions(category.id, budget.lines)}
            busy={suggestionAction.busy}
            onPick={pickSuggestion}
          />
        </div>
      </Accordion>
    </div>
  )
}
