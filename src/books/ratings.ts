import type { BookRating } from "./types"

/** Emoji affiché à côté du titre, et ce qu'il veut dire (libellé du choix, lu par les lecteurs d'écran). */
export interface BookRatingDisplay {
  emoji: string
  label: string
}

export const BOOK_RATINGS: Record<BookRating, BookRatingDisplay> = {
  good: { emoji: "❤️", label: "Aimé" },
  neutral: { emoji: "😐", label: "Mitigé" },
  bad: { emoji: "👎", label: "Pas aimé" },
}

/** Les notes dans l'ordre des choix du formulaire. */
export const BOOK_RATING_ORDER: BookRating[] = ["good", "neutral", "bad"]
