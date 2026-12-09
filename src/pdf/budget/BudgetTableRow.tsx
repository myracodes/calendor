import { Text, View } from "@react-pdf/renderer"
import type { ComponentProps } from "react"
import { TABLE_STYLES } from "./budgetTheme"

interface BudgetTableRowProps {
  /** Libellé du poste ; vide pour une ligne à remplir à la main. */
  label?: string
  /** Montant prévu, déjà formaté ; vide quand il n'y en a pas. */
  planned?: string
  /** Style de la ligne : une ligne ordinaire par défaut. */
  style?: ComponentProps<typeof View>["style"]
}

/** Une ligne d'un tableau de la feuille : le libellé, le prévu, et la colonne « Réel », toujours laissée vide pour l'écrire à la main. */
export function BudgetTableRow({
  label = "",
  planned = "",
  style = TABLE_STYLES.row,
}: BudgetTableRowProps) {
  return (
    <View style={style}>
      <View style={TABLE_STYLES.labelCell}>
        <Text style={TABLE_STYLES.labelText}>{label}</Text>
      </View>
      <View style={TABLE_STYLES.amountCell}>
        <Text>{planned}</Text>
      </View>
      <View style={TABLE_STYLES.amountCell} />
    </View>
  )
}
