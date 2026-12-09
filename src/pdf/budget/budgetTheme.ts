// Tokens de style de la feuille de budget, et styles communs à ses tableaux
// (rubriques et bilan).

import { StyleSheet } from "@react-pdf/renderer"
import {
  CELADON,
  COTTON_ROSE,
  INK,
  INK_LIGHT,
  LEMON_CHIFFON,
  POWDER_PETAL,
  SKY_BLUE,
} from "../../colors"

export const BUDGET_FONT = "Carlito" // seule police du projet qui a l'espace fine insécable des montants (« 1 200 € ») et de la typographie française
export const PAGE_MARGIN = 40
// Hauteur d'une ligne de tableau : de quoi écrire un montant à la main dans la colonne « Réel ».
export const ROW_HEIGHT = 21
export const TABLE_MARGIN_BOTTOM = 14
export const TITLE_FONT_SIZE = 20
export const TITLE_LINE_HEIGHT = 1.2
export const TITLE_MARGIN_BOTTOM = 16
// Place prise par le titre en haut de la page, pour le calcul des lignes vierges (sheetLayout.ts).
export const TITLE_BLOCK_HEIGHT =
  TITLE_FONT_SIZE * TITLE_LINE_HEIGHT + TITLE_MARGIN_BOTTOM
const AMOUNT_COLUMN_WIDTH = 90
// Filets des tableaux, sous chaque ligne à remplir : INK_LIGHT reste visible à l'impression, contrairement à LINE.
const RULE_COLOR = INK_LIGHT
const RULE_WIDTH = 0.5

// Bandeau de titre de chaque rubrique : pastel de l'app, où le texte INK
// garde un contraste AAA (de 7,5:1 sur SKY_BLUE à 9,7:1 sur CELADON).
export const CATEGORY_HEADER_COLORS = StyleSheet.create({
  income: { backgroundColor: CELADON },
  fixed: { backgroundColor: COTTON_ROSE },
  variable: { backgroundColor: POWDER_PETAL },
  savings: { backgroundColor: SKY_BLUE },
})

export const TABLE_STYLES = StyleSheet.create({
  // Un tableau (une rubrique, ou le bilan), gardé d'un seul tenant sur la page.
  table: {
    marginBottom: TABLE_MARGIN_BOTTOM,
  },
  // Bandeau de titre du tableau : nom de la rubrique, puis « Prévu » et « Réel ».
  header: {
    flexDirection: "row",
    minHeight: ROW_HEIGHT,
    fontWeight: "bold",
  },
  // Bandeau du bilan (les rubriques ont le leur, dans CATEGORY_HEADER_COLORS).
  summaryHeader: {
    backgroundColor: LEMON_CHIFFON, // INK à 10,6:1 dessus
  },
  // Une ligne : un poste, une ligne vierge, ou un total du bilan.
  row: {
    flexDirection: "row",
    minHeight: ROW_HEIGHT,
    borderBottomWidth: RULE_WIDTH,
    borderBottomColor: RULE_COLOR,
  },
  // Dernière ligne d'un tableau (total de la rubrique, solde du bilan), séparée des autres par un filet plein.
  totalRow: {
    flexDirection: "row",
    minHeight: ROW_HEIGHT,
    borderTopWidth: 1,
    borderTopColor: INK,
    fontWeight: "bold",
  },
  // Colonne du libellé du poste, qui prend la place restante.
  labelCell: {
    flexGrow: 1,
    flexBasis: 0,
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  // Libellé du poste : une seule ligne, la hauteur de la feuille étant calculée ligne à ligne (sheetLayout.ts).
  labelText: {
    maxLines: 1,
    textOverflow: "ellipsis",
  },
  // Colonnes « Prévu » et « Réel ».
  amountCell: {
    width: AMOUNT_COLUMN_WIDTH,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 6,
    borderLeftWidth: RULE_WIDTH,
    borderLeftColor: RULE_COLOR,
  },
})
