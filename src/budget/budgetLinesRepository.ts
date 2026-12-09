// Lecture et écriture des lignes du budget dans Supabase (table
// `budget_lines`, voir supabase/budget_lines.sql).

import type { Month } from "../constants/months"
import { requireSupabase } from "../supabase/client"
import type { BudgetCategory, BudgetLine } from "./types"
import { type BudgetLineValues, duplicateLabelMessage } from "./validation"

const COLUMNS = "id, category, label, amount, months, created_at"

type BudgetLineRow = {
  id: string
  category: BudgetCategory
  label: string
  amount: number | null
  months: Month[] | null
  created_at: string
}

/** Code PostgreSQL d'une violation de contrainte unique (ici : poste déjà dans la rubrique). */
const UNIQUE_VIOLATION = "23505"

function toLine(row: BudgetLineRow): BudgetLine {
  return {
    id: row.id,
    category: row.category,
    label: row.label,
    // numeric : renvoyé en texte par certaines versions de l'API. Pas de
    // Number(null), qui donnerait 0 : un montant inconnu reste inconnu.
    amount: row.amount === null ? null : Number(row.amount),
    months: row.months,
    createdAt: row.created_at,
  }
}

function toError(
  error: { code: string; message: string },
  values?: { category: BudgetCategory; label: string },
): Error {
  if (error.code === UNIQUE_VIOLATION && values !== undefined) {
    return new Error(duplicateLabelMessage(values))
  }
  return new Error(`Erreur de la base de données : ${error.message}`)
}

/** Toutes les lignes du compte connecté (l'ordre d'affichage est fait par linesOf). */
export async function fetchBudgetLines(): Promise<BudgetLine[]> {
  const { data, error } = await requireSupabase()
    .from("budget_lines")
    .select(COLUMNS)
  if (error !== null) throw toError(error)
  return (data as BudgetLineRow[]).map(toLine)
}

/** Crée la ligne si elle est nouvelle (id null), sinon la met à jour. */
export async function saveBudgetLine(
  id: string | null,
  values: BudgetLineValues,
): Promise<BudgetLine> {
  const table = requireSupabase().from("budget_lines")
  const { data, error } =
    id === null
      ? await table.insert(values).select(COLUMNS).single()
      : await table.update(values).eq("id", id).select(COLUMNS).single()
  if (error !== null) throw toError(error, values)
  return toLine(data as BudgetLineRow)
}

/** Recrée une ligne supprimée telle qu'elle était (même id, même date d'ajout), pour « Annuler ». */
export async function restoreBudgetLine(line: BudgetLine): Promise<BudgetLine> {
  const { data, error } = await requireSupabase()
    .from("budget_lines")
    .insert({
      id: line.id,
      category: line.category,
      label: line.label,
      amount: line.amount,
      months: line.months,
      created_at: line.createdAt,
    })
    .select(COLUMNS)
    .single()
  if (error !== null) throw toError(error, line)
  return toLine(data as BudgetLineRow)
}

export async function deleteBudgetLine(id: string): Promise<void> {
  const { error } = await requireSupabase()
    .from("budget_lines")
    .delete()
    .eq("id", id)
  if (error !== null) throw toError(error)
}
