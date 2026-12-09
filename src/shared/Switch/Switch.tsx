import "./Switch.css"

interface SwitchProps {
  /** Libellé affiché à côté de l'interrupteur (il nomme aussi l'interrupteur pour les lecteurs d'écran). */
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

/** Interrupteur on/off, pour activer ou désactiver un champ ou une option voisine. */
export function Switch({ label, checked, onChange }: SwitchProps) {
  return (
    <label className="switch">
      {label}
      {/* Une vraie case à cocher, redessinée en interrupteur : clavier et état gérés par le navigateur. */}
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
      />
    </label>
  )
}
