import type { Recommendation } from "../recommendations/types"

/** Chemin de la page Livres, ouverte depuis la navbar ou depuis une reco de livre. */
export const BOOKS_PATH = "/books"

/** État de navigation vers la page Livres, quand on commence un livre recommandé. */
export interface BooksPageState {
  recommendation: Recommendation
}
