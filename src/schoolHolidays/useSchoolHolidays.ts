import { useEffect, useState } from "react"
import { fetchSchoolHolidays } from "./fetchSchoolHolidays"
import type { SchoolHoliday } from "./types"
import type { SchoolZone } from "./zones"

interface SchoolHolidaysState {
  holidays: SchoolHoliday[]
  loading: boolean
  /** Message de l'échec du dernier chargement, à afficher dans une Alert ; null sinon. */
  loadError: string | null
}

/**
 * Les vacances d'une zone sur la période du `from` au `to` (ISO, inclus),
 * rechargées quand la période ou la zone change. `range` null : rien à
 * charger (vacances non demandées), la liste reste vide. Pendant un
 * rechargement, les vacances déjà chargées restent affichées.
 */
export function useSchoolHolidays(
  range: { from: string; to: string } | null,
  zone: SchoolZone,
): SchoolHolidaysState {
  const [state, setState] = useState<SchoolHolidaysState>({
    holidays: [],
    loading: false,
    loadError: null,
  })
  const from = range?.from ?? null
  const to = range?.to ?? null

  useEffect(() => {
    if (from === null || to === null) {
      setState({ holidays: [], loading: false, loadError: null })
      return
    }
    // Ignore une réponse arrivée après un changement de période ou le démontage.
    let cancelled = false
    setState(previous => ({ ...previous, loading: true }))
    fetchSchoolHolidays(zone, from, to)
      .then(holidays => ({ holidays, loading: false, loadError: null }))
      .catch((error: Error) => ({
        holidays: [],
        loading: false,
        loadError: error.message,
      }))
      .then(next => {
        if (!cancelled) setState(next)
      })
    return () => {
      cancelled = true
    }
  }, [from, to, zone])

  return state
}
