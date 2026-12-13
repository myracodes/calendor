// Zone de vacances scolaires du compte connecté, choisie dans les Réglages.
// Rangée dans les métadonnées du compte Supabase (clé school_zone), comme le
// nom d'utilisatrice (src/auth/displayName.ts) : pas de table à créer.

import type { User } from "@supabase/supabase-js"
import { requireSupabase } from "../supabase/client"
import { DEFAULT_SCHOOL_ZONE, isSchoolZone, type SchoolZone } from "./zones"

/** La zone choisie par le compte ; la zone par défaut sans compte ou sans choix. */
export function schoolZoneOf(user: User | null): SchoolZone {
  const zone: unknown = user?.user_metadata.school_zone
  return isSchoolZone(zone) ? zone : DEFAULT_SCHOOL_ZONE
}

/**
 * Enregistre la zone du compte. Le SDK met la session à jour : les pages qui
 * la lisent suivent toutes seules. Rejetée avec un message à afficher.
 */
export async function saveSchoolZone(zone: SchoolZone): Promise<void> {
  const { error } = await requireSupabase().auth.updateUser({
    data: { school_zone: zone },
  })
  if (error) {
    throw new Error("La zone n'a pas pu être enregistrée : réessaie.")
  }
}
