import type { BudgetCategory } from "./types"

export interface BudgetCategoryInfo {
  id: BudgetCategory
  /** Titre de la rubrique, dans la page et sur la feuille. */
  label: string
  /** Exemple de poste, dans le champ d'ajout. */
  placeholder: string
  /** Fin des toasts d'ajout (« « Loyer » ajouté aux dépenses fixes. »). */
  addedTo: string
  /** Fin des toasts de suppression (« « Loyer » retiré des dépenses fixes. »). */
  removedFrom: string
  /** Fin du message d'un poste en double (« « Loyer » est déjà dans les dépenses fixes. »). */
  within: string
}

/** Les rubriques, dans l'ordre de la page et de la feuille : ce qui rentre, puis ce qui sort. */
export const BUDGET_CATEGORIES: BudgetCategoryInfo[] = [
  {
    id: "income",
    label: "Revenus",
    placeholder: "Salaire",
    addedTo: "aux revenus",
    removedFrom: "des revenus",
    within: "dans les revenus",
  },
  {
    id: "fixed",
    label: "Dépenses fixes",
    placeholder: "Loyer",
    addedTo: "aux dépenses fixes",
    removedFrom: "des dépenses fixes",
    within: "dans les dépenses fixes",
  },
  {
    id: "variable",
    label: "Dépenses variables",
    placeholder: "Courses",
    addedTo: "aux dépenses variables",
    removedFrom: "des dépenses variables",
    within: "dans les dépenses variables",
  },
  {
    id: "savings",
    label: "Épargne / investissements",
    placeholder: "Livret A",
    addedTo: "à l'épargne et aux investissements",
    removedFrom: "de l'épargne et des investissements",
    within: "dans l'épargne et les investissements",
  },
]

export function categoryInfo(category: BudgetCategory): BudgetCategoryInfo {
  return BUDGET_CATEGORIES.find(
    info => info.id === category,
  ) as BudgetCategoryInfo
}
