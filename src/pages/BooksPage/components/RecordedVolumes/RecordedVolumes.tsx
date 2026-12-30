import trashIcon from "../../../../assets/icons/trash.svg"
import { BOOK_FORMAT_WORDING } from "../../../../books/bookFormats"
import type { Book } from "../../../../books/types"
import { plural } from "../../../../french"
import { Accordion } from "../../../../shared/Accordion/Accordion"
import { IconButton } from "../../../../shared/IconButton/IconButton"
import "./RecordedVolumes.css"

interface RecordedVolumesProps {
  /** Tomes de la série, tous formats et toutes années, sans ceux déjà retirés. */
  volumes: Book[]
  onRemove: (volume: Book) => void
}

/** « en cours », « lu en 2026 », « écouté en 2025 ». */
function readingLabel(volume: Book): string {
  if (volume.inProgress) return "en cours"
  return `${BOOK_FORMAT_WORDING[volume.format].doneSingular} en ${volume.readYear}`
}

/**
 * Les tomes enregistrés d'une série, du plus grand numéro au plus petit, pour
 * retirer celui ajouté par erreur. Repliés : une série peut en avoir des
 * dizaines. Le dernier restant ne se retire pas, car une série sans tome
 * n'apparaît plus dans la liste.
 */
export function RecordedVolumes({ volumes, onRemove }: RecordedVolumesProps) {
  const sorted = [...volumes].sort(
    (first, second) => (second.volume ?? 0) - (first.volume ?? 0),
  )
  const onlyOne = volumes.length <= 1

  return (
    <Accordion
      title={plural(volumes.length, "tome enregistré", "tomes enregistrés")}
    >
      <ul className="recorded-volumes">
        {sorted.map(volume => (
          <li key={volume.id} className="recorded-volume">
            <span>
              Tome {volume.volume}{" "}
              <span className="recorded-volume-reading">
                {readingLabel(volume)}
              </span>
            </span>
            <IconButton
              icon={trashIcon}
              label={`Retirer le tome ${volume.volume}`}
              variant="secondary"
              disabled={onlyOne}
              onClick={() => onRemove(volume)}
            />
          </li>
        ))}
      </ul>
      {onlyOne && (
        <p className="hint">
          Pour retirer le dernier tome, supprimer la série.
        </p>
      )}
    </Accordion>
  )
}
