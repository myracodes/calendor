import { useState } from "react"
import { changePassword } from "../../../../auth/password"
import { EntryForm } from "../../../../shared/EntryForm/EntryForm"
import { PasswordInput } from "../../../../shared/PasswordInput/PasswordInput"
import type { useToast } from "../../../../shared/Toast/useToast"

interface ChangePasswordFormProps {
  /** Email du compte connecté, avec lequel le mot de passe actuel est vérifié. */
  email: string
  showToast: ReturnType<typeof useToast>["showToast"]
}

/** Changement du mot de passe : l'actuel, pour le vérifier, puis le nouveau. */
export function ChangePasswordForm({
  email,
  showToast,
}: ChangePasswordFormProps) {
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")

  async function submit() {
    await changePassword(email, currentPassword, newPassword)
    setCurrentPassword("")
    setNewPassword("")
    showToast("success", "Mot de passe modifié.")
  }

  return (
    <EntryForm
      submitLabel="Changer le mot de passe"
      canSubmit={currentPassword !== "" && newPassword !== ""}
      onSubmit={submit}
    >
      {/* Caché : dit au gestionnaire de mots de passe à quel compte associer
          le nouveau. */}
      <input
        type="email"
        value={email}
        autoComplete="username"
        readOnly
        hidden
      />
      <label>
        Mot de passe actuel
        <PasswordInput
          value={currentPassword}
          onChange={setCurrentPassword}
          autoComplete="current-password"
        />
      </label>
      <label>
        Nouveau mot de passe
        <PasswordInput
          value={newPassword}
          onChange={setNewPassword}
          autoComplete="new-password"
        />
      </label>
    </EntryForm>
  )
}
