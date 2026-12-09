import { Text, View } from "@react-pdf/renderer"
import { TABLE_STYLES } from "./budgetTheme"

interface BudgetTableHeaderProps {
  /** Nom du tableau : la rubrique, ou « Bilan ». */
  title: string
  /** Couleur du bandeau. */
  colorStyle: { backgroundColor: string }
}

/** Bandeau de titre d'un tableau de la feuille : son nom, puis les colonnes « Prévu » et « Réel ». */
export function BudgetTableHeader({
  title,
  colorStyle,
}: BudgetTableHeaderProps) {
  return (
    <View style={[TABLE_STYLES.header, colorStyle]}>
      <View style={TABLE_STYLES.labelCell}>
        <Text>{title}</Text>
      </View>
      <View style={TABLE_STYLES.amountCell}>
        <Text>Prévu</Text>
      </View>
      <View style={TABLE_STYLES.amountCell}>
        <Text>Réel</Text>
      </View>
    </View>
  )
}
