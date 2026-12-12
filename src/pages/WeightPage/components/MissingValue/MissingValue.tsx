interface MissingValueProps {
  /** Ce que dit le tiret aux lecteurs d'écran (« Non mesuré »). */
  label: string
}

/** Une valeur absente d'un tableau : un tiret à l'écran, des mots pour les lecteurs d'écran. */
export function MissingValue({ label }: MissingValueProps) {
  return (
    <>
      <span aria-hidden="true">—</span>
      <span className="sr-only">{label}</span>
    </>
  )
}
