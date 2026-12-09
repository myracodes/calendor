// Envoi par email d'un lien de réinitialisation du mot de passe : depuis
// l'écran de connexion (mot de passe oublié) ou depuis les Réglages. Le lien
// ouvre l'app sur le choix du nouveau mot de passe (emailLink.ts).

import { requireSupabase } from "../supabase/client"

/** Envoie le lien à l'email donné. Rejetée avec un message à afficher, qui ne dit pas si l'email a un compte. */
export async function sendPasswordResetLink(email: string): Promise<void> {
  const { error } = await requireSupabase().auth.resetPasswordForEmail(email, {
    // Le lien de l'email ramène sur l'app qui l'a demandé (en local ou en
    // ligne) si cette adresse est autorisée dans Supabase, sinon sur
    // l'adresse du site (docs/ADD_USER.md).
    redirectTo: new URL(import.meta.env.BASE_URL, window.location.origin).href,
  })
  if (error) throw new Error(resetLinkErrorMessage(error.code))
}

function resetLinkErrorMessage(code: string | undefined): string {
  if (
    code === "over_email_send_rate_limit" ||
    code === "over_request_rate_limit"
  ) {
    return "Trop d'emails demandés récemment : réessaie un peu plus tard."
  }
  return "L'email n'a pas pu être envoyé : vérifie l'adresse, ou réessaie plus tard."
}
