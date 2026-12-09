// Nom d'utilisatrice de la personne connectée, affiché dans l'en-tête et
// modifiable dans les Réglages. Rangé dans les métadonnées du compte Supabase
// (colonne raw_user_meta_data d'auth.users, clé display_name) : pas de table
// à créer. Chaque compte peut écrire ses propres métadonnées : elles ne servent
// qu'à l'affichage, jamais à décider d'un accès.

import type { User } from "@supabase/supabase-js"
import { requireSupabase } from "../supabase/client"

export const DISPLAY_NAME_MAX_LENGTH = 40

/** Le nom d'utilisatrice choisi, ou null s'il n'y en a pas. */
export function displayNameOf(user: User): string | null {
  const displayName: unknown = user.user_metadata.display_name
  if (typeof displayName !== "string") return null
  const trimmed = displayName.trim()
  return trimmed === "" ? null : trimmed
}

/** Le nom à afficher pour le compte : son nom d'utilisatrice, à défaut son email. */
export function accountLabel(user: User): string {
  return displayNameOf(user) ?? user.email ?? ""
}

/**
 * Enregistre le nom d'utilisatrice ; un nom vide le retire (l'email s'affiche
 * alors à sa place). Le SDK met la session à jour : l'en-tête suit tout seul.
 * Rejetée avec un message à afficher.
 */
export async function saveDisplayName(displayName: string): Promise<void> {
  const trimmed = displayName.trim()
  const { error } = await requireSupabase().auth.updateUser({
    data: { display_name: trimmed === "" ? null : trimmed },
  })
  if (error) {
    throw new Error(
      "Le nom d'utilisatrice n'a pas pu être enregistré : réessaie.",
    )
  }
}
