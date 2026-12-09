import { View } from "@react-pdf/renderer"
import { formatAmount } from "../../budget/amount"
import type { BudgetCategoryInfo } from "../../budget/categories"
import { categoryTotal, isTotalComplete } from "../../budget/totals"
import type { BudgetLine } from "../../budget/types"
import { BudgetTableHeader } from "./BudgetTableHeader"
import { BudgetTableRow } from "./BudgetTableRow"
import { CATEGORY_HEADER_COLORS, TABLE_STYLES } from "./budgetTheme"

interface BudgetCategoryTableProps {
  category: BudgetCategoryInfo
  /** Les postes de la rubrique, dans leur ordre d'affichage. */
  lines: BudgetLine[]
  /** Lignes vierges sous les postes, pour en ajouter à la main (voir sheetLayout.ts). */
  blankRowCount: number
}

/**
 * Le tableau d'une rubrique : ses postes avec leur montant prévu, des lignes
 * vierges pour en ajouter à la main, puis le total prévu. Un montant pas
 * encore connu laisse sa case vide, et le total aussi : un total partiel
 * tromperait. La colonne « Réel » reste vide, à remplir au fil du mois.
 */
export function BudgetCategoryTable({
  category,
  lines,
  blankRowCount,
}: BudgetCategoryTableProps) {
  const total = categoryTotal(lines, category.id)

  return (
    <View style={TABLE_STYLES.table} wrap={false}>
      <BudgetTableHeader
        title={category.label}
        colorStyle={CATEGORY_HEADER_COLORS[category.id]}
      />
      {lines.map(line => (
        <BudgetTableRow
          key={line.id}
          label={line.label}
          planned={line.amount === null ? "" : formatAmount(line.amount)}
        />
      ))}
      {Array.from({ length: blankRowCount }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lignes vierges toutes identiques
        <BudgetTableRow key={i} />
      ))}
      <BudgetTableRow
        label="Total"
        planned={isTotalComplete(lines) ? formatAmount(total) : ""}
        style={TABLE_STYLES.totalRow}
      />
    </View>
  )
}
