import checkIcon from "../../../../assets/icons/check.svg"
import pencilIcon from "../../../../assets/icons/pencil.svg"
import plusIcon from "../../../../assets/icons/plus.svg"
import {
  type BookSeriesStatus,
  bookSeriesStatus,
  nextVolume,
  readPercent,
  volumeInProgress,
} from "../../../../books/bookSeries"
import { formatAuthors, formatVolumes } from "../../../../books/format"
import { plural } from "../../../../french"
import type { BookFormatWording } from "../../../../books/bookFormats"
import type { Book, BookSeries } from "../../../../books/types"
import { ActionButton } from "../../../../shared/ActionButton/ActionButton"
import { IconButton } from "../../../../shared/IconButton/IconButton"
import { ProgressRing } from "../../../../shared/ProgressRing/ProgressRing"
import { Tag, type TagVariantColor } from "../../../../shared/Tag/Tag"
import { RatingEmoji } from "../RatingEmoji/RatingEmoji"
import "./BookSeriesItem.css"

// Terminée et abandonnée partagent le style neutre : dans les deux cas, la lecture est finie.
const STATUS_TAGS: Record<
  BookSeriesStatus,
  { label: string; variantColor: TagVariantColor }
> = {
  reading: { label: "En cours", variantColor: "mint" },
  upToDate: { label: "À jour", variantColor: "sun" },
  finished: { label: "Terminée", variantColor: "neutral" },
  abandoned: { label: "Abandonnée", variantColor: "neutral" },
}

interface BookSeriesItemProps {
  series: BookSeries
  /** Tous les tomes enregistrés de la série, pour son état. */
  allVolumes: Book[]
  /** Mots du format de la card (« lu », « écouté »…). */
  wording: BookFormatWording
  /** Les tomes lus l'année de la ligne, dans le format de la card. */
  yearVolumes: Book[]
  year: number
  /** Enregistrement d'une action de la série en cours : désactive son bouton. */
  pending: boolean
  /** Tome en cours terminé, ou tome suivant lu. */
  onReadNext: () => void
  /** Un tome de plus est paru. */
  onNewVolumePublished: () => void
  onEdit: () => void
}

/**
 * Une série dans la liste d'une année : les tomes lus cette année-là, son état
 * de lecture, le bouton du moment (tome suivant lu, nouveau tome paru) et
 * l'accès à l'édition.
 */
export function BookSeriesItem({
  series,
  allVolumes,
  wording,
  yearVolumes,
  year,
  pending,
  onReadNext,
  onNewVolumePublished,
  onEdit,
}: BookSeriesItemProps) {
  const status = bookSeriesStatus(series, allVolumes)
  const tag = STATUS_TAGS[status]
  const percent = readPercent(series, allVolumes)
  const currentVolume = volumeInProgress(allVolumes)
  const toRead = currentVolume?.volume ?? nextVolume(series, allVolumes)
  const finishedThisYear = yearVolumes
    .filter(volume => !volume.inProgress)
    .map(volume => volume.volume ?? 0)
  const inProgressThisYear = yearVolumes.find(volume => volume.inProgress)
  const readNextLabel = `Tome ${toRead} de « ${series.name} » ${wording.doneSingular}`

  // Une seule ligne : l'année de la liste, puis la parution (« 12 parus »).
  const detail = [
    finishedThisYear.length > 0 &&
      `${formatVolumes(finishedThisYear)} ${finishedThisYear.length > 1 ? wording.donePlural : wording.doneSingular} en ${year}`,
    inProgressThisYear !== undefined &&
      `tome ${inProgressThisYear.volume} en cours`,
    series.publishedVolumes !== null &&
      plural(series.publishedVolumes, "paru", "parus"),
    // Une fois la série terminée, la pastille le dit déjà.
    series.complete && status !== "finished" && "série complète",
  ]
    .filter(Boolean)
    .join(" · ")

  return (
    <div
      className={`book-series-item${percent === null ? "" : " book-series-item--with-pie"}`}
    >
      {percent !== null && (
        <ProgressRing percent={percent} label="des tomes parus lus" />
      )}
      <div>
        <p className="book-series-item-name">
          {series.name}
          <RatingEmoji rating={series.rating} />
          <Tag variantColor={tag.variantColor}>{tag.label}</Tag>
        </p>
        <p className="book-series-item-detail">
          {formatAuthors(series.authors)}
        </p>
        {/* Majuscule : la ligne peut commencer par « tome N en cours ». */}
        <p className="book-series-item-detail book-series-item-year">
          {detail}
        </p>
      </div>
      <div className="book-series-item-actions">
        {status === "reading" && toRead !== null && (
          <ActionButton
            size="medium"
            className="book-series-item-action"
            busy={pending}
            aria-label={readNextLabel}
            title={readNextLabel}
            onClick={onReadNext}
          >
            <img src={checkIcon} alt="" />
            {/* Abrégé « t. 13 » : l'aria-label et l'infobulle disent le libellé complet. */}
            <span aria-hidden="true">t. {toRead}</span>
          </ActionButton>
        )}
        {status === "upToDate" && (
          <IconButton
            icon={plusIcon}
            label={`Nouveau tome de « ${series.name} » paru`}
            variant="secondary"
            busy={pending}
            onClick={onNewVolumePublished}
          />
        )}
        <IconButton
          icon={pencilIcon}
          label={`Modifier la série « ${series.name} »`}
          variant="secondary"
          onClick={onEdit}
        />
      </div>
    </div>
  )
}
