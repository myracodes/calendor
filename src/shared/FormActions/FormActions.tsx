import checkIcon from "../../assets/icons/check.svg"
import trashIcon from "../../assets/icons/trash.svg"
import { ActionButton } from "../ActionButton/ActionButton"
import "./FormActions.css"

interface FormActionsProps {
  /** Libellé du bouton d'enregistrement (« Ajouter », « Enregistrer »). */
  submitLabel: string
  canSubmit: boolean
  /** Enregistrement ou suppression en cours. */
  busy: boolean
  /** Sans lui, le bouton envoie le <form> qui l'entoure (Entrée aussi). */
  onSubmit?: () => void
  /** Modification : bouton secondaire de suppression, à gauche de l'enregistrement. */
  deletion?: {
    label: string
    onDelete: () => void
  }
}

/**
 * Boutons en bas d'un formulaire large : enregistrer seul, sur toute la
 * largeur, ou supprimer et enregistrer sur une seule ligne, réduits à une
 * corbeille et une coche quand le formulaire est trop étroit.
 */
export function FormActions({
  submitLabel,
  canSubmit,
  busy,
  onSubmit,
  deletion,
}: FormActionsProps) {
  const submitText = busy ? "Enregistrement…" : submitLabel
  const submitProps = {
    type: onSubmit === undefined ? "submit" : "button",
    busy,
    disabled: !canSubmit,
    onClick: onSubmit,
  } as const

  if (deletion === undefined) {
    return (
      <div>
        <ActionButton {...submitProps}>{submitText}</ActionButton>
      </div>
    )
  }

  // Les libellés sont masqués quand la place manque : aria-label et infobulle
  // les gardent.
  return (
    <div className="form-actions">
      <ActionButton
        variant="secondary"
        disabled={busy}
        aria-label={deletion.label}
        title={deletion.label}
        onClick={deletion.onDelete}
      >
        <img src={trashIcon} alt="" />
        <span>{deletion.label}</span>
      </ActionButton>
      <ActionButton
        {...submitProps}
        aria-label={submitLabel}
        title={submitLabel}
      >
        <img src={checkIcon} alt="" />
        <span>{submitText}</span>
      </ActionButton>
    </div>
  )
}
