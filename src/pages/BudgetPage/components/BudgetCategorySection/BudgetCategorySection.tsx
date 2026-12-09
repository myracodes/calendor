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
import { Accordion } from "../../../../shared/Accordion/Accordion"
import type { useToast } from "../../../../shared/Toast/useToast"
import { BudgetLineAddRows } from "../BudgetLineAddRows/BudgetLineAddRows"
import { BudgetLinesTable } from "../BudgetLinesTable/BudgetLinesTable"
import { BudgetSuggestions } from "../BudgetSuggestions/BudgetSuggestions"
import "./BudgetCategorySection.css"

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
 * suggestions du preset. Le titre donne le total du mois affiché.
 */
export function BudgetCategorySection({
  category,
  period,
  budget,
  showToast,
}: BudgetCategorySectionProps) {
  const [newDraft, setNewDraft] = useState(() => emptyDraft(category.id))
  const labelRef = useRef<HTMLInputElement>(null)
  const amountRef = useRef<HTMLInputElement>(null)
  const lines = linesOf(budget.lines, category.id)
  const total = categoryTotal(
    linesForMonth(budget.lines, period.month),
    category.id,
  )

  // Le libellé (et les mois d'un poste ponctuel) viennent de la suggestion :
  // il ne reste qu'à taper le montant.
  function pickSuggestion(suggestion: BudgetSuggestion) {
    setNewDraft({
      ...emptyDraft(category.id, suggestion.months ?? null),
      label: suggestion.label,
      amount: newDraft.amount,
    })
    amountRef.current?.focus()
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
                amountRef={amountRef}
                budget={budget}
                showToast={showToast}
              />
            }
          />
          <BudgetSuggestions
            suggestions={remainingSuggestions(category.id, budget.lines)}
            onPick={pickSuggestion}
          />
        </div>
      </Accordion>
    </div>
  )
}
