import { sendPasswordResetLink } from "../../../../auth/passwordResetLink"
import type { useToast } from "../../../../shared/Toast/useToast"
import { useInlineAction } from "../../../../shared/useInlineAction"
import "./PasswordResetLinkButton.css"

interface PasswordResetLinkButtonProps {
  /** Email du compte connecté, où le lien est envoyé. */
  email: string
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * Mot de passe actuel oublié : envoie à l'email du compte un lien qui ouvre
 * l'app sur le choix d'un nouveau mot de passe.
 */
export function PasswordResetLinkButton({
  email,
  showToast,
}: PasswordResetLinkButtonProps) {
  const { busy, run } = useInlineAction(showToast)

  function sendLink() {
    run(async () => {
      await sendPasswordResetLink(email)
      showToast(
        "success",
        `Lien envoyé à ${email} : il permet de choisir un nouveau mot de passe.`,
      )
    })
  }

  return (
    <button
      type="button"
      className="btn-link password-reset-link-button"
      disabled={busy}
      onClick={sendLink}
    >
      {busy ? "Envoi du lien…" : "Mot de passe actuel oublié ?"}
    </button>
  )
}
