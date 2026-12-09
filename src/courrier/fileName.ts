// Nom du fichier PDF d'un courrier.

/** Accents posés en caractères combinants par `normalize("NFD")` (é → e + ´). */
const COMBINING_ACCENTS = /[̀-ͯ]/g

/**
 * Passe un texte en nom de fichier sans caractère spécial :
 * "Relance : cœur à régler !" → "relance-coeur-a-regler".
 * Minuscules, accents retirés, et toute suite d'espaces ou de ponctuation
 * remplacée par un tiret, ce qui couvre aussi les caractères interdits dans
 * un nom de fichier (/ \ : * ? " < > |). Chaîne vide s'il ne reste aucune
 * lettre ni chiffre.
 */
function toFileSlug(text: string): string {
  return (
    text
      .toLowerCase()
      // Ligatures que NFD ne décompose pas.
      .replace(/œ/g, "oe")
      .replace(/æ/g, "ae")
      .normalize("NFD")
      .replace(COMBINING_ACCENTS, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  )
}

/**
 * Nom saisi dans le champ, nettoyé et sans extension (".pdf" tapé à la main
 * est retiré) ; chaîne vide s'il n'en reste rien.
 */
export function cleanCourrierFileName(name: string): string {
  return toFileSlug(name.trim().replace(/\.pdf$/i, ""))
}

/**
 * Nom par défaut, sans extension, tiré de l'objet du courrier :
 * "relance-pour-un-remboursement", ou "courrier" sans objet.
 */
export function defaultCourrierFileName(objet: string): string {
  const slug = toFileSlug(objet)
  return slug === "" ? "courrier" : slug
}

/**
 * Nom du fichier PDF à télécharger : celui saisi, nettoyé, s'il en reste
 * quelque chose, sinon le nom par défaut.
 */
export function courrierFileName(customName: string, objet: string): string {
  const name = cleanCourrierFileName(customName)
  return `${name === "" ? defaultCourrierFileName(objet) : name}.pdf`
}
