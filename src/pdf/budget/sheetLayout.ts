// Nombre de lignes vierges de chaque rubrique : de quoi remplir la page A4
// sans la faire déborder. Calculé à partir des hauteurs fixes de la feuille,
// toutes les lignes faisant ROW_HEIGHT (libellés coupés à une ligne).

import { BUDGET_CATEGORIES } from "../../budget/categories"
import type { BudgetCategory } from "../../budget/types"
import { PAGE_WIDTH_PT } from "../shared/shared"
import {
  PAGE_MARGIN,
  ROW_HEIGHT,
  TABLE_MARGIN_BOTTOM,
  TITLE_BLOCK_HEIGHT,
} from "./budgetTheme"

// Hauteur d'une A4 portrait : la largeur de la page paysage de shared.tsx.
const PAGE_HEIGHT = PAGE_WIDTH_PT

// Une rubrique : son bandeau et son total ; le bilan : son bandeau, une ligne
// par rubrique et le solde.
const FIXED_ROW_COUNT =
  BUDGET_CATEGORIES.length * 2 + (BUDGET_CATEGORIES.length + 2)
const TABLE_COUNT = BUDGET_CATEGORIES.length + 1

/**
 * Lignes de postes et lignes vierges que la page peut contenir. Une ligne de
 * moins que la place mesurée : un arrondi de react-pdf ne doit pas envoyer le
 * bilan sur une seconde page.
 */
const FREE_ROW_COUNT =
  Math.floor(
    (PAGE_HEIGHT -
      2 * PAGE_MARGIN -
      TITLE_BLOCK_HEIGHT -
      TABLE_COUNT * TABLE_MARGIN_BOTTOM) /
      ROW_HEIGHT,
  ) -
  1 -
  FIXED_ROW_COUNT

/**
 * Ordre dans lequel les lignes vierges restantes sont distribuées, en boucle :
 * les dépenses, où l'on ajoute le plus souvent un poste à la main, en
 * reçoivent deux fois plus.
 */
const BLANK_ROW_PRIORITY: BudgetCategory[] = [
  "variable",
  "fixed",
  "variable",
  "fixed",
  "income",
  "savings",
]

/**
 * Le nombre de lignes vierges de chaque rubrique : au moins une, puis la
 * place restante sur la page. Si les postes eux-mêmes ne tiennent pas sur
 * une page, chaque rubrique garde sa ligne vierge et la feuille passe sur deux.
 * @param lineCounts nombre de postes de chaque rubrique sur la feuille
 */
export function blankRowCounts(
  lineCounts: Record<BudgetCategory, number>,
): Record<BudgetCategory, number> {
  const blanks: Record<BudgetCategory, number> = {
    income: 1,
    fixed: 1,
    variable: 1,
    savings: 1,
  }
  const usedRows = BUDGET_CATEGORIES.reduce(
    (sum, category) => sum + lineCounts[category.id] + 1,
    0,
  )
  for (let index = 0; index < FREE_ROW_COUNT - usedRows; index++) {
    blanks[BLANK_ROW_PRIORITY[index % BLANK_ROW_PRIORITY.length]]++
  }
  return blanks
}
