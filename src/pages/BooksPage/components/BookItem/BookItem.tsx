import checkIcon from "../../../../assets/icons/check.svg"
import pencilIcon from "../../../../assets/icons/pencil.svg"
import { formatAuthors } from "../../../../books/format"
import type { Book } from "../../../../books/types"
import { IconButton } from "../../../../shared/IconButton/IconButton"
import { Tag } from "../../../../shared/Tag/Tag"
import { RatingEmoji } from "../RatingEmoji/RatingEmoji"
import "./BookItem.css"

interface BookItemProps {
  book: Book
  /** Enregistrement de la fin de lecture en cours : désactive la coche. */
  pending: boolean
  onFinish: () => void
  onEdit: () => void
}

/**
 * Un livre de la liste, sur une ligne : titre, note, autrices et « En cours »
 * si la lecture n'est pas finie, puis la coche pour la terminer et l'accès à
 * l'édition.
 */
export function BookItem({ book, pending, onFinish, onEdit }: BookItemProps) {
  return (
    <div className="book-item">
      <p className="book-item-text">
        <span className="book-item-title">{book.title}</span>
        <RatingEmoji rating={book.rating} />
        <span className="book-item-authors">{formatAuthors(book.authors)}</span>
        {book.inProgress && <Tag variantColor="mint">En cours</Tag>}
      </p>
      <div className="book-item-actions">
        {book.inProgress && (
          <IconButton
            icon={checkIcon}
            label={`J'ai terminé « ${book.title} »`}
            size="small"
            busy={pending}
            onClick={onFinish}
          />
        )}
        <IconButton
          icon={pencilIcon}
          label={`Modifier « ${book.title} »`}
          variant="secondary"
          size="small"
          onClick={onEdit}
        />
      </div>
    </div>
  )
}
