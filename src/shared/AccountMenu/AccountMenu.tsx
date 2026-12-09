import { NavLink } from "react-router-dom"
import settingsIcon from "../../assets/icons/settings.svg"
import { accountLabel } from "../../auth/displayName"
import { useAuth } from "../../auth/useAuth"
import { SETTINGS_PATH } from "../../settings/settingsPath"
import { requireSupabase } from "../../supabase/client"
import "./AccountMenu.css"

/**
 * Zone du compte dans l'en-tête, à côté du titre de l'app : le nom de la
 * personne connectée, qui ouvre les Réglages, puis la déconnexion.
 */
export function AccountMenu() {
  // Session absente = Supabase non configuré ou personne de connectée :
  // dans les deux cas, ni compte ni déconnexion.
  const { session } = useAuth()
  if (session === null) return null

  const label = accountLabel(session.user)

  return (
    <div className="account-menu">
      <NavLink
        to={SETTINGS_PATH}
        className="account-menu-item account-menu-settings"
        aria-label={`Réglages (${label})`}
        title="Réglages"
      >
        {/* alt vide : le lien porte déjà le libellé (aria-label). */}
        <img src={settingsIcon} alt="" />
        <span className="account-menu-name">{label}</span>
      </NavLink>
      <button
        type="button"
        className="account-menu-item account-menu-logout"
        onClick={() => requireSupabase().auth.signOut()}
      >
        Déconnexion
      </button>
    </div>
  )
}
