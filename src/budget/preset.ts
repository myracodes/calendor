// Le preset du budget : les postes courants, proposés en suggestions sous
// chaque rubrique de la page Budget. Un clic remplit la ligne d'ajout (il ne
// reste qu'à taper le montant) ; une suggestion disparaît dès que la rubrique
// a un poste du même nom.
//
// C'est ici — et seulement ici — qu'on décide des postes proposés : en
// ajouter, en retirer, ou les renommer comme on les écrit sur sa feuille.
// `months` règle les postes ponctuels : les mois où ils tombent, ou une liste
// vide pour un poste qui ne tombe que certains mois, à cocher selon le cas
// (un rattrapage dont le mois varie). Sans `months` : chaque mois.

import { MONTH, type Month } from "../constants/months"
import type { BudgetCategory } from "./types"

export interface BudgetSuggestion {
  label: string
  months?: Month[]
}

/** Taxe foncière mensualisée : dix prélèvements, de janvier à octobre. */
const JANUARY_TO_OCTOBER: Month[] = [
  MONTH.JANVIER,
  MONTH.FÉVRIER,
  MONTH.MARS,
  MONTH.AVRIL,
  MONTH.MAI,
  MONTH.JUIN,
  MONTH.JUILLET,
  MONTH.AOÛT,
  MONTH.SEPTEMBRE,
  MONTH.OCTOBRE,
]

export const BUDGET_PRESET: Record<BudgetCategory, BudgetSuggestion[]> = {
  income: [
    { label: "Salaire" },
    { label: "Allocations" },
    { label: "Prime de fin d'année", months: [MONTH.DÉCEMBRE] },
  ],
  fixed: [
    { label: "Loyer" },
    { label: "Électricité" },
    { label: "Internet" },
    { label: "Téléphone" },
    { label: "Assurance habitation" },
    { label: "Mutuelle" },
    { label: "Transports" },
    { label: "Abonnements" },
    { label: "Taxe foncière", months: JANUARY_TO_OCTOBER },
    { label: "Régularisation des charges", months: [] },
  ],
  variable: [
    { label: "Courses" },
    { label: "Carburant" },
    { label: "Restaurants" },
    { label: "Loisirs" },
    { label: "Vêtements" },
    { label: "Santé" },
    { label: "Cadeaux de Noël", months: [MONTH.DÉCEMBRE] },
  ],
  savings: [
    { label: "Livret A" },
    { label: "Épargne de précaution" },
    { label: "Assurance vie" },
    { label: "PEA" },
    { label: "Provision vacances" },
    { label: "Provision impôts et rattrapages" },
  ],
}
