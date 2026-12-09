import { Document, Page, StyleSheet, Text } from "@react-pdf/renderer"
import { BUDGET_CATEGORIES } from "../../budget/categories"
import { budgetTitle } from "../../budget/period"
import { linesOf } from "../../budget/totals"
import type { BudgetLine, BudgetPeriod } from "../../budget/types"
import { INK } from "../../colors"
// Enregistre les polices (dont Carlito) avant le rendu.
import "../shared/shared"
import { BudgetCategoryTable } from "./BudgetCategoryTable"
import { BudgetSummaryTable } from "./BudgetSummaryTable"
import {
  BUDGET_FONT,
  PAGE_MARGIN,
  TITLE_FONT_SIZE,
  TITLE_LINE_HEIGHT,
  TITLE_MARGIN_BOTTOM,
} from "./budgetTheme"
import { blankRowCounts } from "./sheetLayout"

const styles = StyleSheet.create({
  page: {
    fontFamily: BUDGET_FONT,
    fontSize: 11,
    color: INK,
    padding: PAGE_MARGIN,
  },
  // « Budget de décembre 2026 », en haut de la feuille.
  title: {
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_LINE_HEIGHT,
    fontWeight: "bold",
    marginBottom: TITLE_MARGIN_BOTTOM,
  },
})

interface BudgetDocumentProps {
  period: BudgetPeriod
  /** Les postes qui tombent ce mois-ci, toutes rubriques confondues ; aucun pour une feuille vierge. */
  lines: BudgetLine[]
}

/**
 * Feuille de budget d'un mois, à imprimer : une table par rubrique (revenus,
 * dépenses fixes, dépenses variables, épargne et investissements) avec le prévu de chaque poste et
 * une colonne « Réel » à remplir à la main, puis le bilan, le tout sur une page
 * tant que les postes y tiennent. Ne dépend que des lignes reçues : elle se
 * génère aussi sans base de données.
 */
export function BudgetDocument({ period, lines }: BudgetDocumentProps) {
  const blankRows = blankRowCounts({
    income: linesOf(lines, "income").length,
    fixed: linesOf(lines, "fixed").length,
    variable: linesOf(lines, "variable").length,
    savings: linesOf(lines, "savings").length,
  })

  return (
    <Document title={budgetTitle(period)}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>{budgetTitle(period)}</Text>
        {BUDGET_CATEGORIES.map(category => (
          <BudgetCategoryTable
            key={category.id}
            category={category}
            lines={linesOf(lines, category.id)}
            blankRowCount={blankRows[category.id]}
          />
        ))}
        <BudgetSummaryTable lines={lines} />
      </Page>
    </Document>
  )
}
