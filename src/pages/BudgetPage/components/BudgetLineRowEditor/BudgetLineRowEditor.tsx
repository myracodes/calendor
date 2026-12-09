import { type FormEvent, useId } from "react"
import checkIcon from "../../../../assets/icons/check.svg"
import { isSameDraft, toDraft } from "../../../../budget/drafts"
import type { BudgetLine, BudgetLineDraft } from "../../../../budget/types"
import { isDraftComplete } from "../../../../budget/validation"
import { IconButton } from "../../../../shared/IconButton/IconButton"
import type { useToast } from "../../../../shared/Toast/useToast"
import { useInlineAction } from "../../../../shared/useInlineAction"
import { BudgetLineFormRows } from "../BudgetLineFormRows/BudgetLineFormRows"

interface BudgetLineRowEditorProps {
  /** Le poste tel qu'enregistré : la coche reste grisée tant que rien n'a changé. */
  line: BudgetLine
  draft: BudgetLineDraft
  onChange: (draft: BudgetLineDraft) => void
  /** Rejetée en cas d'échec : le message s'affiche dans un toast, la ligne n'ayant pas la place d'un message. */
  onSave: () => Promise<void>
  /** Ferme sans enregistrer. */
  onClose: () => void
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * Un poste ouvert en modification, à sa place dans le tableau : ses champs,
 * puis la coche (enregistrer, aussi par Entrée) et la croix (fermer sans
 * enregistrer).
 */
export function BudgetLineRowEditor({
  line,
  draft,
  onChange,
  onSave,
  onClose,
  showToast,
}: BudgetLineRowEditorProps) {
  const formId = useId()
  const { busy, run } = useInlineAction(showToast)
  const canSave = isDraftComplete(draft) && !isSameDraft(draft, toDraft(line))

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (canSave) await run(onSave)
  }

  return (
    <BudgetLineFormRows
      draft={draft}
      onChange={onChange}
      formId={formId}
      subject={`de « ${line.label} »`}
      actions={
        <form id={formId} className="table-actions" onSubmit={submit}>
          <IconButton
            type="submit"
            icon={checkIcon}
            label={`Enregistrer « ${line.label} »`}
            size="small"
            busy={busy}
            disabled={!canSave}
          />
          <button
            type="button"
            className="btn-close"
            disabled={busy}
            onClick={onClose}
            aria-label="Fermer sans enregistrer"
            title="Fermer sans enregistrer"
          >
            ×
          </button>
        </form>
      }
    />
  )
}
