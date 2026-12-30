import { plural } from "../../../../french"
import type { Book, BookSeriesDraft } from "../../../../books/types"
import {
  isSeriesDraftComplete,
  publishedVolumesError,
  yearReadCountError,
} from "../../../../books/validation"
import { EntryForm } from "../../../../shared/EntryForm/EntryForm"
import { AuthorsField } from "../AuthorsField/AuthorsField"
import { RatingField } from "../RatingField/RatingField"
import { RecordedVolumes } from "../RecordedVolumes/RecordedVolumes"
import { TitleAuthorsRow } from "../TitleAuthorsRow/TitleAuthorsRow"

interface BookSeriesEditorProps {
  draft: BookSeriesDraft
  /** Tomes enregistrés, sans ceux retirés dans l'éditeur. */
  volumes: Book[]
  /** Tomes enregistrés, retirés compris : tous sont supprimés avec la série. */
  volumeCount: number
  /** Retire un tome du brouillon : il n'est supprimé qu'à l'enregistrement. */
  onRemoveVolume: (volume: Book) => void
  onChange: (draft: BookSeriesDraft) => void
  /** « Tomes lus en 2025 » : l'année de la ligne où l'éditeur est ouvert, dans le format de la card. */
  yearReadLabel: string
  yearReadCount: number
  onYearReadCountChange: (count: number) => void
  onSave: () => Promise<void>
  onDelete: () => Promise<void>
  /** Ferme l'éditeur sans enregistrer. */
  onCancel: () => void
}

/** Modification d'une série de livres, ouverte dans la liste à sa place. */
export function BookSeriesEditor({
  draft,
  volumes,
  volumeCount,
  onRemoveVolume,
  onChange,
  yearReadLabel,
  yearReadCount,
  onYearReadCountChange,
  onSave,
  onDelete,
  onCancel,
}: BookSeriesEditorProps) {
  // Minimum des tomes parus.
  const highestVolume = Math.max(
    0,
    ...volumes.map(volume => volume.volume ?? 0),
  )
  const volumesError = publishedVolumesError(draft, highestVolume)
  const countError = yearReadCountError(yearReadCount)

  return (
    <EntryForm
      submitLabel="Enregistrer"
      canSubmit={
        isSeriesDraftComplete(draft) &&
        volumesError === null &&
        countError === null
      }
      onSubmit={onSave}
      onClose={onCancel}
      deletion={{
        label: "Supprimer la série",
        confirmation: `Supprimer la série « ${draft.name} » et ses ${plural(volumeCount, "tome enregistré", "tomes enregistrés")} ?`,
        onDelete,
      }}
    >
      <TitleAuthorsRow>
        <label>
          Nom de la série
          <input
            type="text"
            value={draft.name}
            onChange={e => onChange({ ...draft, name: e.target.value })}
          />
        </label>

        <AuthorsField
          authors={draft.authors}
          onChange={authors => onChange({ ...draft, authors })}
        />
      </TitleAuthorsRow>

      <div className="row">
        <label>
          Tomes parus
          <input
            type="number"
            min={Math.max(1, highestVolume)}
            step={1}
            // Champ vide = nombre inconnu (null) : la série reste « en cours ».
            value={draft.publishedVolumes ?? ""}
            onChange={e =>
              onChange({
                ...draft,
                publishedVolumes:
                  e.target.value === "" ? null : Number(e.target.value),
              })
            }
          />
        </label>

        <label>
          {yearReadLabel}
          <input
            type="number"
            min={0}
            step={1}
            // Champ vidé = NaN, refusé par yearReadCountError tant qu'il n'est pas rempli.
            value={Number.isNaN(yearReadCount) ? "" : yearReadCount}
            onChange={e =>
              onYearReadCountChange(
                e.target.value === "" ? Number.NaN : Number(e.target.value),
              )
            }
          />
        </label>
      </div>
      {volumesError !== null && <p className="hint">{volumesError}</p>}
      {countError !== null && <p className="hint">{countError}</p>}

      <RecordedVolumes volumes={volumes} onRemove={onRemoveVolume} />

      <label className="checkbox-option">
        <input
          type="checkbox"
          checked={draft.complete}
          onChange={e => onChange({ ...draft, complete: e.target.checked })}
        />
        Série complète (plus aucun tome à paraître)
      </label>

      <label className="checkbox-option">
        <input
          type="checkbox"
          checked={draft.abandoned}
          onChange={e => onChange({ ...draft, abandoned: e.target.checked })}
        />
        Abandonnée
      </label>

      <RatingField
        rating={draft.rating}
        onChange={rating => onChange({ ...draft, rating })}
      />
    </EntryForm>
  )
}
