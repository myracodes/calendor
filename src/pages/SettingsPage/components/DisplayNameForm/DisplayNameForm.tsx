import type { User } from "@supabase/supabase-js"
import { useState } from "react"
import {
  DISPLAY_NAME_MAX_LENGTH,
  displayNameOf,
  saveDisplayName,
} from "../../../../auth/displayName"
import { InlineEntryForm } from "../../../../shared/InlineEntryForm/InlineEntryForm"
import type { useToast } from "../../../../shared/Toast/useToast"

interface DisplayNameFormProps {
  user: User
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * Le nom d'utilisatrice affiché dans l'en-tête, en une ligne : le champ, puis
 * la coche. Vidé, il laisse l'email s'afficher à sa place.
 */
export function DisplayNameForm({ user, showToast }: DisplayNameFormProps) {
  const savedName = displayNameOf(user) ?? ""
  const [draft, setDraft] = useState(savedName)
  const trimmedDraft = draft.trim()

  async function save() {
    await saveDisplayName(trimmedDraft)
    setDraft(trimmedDraft)
    showToast(
      "success",
      trimmedDraft === ""
        ? "Nom d'utilisatrice retiré : l'email s'affiche à sa place."
        : "Nom d'utilisatrice enregistré.",
    )
  }

  return (
    <InlineEntryForm
      saveLabel="Enregistrer le nom d'utilisatrice"
      canSave={trimmedDraft !== savedName}
      onSave={save}
      showToast={showToast}
      fullWidthField
    >
      <label>
        Nom d'utilisatrice
        {/* L'email en exemple : c'est lui qui s'affiche tant qu'il n'y a pas de nom. */}
        <input
          type="text"
          value={draft}
          maxLength={DISPLAY_NAME_MAX_LENGTH}
          autoComplete="nickname"
          placeholder={user.email}
          onChange={e => setDraft(e.target.value)}
        />
      </label>
    </InlineEntryForm>
  )
}
