import type { Month } from "../constants/months"
import type { BudgetCategory, BudgetLine, BudgetLineDraft } from "./types"

/**
 * Une ligne vide de la rubrique, pour sa ligne d'ajout : chaque mois par
 * défaut, ou les mois donnés (ceux d'une suggestion, qui peut laisser le
 * choix des mois ouvert avec une liste vide).
 */
export function emptyDraft(
  category: BudgetCategory,
  months: Month[] | null = null,
): BudgetLineDraft {
  return {
    id: null,
    category,
    label: "",
    amount: "",
    everyMonth: months === null,
    months: months ?? [],
  }
}

/** Une ligne enregistrée, ouverte en modification. */
export function toDraft(line: BudgetLine): BudgetLineDraft {
  return {
    id: line.id,
    category: line.category,
    label: line.label,
    // « 12,50 » : la virgule française, comme on le taperait ; vide si le montant n'est pas encore connu.
    amount:
      line.amount === null ? "" : line.amount.toFixed(2).replace(".", ","),
    everyMonth: line.months === null,
    months: line.months ?? [],
  }
}

/** Vrai si les deux saisies sont identiques champ par champ : rien à enregistrer. */
export function isSameDraft(
  first: BudgetLineDraft,
  second: BudgetLineDraft,
): boolean {
  return (
    first.category === second.category &&
    first.label === second.label &&
    first.amount === second.amount &&
    first.everyMonth === second.everyMonth &&
    (first.everyMonth ||
      (first.months.length === second.months.length &&
        first.months.every(month => second.months.includes(month))))
  )
}
