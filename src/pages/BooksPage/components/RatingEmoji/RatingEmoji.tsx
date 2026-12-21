import { BOOK_RATINGS } from "../../../../books/ratings"
import type { BookRating } from "../../../../books/types"
import "./RatingEmoji.css"

interface RatingEmojiProps {
  rating: BookRating | null
}

/** La note d'un livre ou d'une série, en emoji à côté de son titre ; rien sans note. */
export function RatingEmoji({ rating }: RatingEmojiProps) {
  if (rating === null) return null
  const { emoji, label } = BOOK_RATINGS[rating]
  return (
    <span className="rating-emoji" role="img" aria-label={label} title={label}>
      {emoji}
    </span>
  )
}
