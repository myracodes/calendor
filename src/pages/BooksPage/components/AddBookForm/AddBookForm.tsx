import { useId } from "react"
import {
  findSeriesByName,
  followingVolume,
  volumesOf,
} from "../../../../books/bookSeries"
import { BOOK_FORMAT_WORDING } from "../../../../books/bookFormats"
import type {
  Book,
  BookFormat,
  BookSeries,
  NewBookForm,
} from "../../../../books/types"
import { isNewBookComplete, readYearError } from "../../../../books/validation"
import type { Recommendation } from "../../../../recommendations/types"
import { Accordion } from "../../../../shared/Accordion/Accordion"
import { EntryForm } from "../../../../shared/EntryForm/EntryForm"
import { AuthorsField } from "../AuthorsField/AuthorsField"
import { ReadingFields } from "../ReadingFields/ReadingFields"
import { TitleAuthorsRow } from "../TitleAuthorsRow/TitleAuthorsRow"
import "./AddBookForm.css"

interface AddBookFormProps {
  format: BookFormat
  form: NewBookForm
  books: Book[]
  seriesList: BookSeries[]
  /** Reco dont vient le livre, null pour un ajout ordinaire. */
  recommendation: Recommendation | null
  /** Garde la reco dans la liste : le livre ajouté n'est finalement pas celui-là. */
  onUnlinkRecommendation: () => void
  onChange: (form: NewBookForm) => void
  /** Rejetée en cas d'échec : le message s'affiche sous les champs. */
  onAdd: () => Promise<void>
}

/**
 * Formulaire d'ajout, en haut de la liste. Sans série, c'est un livre seul ;
 * avec une série connue, seul le tome est demandé ; avec un nouveau nom, la
 * série est créée avec ce premier tome. L'année et « En cours » ont presque
 * toujours la bonne valeur par défaut : ils sont repliés dans « Plus
 * d'options ».
 */
export function AddBookForm({
  format,
  form,
  books,
  seriesList,
  recommendation,
  onUnlinkRecommendation,
  onChange,
  onAdd,
}: AddBookFormProps) {
  // Une card par format, donc un formulaire par format : l'id de la liste de séries doit être unique.
  const seriesListId = useId()
  const isVolume = form.seriesName.trim() !== ""
  const existingSeries = findSeriesByName(seriesList, form.seriesName)

  // Série reconnue : le numéro passe au tome suivant le dernier enregistré.
  function setSeriesName(seriesName: string) {
    const series = findSeriesByName(seriesList, seriesName)
    onChange({
      ...form,
      seriesName,
      volume:
        series === undefined
          ? form.volume
          : followingVolume(volumesOf(books, series.id)),
    })
  }

  return (
    <EntryForm
      submitLabel="Ajouter"
      canSubmit={
        isNewBookComplete(form, seriesList) &&
        readYearError(form.readYear) === null
      }
      onSubmit={onAdd}
    >
      {recommendation !== null && (
        <div className="add-book-recommendation">
          <p className="hint">
            « {recommendation.title} » sera retiré de tes recos après l'ajout.
          </p>
          <button
            type="button"
            className="btn-remove"
            onClick={onUnlinkRecommendation}
          >
            Garder la reco
          </button>
        </div>
      )}

      <div className="row">
        <label>
          Série (optionnel)
          <input
            type="text"
            list={seriesListId}
            value={form.seriesName}
            onChange={e => setSeriesName(e.target.value)}
          />
          <datalist id={seriesListId}>
            {seriesList.map(series => (
              <option key={series.id} value={series.name} />
            ))}
          </datalist>
        </label>

        {isVolume && (
          <label>
            Tome
            <input
              type="number"
              min={1}
              step={1}
              // Champ vidé = 0, refusé par isNewBookComplete tant qu'il n'est pas rempli.
              value={form.volume === 0 ? "" : form.volume}
              onChange={e =>
                onChange({
                  ...form,
                  volume: e.target.value === "" ? 0 : Number(e.target.value),
                })
              }
            />
          </label>
        )}
      </div>

      {isVolume && existingSeries === undefined && (
        <p className="hint">Nouvelle série : elle sera créée avec ce tome.</p>
      )}

      <TitleAuthorsRow>
        {!isVolume && (
          <label>
            Titre
            <input
              type="text"
              value={form.title}
              onChange={e => onChange({ ...form, title: e.target.value })}
            />
          </label>
        )}

        {/* Une série connue a déjà ses autrices. */}
        {existingSeries === undefined && (
          <AuthorsField
            authors={form.authors}
            onChange={authors => onChange({ ...form, authors })}
          />
        )}
      </TitleAuthorsRow>

      <Accordion title="Plus d'options">
        <ReadingFields
          yearLabel={BOOK_FORMAT_WORDING[format].yearLabel}
          reading={form}
          onChange={reading => onChange({ ...form, ...reading })}
        />
      </Accordion>
    </EntryForm>
  )
}
