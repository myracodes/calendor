import { type FormEvent, type RefObject, useId } from "react"
import plusIcon from "../../../../assets/icons/plus.svg"
import { formatAmount } from "../../../../budget/amount"
import type { BudgetCategoryInfo } from "../../../../budget/categories"
import { emptyDraft } from "../../../../budget/drafts"
import { monthsSummary } from "../../../../budget/months"
import type { BudgetLine, BudgetLineDraft } from "../../../../budget/types"
import type { BudgetLines } from "../../../../budget/useBudgetLines"
import { isDraftComplete } from "../../../../budget/validation"
import { IconButton } from "../../../../shared/IconButton/IconButton"
import type { useToast } from "../../../../shared/Toast/useToast"
import { useInlineAction } from "../../../../shared/useInlineAction"
import { BudgetLineFormRows } from "../BudgetLineFormRows/BudgetLineFormRows"

interface BudgetLineAddRowsProps {
  category: BudgetCategoryInfo
  /** La saisie en cours, tenue par la rubrique : une suggestion peut la remplir. */
  draft: BudgetLineDraft
  onChange: (draft: BudgetLineDraft) => void
  /** Champ du libellé : il reprend le focus après un ajout, pour enchaîner. */
  labelRef: RefObject<HTMLInputElement | null>
  /** Champ du montant : il prend le focus quand une suggestion remplit le libellé. */
  amountRef: RefObject<HTMLInputElement | null>
  budget: BudgetLines
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * L'ajout d'un poste, en bas du tableau de sa rubrique : chaque champ sous
 * sa colonne, puis le + (aussi par Entrée). Après l'ajout, le focus revient
 * au libellé pour taper le poste suivant.
 */
export function BudgetLineAddRows({
  category,
  draft,
  onChange,
  labelRef,
  amountRef,
  budget,
  showToast,
}: BudgetLineAddRowsProps) {
  const formId = useId()
  const { busy, run } = useInlineAction(showToast)
  const canSave = isDraftComplete(draft)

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

  async function add() {
    const saved = await budget.save(draft)
    onChange(emptyDraft(category.id))
    labelRef.current?.focus()
    // Un poste ponctuel rappelle ses mois : « 85,00 € (janv. à oct.) ».
    const when =
      saved.months === null ? "" : ` (${monthsSummary(saved.months)})`
    showToast(
      "success",
      `« ${saved.label} » ajouté ${category.addedTo} : ${formatAmount(saved.amount)}${when}.`,
      { label: "Annuler", onClick: () => undoAdd(saved) },
    )
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (canSave) run(add)
  }

  return (
    <BudgetLineFormRows
      draft={draft}
      onChange={onChange}
      formId={formId}
      subject={`du nouveau poste (${category.label})`}
      labelPlaceholder={category.placeholder}
      labelRef={labelRef}
      amountRef={amountRef}
      actions={
        <form id={formId} className="table-actions" onSubmit={submit}>
          <IconButton
            type="submit"
            icon={plusIcon}
            label={`Ajouter ${category.addedTo}`}
            busy={busy}
            disabled={!canSave}
          />
        </form>
      }
    />
  )
}
