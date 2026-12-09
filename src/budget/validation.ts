import type { Month } from "../constants/months"
import { parseOptionalAmount } from "./amount"
import { categoryInfo } from "./categories"
import { normalizeMonths } from "./months"
import type { BudgetCategory, BudgetLine, BudgetLineDraft } from "./types"

/** Une saisie valide, convertie en valeurs à enregistrer. */
export interface BudgetLineValues {
  category: BudgetCategory
  label: string
  /** null = pas encore connu. */
  amount: number | null
  /** null = chaque mois. */
  months: Month[] | null
}

/**
 * Les valeurs de la saisie, ou null s'il manque le libellé, si le montant
 * tapé n'est pas valide (il peut rester vide), ou si aucun mois n'est coché
 * pour un poste qui ne tombe que certains mois.
 */
export function parseBudgetLineDraft(
  draft: BudgetLineDraft,
): BudgetLineValues | null {
  const label = draft.label.trim()
  const amount = parseOptionalAmount(draft.amount)
  if (label === "" || Number.isNaN(amount)) return null
  if (!draft.everyMonth && draft.months.length === 0) return null
  const months = draft.everyMonth ? null : normalizeMonths(draft.months)
  return { category: draft.category, label, amount, months }
}

export function isDraftComplete(draft: BudgetLineDraft): boolean {
  return parseBudgetLineDraft(draft) !== null
}

/** « « Loyer » est déjà dans les dépenses fixes. » : le poste existe déjà dans sa rubrique. */
export function duplicateLabelMessage(values: {
  category: BudgetCategory
  label: string
}): string {
  return `« ${values.label} » est déjà ${categoryInfo(values.category).within}.`
}

/** Vrai si un autre poste de la rubrique porte déjà ce libellé (casse ignorée). */
export function hasDuplicateLabel(
  lines: BudgetLine[],
  values: BudgetLineValues,
  editedId: string | null,
): boolean {
  const label = values.label.toLocaleLowerCase("fr-FR")
  return lines.some(
    line =>
      line.id !== editedId &&
      line.category === values.category &&
      line.label.toLocaleLowerCase("fr-FR") === label,
  )
}
