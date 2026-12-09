import { View } from "@react-pdf/renderer"
import { formatAmount } from "../../budget/amount"
import { BUDGET_CATEGORIES } from "../../budget/categories"
import { balance, categoryTotal, linesOf } from "../../budget/totals"
import type { BudgetLine } from "../../budget/types"
import { BudgetTableHeader } from "./BudgetTableHeader"
import { BudgetTableRow } from "./BudgetTableRow"
import { TABLE_STYLES } from "./budgetTheme"

/**
 * Le bilan du mois : le total de chaque rubrique, puis le solde (revenus
 * moins dépenses et épargne). Les montants prévus ne sont imprimés que pour
 * les rubriques qui ont des postes ; la colonne « Réel » reste à remplir.
 */
export function BudgetSummaryTable({ lines }: { lines: BudgetLine[] }) {
  return (
    <View style={TABLE_STYLES.table} wrap={false}>
      <BudgetTableHeader
        title="Bilan"
        colorStyle={TABLE_STYLES.summaryHeader}
      />
      {BUDGET_CATEGORIES.map(category => (
        <BudgetTableRow
          key={category.id}
          label={category.label}
          planned={
            linesOf(lines, category.id).length === 0
              ? ""
              : formatAmount(categoryTotal(lines, category.id))
          }
        />
      ))}
      <BudgetTableRow
        label="Solde"
        planned={lines.length === 0 ? "" : formatAmount(balance(lines))}
        style={TABLE_STYLES.totalRow}
      />
    </View>
  )
}
