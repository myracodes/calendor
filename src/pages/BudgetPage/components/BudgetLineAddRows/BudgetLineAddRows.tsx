import { type FormEvent, type RefObject, useId } from "react"
import checkIcon from "../../../../assets/icons/check.svg"
import type { BudgetCategoryInfo } from "../../../../budget/categories"
import { emptyDraft } from "../../../../budget/drafts"
import type { BudgetLine, BudgetLineDraft } from "../../../../budget/types"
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
  /** Enregistre le poste et le confirme (voir useAddBudgetLine) ; rejetée en cas d'échec. */
  onAdd: (draft: BudgetLineDraft) => Promise<BudgetLine>
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * L'ajout d'un poste, en bas du tableau de sa rubrique : chaque champ sous
 * sa colonne, puis la coche (aussi par Entrée). Après l'ajout, le focus
 * revient au libellé pour taper le poste suivant.
 */
export function BudgetLineAddRows({
  category,
  draft,
  onChange,
  labelRef,
  onAdd,
  showToast,
}: BudgetLineAddRowsProps) {
  const formId = useId()
  const { busy, run } = useInlineAction(showToast)
  const canSave = isDraftComplete(draft)

  async function add() {
    await onAdd(draft)
    onChange(emptyDraft(category.id))
    labelRef.current?.focus()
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
      actions={
        <form id={formId} className="table-actions" onSubmit={submit}>
          <IconButton
            type="submit"
            icon={checkIcon}
            label={`Ajouter ${category.addedTo}`}
            size="small"
            busy={busy}
            disabled={!canSave}
          />
        </form>
      }
    />
  )
}
