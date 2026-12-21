import { useId } from "react"
import { BOOK_RATING_ORDER, BOOK_RATINGS } from "../../../../books/ratings"
import type { BookRating } from "../../../../books/types"
import "./RatingField.css"

interface RatingFieldProps {
  rating: BookRating | null
  onChange: (rating: BookRating | null) => void
}

/** Choix de la note : aucune, aimé, mitigé ou pas aimé. */
export function RatingField({ rating, onChange }: RatingFieldProps) {
  // Un éditeur peut être ouvert dans chaque onglet : le nom du groupe doit être unique.
  const name = useId()

  return (
    <fieldset className="rating-field">
      <legend>Note</legend>
      <label className="checkbox-option">
        <input
          type="radio"
          name={name}
          checked={rating === null}
          onChange={() => onChange(null)}
        />
        Pas de note
      </label>
      {BOOK_RATING_ORDER.map(option => (
        <label key={option} className="checkbox-option">
          <input
            type="radio"
            name={name}
            checked={rating === option}
            onChange={() => onChange(option)}
          />
          <span aria-hidden="true">{BOOK_RATINGS[option].emoji}</span>
          {BOOK_RATINGS[option].label}
        </label>
      ))}
    </fieldset>
  )
}
