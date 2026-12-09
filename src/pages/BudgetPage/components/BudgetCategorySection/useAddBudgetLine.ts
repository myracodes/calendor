import { formatAmount } from "../../../../budget/amount"
import type { BudgetCategoryInfo } from "../../../../budget/categories"
import { monthsSummary } from "../../../../budget/months"
import type { BudgetLine, BudgetLineDraft } from "../../../../budget/types"
import type { BudgetLines } from "../../../../budget/useBudgetLines"
import type { useToast } from "../../../../shared/Toast/useToast"

/**
 * L'ajout d'un poste à une rubrique, depuis sa ligne d'ajout ou une
 * suggestion : l'enregistrement, puis le toast qui le confirme et propose
 * « Annuler ». Rejetée si l'enregistrement échoue.
 */
export function useAddBudgetLine(
  category: BudgetCategoryInfo,
  budget: BudgetLines,
  showToast: ReturnType<typeof useToast>["showToast"],
): (draft: BudgetLineDraft) => Promise<BudgetLine> {
  async function undoAdd(line: BudgetLine) {
    try {
      await budget.remove(line.id)
    } catch (caught) {
      showToast(
        "error",
        `« ${line.label} » non retiré : ${(caught as Error).message}`,
      )
      return
    }
    showToast("info", `« ${line.label} » retiré ${category.removedFrom}.`)
  }

  return async function add(draft: BudgetLineDraft): Promise<BudgetLine> {
    const saved = await budget.save(draft)
    // Le montant s'il est connu, et les mois d'un poste ponctuel : « : 85,00 € (janv. à oct.) ».
    const amount =
      saved.amount === null ? "" : ` : ${formatAmount(saved.amount)}`
    const when =
      saved.months === null ? "" : ` (${monthsSummary(saved.months)})`
    showToast(
      "success",
      `« ${saved.label} » ajouté ${category.addedTo}${amount}${when}.`,
      { label: "Annuler", onClick: () => undoAdd(saved) },
    )
    return saved
  }
}
