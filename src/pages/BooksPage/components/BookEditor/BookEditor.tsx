import { BOOK_FORMAT_WORDING } from "../../../../books/bookFormats"
import { currentYear } from "../../../../books/readYear"
import type { BookDraft } from "../../../../books/types"
import { isDraftComplete, readYearError } from "../../../../books/validation"
import { EntryForm } from "../../../../shared/EntryForm/EntryForm"
import { AuthorsField } from "../AuthorsField/AuthorsField"
import { RatingField } from "../RatingField/RatingField"
import { TitleAuthorsRow } from "../TitleAuthorsRow/TitleAuthorsRow"
import { type Reading, ReadingFields } from "../ReadingFields/ReadingFields"

interface BookEditorProps {
  draft: BookDraft
  onChange: (draft: BookDraft) => void
  onSave: () => Promise<void>
  onDelete: () => Promise<void>
  /** Ferme l'éditeur sans enregistrer. */
  onCancel: () => void
}

/** Modification d'un livre seul, ouverte dans la liste à sa place : titre, autrices, lecture et note. */
export function BookEditor({
  draft,
  onChange,
  onSave,
  onDelete,
  onCancel,
}: BookEditorProps) {
  // Un livre compte dans l'année où il est terminé : décocher « En cours » y
  // met l'année actuelle, qui reste modifiable.
  function setReading(reading: Reading) {
    const justFinished = draft.inProgress && !reading.inProgress
    onChange({
      ...draft,
      inProgress: reading.inProgress,
      readYear: justFinished ? currentYear() : reading.readYear,
    })
  }

  return (
    <EntryForm
      submitLabel="Enregistrer"
      canSubmit={
        isDraftComplete(draft) && readYearError(draft.readYear) === null
      }
      onSubmit={onSave}
      onClose={onCancel}
      deletion={{
        label: "Supprimer le livre",
        confirmation: `Supprimer le livre « ${draft.title} » ?`,
        onDelete,
      }}
    >
      <TitleAuthorsRow>
        <label>
          Titre
          <input
            type="text"
            value={draft.title}
            onChange={e => onChange({ ...draft, title: e.target.value })}
          />
        </label>

        <AuthorsField
          authors={draft.authors}
          onChange={authors => onChange({ ...draft, authors })}
        />
      </TitleAuthorsRow>

      <ReadingFields
        yearLabel={BOOK_FORMAT_WORDING[draft.format].yearLabel}
        reading={draft}
        onChange={setReading}
      />

      <RatingField
        rating={draft.rating}
        onChange={rating => onChange({ ...draft, rating })}
      />
    </EntryForm>
  )
}
