// Changement du mot de passe du compte connecté : après un lien de
// réinitialisation (écran de connexion), ou depuis les Réglages.

import { requireSupabase } from "../supabase/client"

/** Enregistre le nouveau mot de passe du compte connecté. Rejetée avec un message à afficher. */
export async function saveNewPassword(password: string): Promise<void> {
  const { error } = await requireSupabase().auth.updateUser({ password })
  if (error) throw new Error(newPasswordErrorMessage(error.code))
}

/**
 * Remplace le mot de passe après avoir vérifié l'actuel : une session restée
 * ouverte sur un appareil ne suffit pas à le changer. La vérification passe
 * par une reconnexion avec le mot de passe actuel, car le paramètre
 * current_password d'updateUser n'est contrôlé que si l'option correspondante
 * est activée côté Supabase. Rejetée avec un message à afficher.
 */
export async function changePassword(
  email: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  const { error } = await requireSupabase().auth.signInWithPassword({
    email,
    password: currentPassword,
  })
  if (error) throw new Error(currentPasswordErrorMessage(error.code))
  await saveNewPassword(newPassword)
}

function currentPasswordErrorMessage(code: string | undefined): string {
  switch (code) {
    case "invalid_credentials":
      return "Mot de passe actuel incorrect."
    case "over_request_rate_limit":
      return "Trop de tentatives récemment : réessaie un peu plus tard."
    default:
      return "Le mot de passe actuel n'a pas pu être vérifié : réessaie."
  }
}

function newPasswordErrorMessage(code: string | undefined): string {
  switch (code) {
    case "same_password":
      return "C'est déjà le mot de passe actuel : choisis-en un autre."
    case "weak_password":
      return "Mot de passe trop faible : choisis-en un plus long."
    default:
      return "Le mot de passe n'a pas pu être enregistré : réessaie."
  }
}
