import { type SubmitEvent, useState } from "react"
import { saveNewPassword } from "../../../../auth/password"
import { useAuth } from "../../../../auth/useAuth"
import { PasswordInput } from "../../../../shared/PasswordInput/PasswordInput"

/**
 * Choix du nouveau mot de passe, après un clic sur le lien de réinitialisation
 * reçu par email. Ce lien a déjà ouvert une session : il ne reste qu'à
 * enregistrer le mot de passe pour entrer dans l'app.
 */
export function NewPasswordForm({ accountEmail }: { accountEmail: string }) {
  const { finishPasswordRecovery } = useAuth()
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function savePassword(e: SubmitEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await saveNewPassword(password)
      finishPasswordRecovery()
    } catch (caught) {
      setError((caught as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <h2>Nouveau mot de passe</h2>
      <form className="login-form" onSubmit={savePassword}>
        {/* Lecture seule : rappelle le compte concerné, et permet au
            gestionnaire de mots de passe d'y associer le nouveau. */}
        <label>
          Compte
          <input
            type="email"
            value={accountEmail}
            autoComplete="username"
            readOnly
          />
        </label>
        <label>
          Mot de passe
          <PasswordInput
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
          />
        </label>
        {error !== null && <p className="login-error">{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? "Enregistrement…" : "Enregistrer"}
        </button>
      </form>
    </>
  )
}
