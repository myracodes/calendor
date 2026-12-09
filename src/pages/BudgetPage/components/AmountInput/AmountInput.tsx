import type { Ref } from "react"
import { isInvalidAmount } from "../../../../budget/amount"
import "./AmountInput.css"

interface AmountInputProps {
  value: string
  onChange: (value: string) => void
  /** Nom du champ pour les lecteurs d'écran : il n'a pas de libellé visible (cellule d'un tableau, nommée par sa colonne). */
  label: string
  /** Id du formulaire du champ quand il n'est pas à l'intérieur : cellule d'un tableau, qu'un <form> ne peut pas englober. */
  form?: string
  ref?: Ref<HTMLInputElement>
}

/**
 * Champ d'un montant en euros, suivi d'un « € » fixe, qu'on peut laisser vide
 * (montant pas encore connu, à remplir plus tard). En texte plutôt qu'en
 * nombre : un champ nombre refuse « 12,50 » sans le dire dans certains
 * navigateurs, et ses flèches avancent d'un centime. Un texte qui n'est pas un
 * montant est signalé dès la saisie.
 */
export function AmountInput({
  value,
  onChange,
  label,
  form,
  ref,
}: AmountInputProps) {
  return (
    <span className="amount-input">
      <input
        ref={ref}
        type="text"
        // Taille small : le champ ne sert que dans les lignes des tableaux du
        // budget, à côté des boutons-icônes small.
        className="input--small"
        inputMode="decimal"
        autoComplete="off"
        form={form}
        aria-label={label}
        aria-invalid={isInvalidAmount(value)}
        placeholder="facultatif"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      <span aria-hidden="true">€</span>
    </span>
  )
}
