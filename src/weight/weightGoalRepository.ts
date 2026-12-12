// Lecture et écriture de l'objectif de poids et de la date de comparaison dans
// Supabase (table `weight_goals`, voir supabase/weight_goals.sql).

import { requireSupabase } from "../supabase/client"
import type { WeightGoal } from "./types"

const COLUMNS = "target_kg, start_on"

type WeightGoalRow = {
  target_kg: number | null
  start_on: string | null
}

function toError(error: { message: string }): Error {
  return new Error(`Erreur de la base de données : ${error.message}`)
}

function toGoal(row: WeightGoalRow | null): WeightGoal {
  return {
    targetKg: row?.target_kg ?? null,
    startOn: row?.start_on ?? null,
  }
}

/** Les seules colonnes que touche la modification : le upsert garde les autres telles quelles. */
function toColumns(changes: Partial<WeightGoal>): Partial<WeightGoalRow> {
  const columns: Partial<WeightGoalRow> = {}
  if (changes.targetKg !== undefined) columns.target_kg = changes.targetKg
  if (changes.startOn !== undefined) columns.start_on = changes.startOn
  return columns
}

/** L'objectif et la date de comparaison du compte connecté ; tous deux null s'il n'en a pas. */
export async function fetchWeightGoal(): Promise<WeightGoal> {
  const { data, error } = await requireSupabase()
    .from("weight_goals")
    .select(COLUMNS)
    .maybeSingle()
  if (error !== null) throw toError(error)
  return toGoal(data as WeightGoalRow | null)
}

/**
 * Enregistre l'objectif ou la date de comparaison du compte connecté (null la
 * retire), sans toucher à l'autre. La ligne du compte est créée au premier
 * enregistrement, puis mise à jour : user_id, rempli par la base, sert de clé
 * au upsert.
 */
export async function saveWeightGoal(
  changes: Partial<WeightGoal>,
): Promise<WeightGoal> {
  const { data, error } = await requireSupabase()
    .from("weight_goals")
    .upsert(toColumns(changes), { onConflict: "user_id" })
    .select(COLUMNS)
    .single()
  if (error !== null) throw toError(error)
  return toGoal(data as WeightGoalRow)
}
