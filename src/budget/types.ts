import type { Month } from "../constants/months"

/** Rubrique de la feuille de budget : revenus, dépenses fixes, dépenses variables, ou épargne et investissements. */
export type BudgetCategory = "income" | "fixed" | "variable" | "savings"

/** Un poste du budget (« Loyer : 850 € ») : une ligne de sa rubrique, pour chaque mois où il tombe. */
export interface BudgetLine {
  id: string
  category: BudgetCategory
  label: string
  /**
   * Montant prévu chaque mois où le poste tombe, en euros au centime près ;
   * null tant qu'il n'est pas connu (sur la feuille, la case reste à remplir).
   */
  amount: number | null
  /**
   * Mois où le poste tombe, du premier au dernier de l'année : un seul pour
   * un rattrapage annuel, plusieurs pour un paiement étalé (taxe foncière de
   * janvier à octobre) ; null = chaque mois.
   */
  months: Month[] | null
  /** Date d'ajout (ISO 8601) : ordonne les lignes d'une rubrique, et remise telle quelle si on annule une suppression. */
  createdAt: string
}

/** Ligne en cours de saisie, champs tels que tapés ; id null = pas encore enregistrée. */
export interface BudgetLineDraft {
  id: string | null
  category: BudgetCategory
  label: string
  /** Montant tel que saisi (« 850 », « 12,99 »), converti en euros à l'enregistrement ; vide = pas encore connu. */
  amount: string
  /** Vrai : le poste tombe chaque mois, `months` est ignoré. */
  everyMonth: boolean
  /** Mois cochés quand le poste ne tombe que certains mois. */
  months: Month[]
}

/** Le mois affiché par la page, dont la feuille porte le nom. */
export interface BudgetPeriod {
  year: number
  month: Month
}
