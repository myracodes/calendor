import { View } from "@react-pdf/renderer"
import { formatAmount } from "../../budget/amount"
import { BUDGET_CATEGORIES } from "../../budget/categories"
import {
  balance,
  categoryTotal,
  isTotalComplete,
  linesOf,
} from "../../budget/totals"
import type { BudgetLine } from "../../budget/types"
import { BudgetTableHeader } from "./BudgetTableHeader"
import { BudgetTableRow } from "./BudgetTableRow"
import { TABLE_STYLES } from "./budgetTheme"

/**
 * Le bilan du mois : le total de chaque rubrique, puis le solde (revenus
 * moins dépenses, épargne et investissements). Un total n'est imprimé que si
 * tous ses postes ont un montant : sinon, il se calcule à la main, comme la
 * colonne « Réel ».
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
            isTotalComplete(linesOf(lines, category.id))
              ? formatAmount(categoryTotal(lines, category.id))
              : ""
          }
        />
      ))}
      <BudgetTableRow
        label="Solde"
        planned={isTotalComplete(lines) ? formatAmount(balance(lines)) : ""}
        style={TABLE_STYLES.totalRow}
      />
    </View>
  )
}
