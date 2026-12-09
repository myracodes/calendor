import { useEffect, useState } from "react"
import { isSupabaseConfigured } from "../supabase/client"
import {
  deleteBudgetLine,
  fetchBudgetLines,
  restoreBudgetLine,
  saveBudgetLine,
} from "./budgetLinesRepository"
import type { BudgetLine, BudgetLineDraft } from "./types"
import {
  type BudgetLineValues,
  duplicateLabelMessage,
  hasDuplicateLabel,
  parseBudgetLineDraft,
} from "./validation"

/** La ligne gardée en mémoire seulement : nouvelle (id et date d'ajout créés ici), ou modifiée. */
function inMemoryLine(
  id: string | null,
  values: BudgetLineValues,
  lines: BudgetLine[],
): BudgetLine {
  const existing = lines.find(line => line.id === id)
  return {
    id: existing?.id ?? crypto.randomUUID(),
    createdAt: existing?.createdAt ?? new Date().toISOString(),
    ...values,
  }
}

/**
 * Les lignes du budget du compte connecté, chargées au montage, et les
 * actions pour les modifier : la liste locale n'est mise à jour qu'une fois
 * la base d'accord.
 *
 * La feuille imprimable ne dépend pas de la base : sans Supabase (dev sans
 * .env.local) ou si le chargement échoue, les lignes ne sont gardées qu'en
 * mémoire, le temps de la visite (`savedInDatabase` faux), et la page reste
 * utilisable.
 */
export function useBudgetLines() {
  const [lines, setLines] = useState<BudgetLine[]>([])
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [loadError, setLoadError] = useState<string | null>(null)
  // Après un échec de chargement, écrire en base risquerait de doubler des
  // lignes qu'on ne voit pas : on reste en mémoire.
  const savedInDatabase = isSupabaseConfigured && loadError === null

  useEffect(() => {
    if (!isSupabaseConfigured) return
    // Ignore une réponse arrivée après le démontage (ex. changement de page).
    let cancelled = false
    fetchBudgetLines()
      .then(list => {
        if (!cancelled) setLines(list)
      })
      .catch((error: Error) => {
        if (!cancelled) setLoadError(error.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  function put(saved: BudgetLine) {
    setLines(previous => [
      ...previous.filter(line => line.id !== saved.id),
      saved,
    ])
  }

  async function save(draft: BudgetLineDraft): Promise<BudgetLine> {
    const values = parseBudgetLineDraft(draft)
    // Le bouton d'enregistrement reste grisé tant que la saisie n'est pas valide.
    if (values === null) throw new Error("Saisie incomplète.")
    // Vérifié ici aussi en mémoire seule, où aucune contrainte de la base ne l'attrape.
    if (hasDuplicateLabel(lines, values, draft.id)) {
      throw new Error(duplicateLabelMessage(values))
    }
    const saved = savedInDatabase
      ? await saveBudgetLine(draft.id, values)
      : inMemoryLine(draft.id, values, lines)
    put(saved)
    return saved
  }

  async function remove(id: string): Promise<void> {
    if (savedInDatabase) await deleteBudgetLine(id)
    setLines(previous => previous.filter(line => line.id !== id))
  }

  /** Remet une ligne supprimée, à sa place dans sa rubrique. */
  async function restore(line: BudgetLine): Promise<void> {
    put(savedInDatabase ? await restoreBudgetLine(line) : line)
  }

  return { lines, loading, loadError, savedInDatabase, save, remove, restore }
}

/** Les lignes du budget et leurs actions, partagées par les composants de la page. */
export type BudgetLines = ReturnType<typeof useBudgetLines>
