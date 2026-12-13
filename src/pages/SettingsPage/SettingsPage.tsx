import type { Session } from "@supabase/supabase-js"
import { useAuth } from "../../auth/useAuth"
import { Accordion } from "../../shared/Accordion/Accordion"
import { Alert } from "../../shared/Alert/Alert"
import { Card } from "../../shared/Card/Card"
import { useToast } from "../../shared/Toast/useToast"
import { isSupabaseConfigured } from "../../supabase/client"
import { ChangePasswordForm } from "./components/ChangePasswordForm/ChangePasswordForm"
import { DisplayNameForm } from "./components/DisplayNameForm/DisplayNameForm"
import { PasswordResetLinkButton } from "./components/PasswordResetLinkButton/PasswordResetLinkButton"
import { SchoolZoneSelect } from "./components/SchoolZoneSelect/SchoolZoneSelect"

export function SettingsPage() {
  const { session } = useAuth()

  // Les réglages du compte vivent dans Supabase : sans lui, pas de verrou ni
  // de session, donc pas de compte à régler.
  if (!isSupabaseConfigured || session === null) {
    return (
      <Alert variantColor="danger" title="Base de données non configurée">
        Renseigner VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY (voir
        .env.example).
      </Alert>
    )
  }

  return <AccountCard session={session} />
}

// Le nom d'utilisatrice, la zone des vacances scolaires, puis le changement
// du mot de passe, replié.
function AccountCard({ session }: { session: Session }) {
  const { toast, showToast } = useToast()
  const email = session.user.email ?? ""

  return (
    <Card variantColor="sky">
      <h2>Compte</h2>
      <p className="hint">Email de connexion : {email}</p>
      <DisplayNameForm user={session.user} showToast={showToast} />
      <SchoolZoneSelect user={session.user} showToast={showToast} />
      <Accordion title="Changer le mot de passe">
        <ChangePasswordForm email={email} showToast={showToast} />
        <PasswordResetLinkButton email={email} showToast={showToast} />
      </Accordion>
      {toast}
    </Card>
  )
}
