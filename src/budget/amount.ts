/** Plus grand montant enregistrable : la colonne amount est en numeric(9, 2). */
export const MAX_AMOUNT = 9_999_999.99

/** Arrondi au centime. */
export function roundToCent(value: number): number {
  return Math.round(value * 100) / 100
}

/**
 * Le montant saisi, en euros arrondis au centime (« 1 200,50 », « 1200.5 »,
 * « 850 € ») ; null si le texte est vide ou n'est pas un montant possible.
 */
export function parseAmount(text: string): number | null {
  const normalized = text.replace(/[\s€]/g, "").replace(",", ".")
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null
  const value = Number(normalized)
  if (value <= 0 || value > MAX_AMOUNT) return null
  return roundToCent(value)
}

/** Vrai si le champ contient quelque chose qui n'est pas un montant : à signaler pendant la saisie. */
export function isInvalidAmount(text: string): boolean {
  return text.trim() !== "" && parseAmount(text) === null
}

/**
 * Le montant d'un champ facultatif : null s'il est vide (montant pas encore
 * connu), NaN si le texte n'est pas un montant.
 */
export function parseOptionalAmount(text: string): number | null {
  if (text.trim() === "") return null
  return parseAmount(text) ?? Number.NaN
}

const EUROS = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
})

/** « 850,00 € », « 12,99 € » : toujours les centimes, pour que les chiffres s'alignent en colonne. */
export function formatAmount(value: number): string {
  return EUROS.format(value)
}

const PERCENT = new Intl.NumberFormat("fr-FR", {
  style: "percent",
  maximumFractionDigits: 0,
})

/** « 42 % » : une part des revenus. */
export function formatShare(share: number): string {
  return PERCENT.format(share)
}
