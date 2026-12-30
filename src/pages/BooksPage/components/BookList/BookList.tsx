import { Fragment, useState } from "react"
import {
  bookLabel,
  bookSeriesStatus,
  isBeingRead,
  nextVolume,
  volumeInProgress,
  volumesOf,
  volumesReadIn,
} from "../../../../books/bookSeries"
import { BOOK_FORMAT_WORDING } from "../../../../books/bookFormats"
import { plural } from "../../../../french"
import { emptyBookForm } from "../../../../books/newBookForm"
import { currentYear } from "../../../../books/readYear"
import { BOOK_RATING_ORDER, BOOK_RATINGS } from "../../../../books/ratings"
import type {
  Book,
  BookDraft,
  BookFormat,
  BookRating,
  BookSeries,
  BookSeriesDraft,
  NewBookForm,
} from "../../../../books/types"
import type { BookLibrary } from "../../../../books/useBooks"
import { searchBooks } from "../../../../books/search"
import {
  type BookEntry,
  groupBookEntries,
  groupBooksByYear,
} from "../../../../books/years"
import {
  deleteRecommendation,
  restoreRecommendation,
} from "../../../../recommendations/recommendationsRepository"
import type { Recommendation } from "../../../../recommendations/types"
import { Accordion } from "../../../../shared/Accordion/Accordion"
import { Card, type CardVariantColor } from "../../../../shared/Card/Card"
import type { ToastAction } from "../../../../shared/Toast/Toast"
import type { useToast } from "../../../../shared/Toast/useToast"
import { AddBookForm } from "../AddBookForm/AddBookForm"
import { BookEditor } from "../BookEditor/BookEditor"
import { BookItem } from "../BookItem/BookItem"
import { BookSeriesEditor } from "../BookSeriesEditor/BookSeriesEditor"
import { BookSeriesItem } from "../BookSeriesItem/BookSeriesItem"
import "./BookList.css"

function toDraft(book: Book): BookDraft {
  return {
    id: book.id,
    title: book.title,
    authors: book.authors,
    readYear: book.readYear,
    inProgress: book.inProgress,
    format: book.format,
    seriesId: book.seriesId,
    volume: book.volume,
    rating: book.rating,
  }
}

function toSeriesDraft(series: BookSeries): BookSeriesDraft {
  return {
    id: series.id,
    name: series.name,
    authors: series.authors,
    publishedVolumes: series.publishedVolumes,
    complete: series.complete,
    abandoned: series.abandoned,
    rating: series.rating,
  }
}

/** Section de la liste : les lectures en cours, ou une année. */
type ListSection = "reading" | number

/** Année dont une section montre les tomes lus : l'année actuelle pour les lectures en cours. */
function yearOf(section: ListSection): number {
  return section === "reading" ? currentYear() : section
}

/**
 * Ce qui est ouvert dans un éditeur (un seul à la fois) : un livre seul ou une
 * série. Une série apparaît dans chaque année où un tome a été lu, et dans les
 * lectures en cours : l'éditeur s'ouvre dans la section cliquée, et modifie le
 * nombre de tomes lus de son année.
 */
type Editing =
  | { kind: "book"; draft: BookDraft }
  | {
      kind: "series"
      draft: BookSeriesDraft
      section: ListSection
      yearReadCount: number
      /** Tomes retirés dans l'éditeur, supprimés à l'enregistrement. */
      removedVolumeIds: string[]
    }

interface BookListProps {
  /** Format de l'onglet : seuls ses livres sont listés, et ceux ajoutés le prennent. */
  format: BookFormat
  variantColor: CardVariantColor
  /** Livres et séries de tous les formats, chargés une fois pour la page. */
  library: BookLibrary
  /** Formulaire d'ajout, commun aux onglets. */
  newBook: NewBookForm
  onNewBookChange: (form: NewBookForm) => void
  /** Reco dont vient le livre à ajouter, retirée des recos une fois l'ajout fait. */
  recommendation: Recommendation | null
  /** Le livre est ajouté, ou ne vient finalement pas de cette reco. */
  onRecommendationDone: () => void
  /** Toast de la page, partagé par les onglets : un seul affiché à la fois. */
  showToast: ReturnType<typeof useToast>["showToast"]
}

// Un onglet de la page : les livres d'un format, ceux en cours d'abord, puis les
// autres regroupés par année (tomes d'une même série réunis), leur recherche,
// l'ajout et la modification d'un livre ou d'une série. Les séries sont
// communes aux formats : leur état tient compte de tous leurs tomes.
export function BookList({
  format,
  variantColor,
  library,
  newBook,
  onNewBookChange,
  recommendation,
  onRecommendationDone,
  showToast,
}: BookListProps) {
  const {
    books,
    seriesList,
    save,
    remove,
    saveSeries,
    removeSeries,
    addVolume,
    updateVolumes,
    addFromForm,
  } = library
  const wording = BOOK_FORMAT_WORDING[format]
  const [search, setSearch] = useState("")
  const searching = search.trim() !== ""
  // Livre ou série dont une action est en cours d'enregistrement, pour ne désactiver que ses boutons.
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [editing, setEditing] = useState<Editing | null>(null)
  const foundBooks = searchBooks(
    books.filter(book => book.format === format),
    seriesList,
    search,
  )
  // Les lectures en cours restent en tête jusqu'à leur fin, quelle que soit
  // l'année où elles ont commencé : elles ne sont rangées dans une année
  // qu'une fois terminées.
  const readingBooks = foundBooks.filter(book => isBeingRead(book, seriesList))
  const yearGroups = groupBooksByYear(
    foundBooks.filter(book => !isBeingRead(book, seriesList)),
    seriesList,
  )
  const thisYear = currentYear()

  function yearReadCount(series: BookSeries, year: number): number {
    return volumesReadIn(volumesOf(books, series.id), year, format).length
  }

  function hasUnsavedChanges(): boolean {
    if (editing === null) return false
    if (
      editing.kind === "series" &&
      editing.draft.id !== null &&
      (editing.removedVolumeIds.length > 0 ||
        editing.yearReadCount !==
          yearReadCount(
            seriesList.find(series => series.id === editing.draft.id)!,
            yearOf(editing.section),
          ))
    ) {
      return true
    }
    const saved =
      editing.kind === "book"
        ? books.find(book => book.id === editing.draft.id)
        : seriesList.find(series => series.id === editing.draft.id)
    if (saved === undefined) return false
    const savedDraft =
      editing.kind === "book"
        ? toDraft(saved as Book)
        : toSeriesDraft(saved as BookSeries)
    return JSON.stringify(editing.draft) !== JSON.stringify(savedDraft)
  }

  // Protège les modifications en cours avant de fermer l'éditeur ou d'en ouvrir un autre.
  function canLeaveEditing(): boolean {
    return (
      !hasUnsavedChanges() ||
      window.confirm("Abandonner les modifications en cours ?")
    )
  }

  function editBook(book: Book) {
    if (book.id === editing?.draft.id || !canLeaveEditing()) return
    setEditing({ kind: "book", draft: toDraft(book) })
  }

  function editSeries(series: BookSeries, section: ListSection) {
    const alreadyOpen =
      editing?.kind === "series" &&
      editing.draft.id === series.id &&
      editing.section === section
    if (alreadyOpen || !canLeaveEditing()) return
    setEditing({
      kind: "series",
      draft: toSeriesDraft(series),
      section,
      yearReadCount: yearReadCount(series, yearOf(section)),
      removedVolumeIds: [],
    })
  }

  // Un tome retiré ne compte plus dans le nombre de tomes lus de l'année,
  // sinon l'enregistrement en ajouterait un autre à sa place.
  function removeEditedVolume(volume: Book) {
    if (editing?.kind !== "series") return
    const countedInYear =
      !volume.inProgress &&
      volume.format === format &&
      volume.readYear === yearOf(editing.section)
    setEditing({
      ...editing,
      removedVolumeIds: [...editing.removedVolumeIds, volume.id],
      yearReadCount: countedInYear
        ? Math.max(0, editing.yearReadCount - 1)
        : editing.yearReadCount,
    })
  }

  function cancelEditing() {
    if (canLeaveEditing()) setEditing(null)
  }

  async function addBook() {
    const { book, series, undo } = await addFromForm(newBook, format)
    onNewBookChange(emptyBookForm())
    onRecommendationDone()
    const label = bookLabel(book, series)
    if (recommendation !== null) {
      try {
        await deleteRecommendation(recommendation.id)
      } catch (caught) {
        showToast(
          "error",
          `« ${label} » ajouté, mais toujours dans tes recos : ${(caught as Error).message}`,
        )
        return
      }
    }
    async function undoAdd() {
      await undo()
      if (recommendation !== null) await restoreRecommendation(recommendation)
    }
    const added = book.inProgress
      ? `« ${label} » ajouté à ${wording.collection} en cours`
      : `« ${label} » ajouté à ${wording.collection} de ${book.readYear}`
    showToast(
      "success",
      recommendation === null
        ? `${added}.`
        : `${added} et retiré de tes recos.`,
      {
        label: "Annuler",
        onClick: async () => {
          if (await runPending(book.id, undoAdd)) {
            showToast(
              "info",
              recommendation === null
                ? `« ${label} » retiré de ${wording.collection}.`
                : `« ${label} » de nouveau dans tes recos.`,
            )
          }
        },
      },
    )
  }

  // Enregistre une action d'un livre ou d'une série ; l'erreur éventuelle part en toast.
  async function runPending(
    id: string,
    action: () => Promise<unknown>,
  ): Promise<boolean> {
    setPendingId(id)
    try {
      await action()
      return true
    } catch (caught) {
      showToast(
        "error",
        `Modification non enregistrée : ${(caught as Error).message}`,
      )
      return false
    } finally {
      setPendingId(null)
    }
  }

  /** Un livre compte dans l'année où il est terminé, même commencé l'année d'avant. */
  function finishedDraft(book: Book): BookDraft {
    return { ...toDraft(book), inProgress: false, readYear: currentYear() }
  }

  // Fin d'une lecture : « Annuler », précédé des notes tant qu'il n'y en a pas.
  function showFinishedToast(
    message: string,
    undo: ToastAction,
    rate: ((rating: BookRating) => Promise<void>) | null,
  ) {
    if (rate === null) {
      showToast("success", message, undo)
      return
    }
    showToast("success", `${message} Qu'en as-tu pensé ?`, [
      ...BOOK_RATING_ORDER.map(rating => ({
        label: BOOK_RATINGS[rating].emoji,
        description: BOOK_RATINGS[rating].label,
        onClick: () => rate(rating),
      })),
      undo,
    ])
  }

  function showRatedToast(name: string, rating: BookRating) {
    showToast(
      "success",
      `Note de « ${name} » enregistrée : ${BOOK_RATINGS[rating].emoji}`,
    )
  }

  async function finish(book: Book) {
    const finished = finishedDraft(book)
    if (!(await runPending(book.id, () => save(finished)))) return
    async function rate(rating: BookRating) {
      if (await runPending(book.id, () => save({ ...finished, rating }))) {
        showRatedToast(book.title, rating)
      }
    }
    const undo = {
      label: "Annuler",
      // book = le livre avant le clic : on remet sa lecture en cours et son année d'alors.
      onClick: async () => {
        if (await runPending(book.id, () => save(toDraft(book)))) {
          showToast("info", `« ${book.title} » est de nouveau en cours.`)
        }
      },
    }
    showFinishedToast(
      `« ${book.title} » terminé.`,
      undo,
      book.rating === null ? rate : null,
    )
  }

  // Le tome en cours est terminé ; sinon le tome suivant est ajouté, lu cette année.
  async function readNextVolume(series: BookSeries) {
    const volumes = volumesOf(books, series.id)
    const current = volumeInProgress(volumes)
    const volume = current?.volume ?? nextVolume(series, volumes)
    if (volume === null) return
    let undo: () => Promise<unknown> = async () => {}
    let undoMessage = ""
    let volumesAfter = volumes
    const ok = await runPending(series.id, async () => {
      if (current !== undefined) {
        const finished = await save(finishedDraft(current))
        volumesAfter = volumes.map(item =>
          item.id === finished.id ? finished : item,
        )
        undo = () => save(toDraft(current))
        undoMessage = `tome ${volume} de nouveau en cours`
      } else {
        const added = await addVolume(series, volume, {
          readYear: currentYear(),
          inProgress: false,
          format,
        })
        volumesAfter = [...volumes, added]
        undo = () => remove(added.id)
        undoMessage = `tome ${volume} retiré`
      }
    })
    if (!ok) return
    async function rate(rating: BookRating) {
      const rated = { ...toSeriesDraft(series), rating }
      if (await runPending(series.id, () => saveSeries(rated))) {
        showRatedToast(series.name, rating)
      }
    }
    // La note porte sur la série entière : elle n'est proposée qu'au dernier
    // tome d'une série complète.
    const toRate =
      series.rating === null &&
      bookSeriesStatus(series, volumesAfter) === "finished"
    showFinishedToast(
      `« ${series.name} » : tome ${volume} ${wording.doneSingular}.`,
      {
        label: "Annuler",
        onClick: async () => {
          if (await runPending(series.id, undo)) {
            showToast("info", `« ${series.name} » : ${undoMessage}.`)
          }
        },
      },
      toRate ? rate : null,
    )
  }

  async function publishNewVolume(series: BookSeries) {
    const published = (series.publishedVolumes ?? 0) + 1
    const ok = await runPending(series.id, () =>
      saveSeries({ ...toSeriesDraft(series), publishedVolumes: published }),
    )
    if (!ok) return
    showToast("success", `« ${series.name} » : tome ${published} paru.`, {
      label: "Annuler",
      onClick: async () => {
        if (await runPending(series.id, () => saveSeries(series))) {
          showToast("info", `« ${series.name} » : tome ${published} retiré.`)
        }
      },
    })
  }

  async function saveEditing() {
    if (editing === null) return
    if (editing.kind === "book") {
      const saved = await save(editing.draft)
      showToast("success", `« ${saved.title} » enregistré.`)
    } else {
      const saved = await saveSeries(editing.draft)
      await updateVolumes(
        saved,
        editing.removedVolumeIds,
        yearOf(editing.section),
        format,
        editing.yearReadCount,
      )
      showToast("success", `Série « ${saved.name} » enregistrée.`)
    }
    setEditing(null)
  }

  async function restore(book: Book) {
    try {
      await save({ ...toDraft(book), id: null })
    } catch (caught) {
      showToast(
        "error",
        `« ${book.title} » non restauré : ${(caught as Error).message}`,
      )
      return
    }
    showToast("info", `« ${book.title} » restauré.`)
  }

  async function removeEditedBook() {
    if (editing?.kind !== "book" || editing.draft.id === null) return
    const deleted = books.find(book => book.id === editing.draft.id)
    await remove(editing.draft.id)
    setEditing(null)
    // Annuler recrée le livre tel qu'il était enregistré (nouvel id, nouvelle date d'ajout).
    showToast(
      "success",
      `« ${editing.draft.title} » supprimé.`,
      deleted && { label: "Annuler", onClick: () => restore(deleted) },
    )
  }

  // Pas d'« Annuler » : il faudrait recréer la série et tous ses tomes.
  async function removeEditedSeries() {
    if (editing?.kind !== "series" || editing.draft.id === null) return
    await removeSeries(editing.draft.id)
    setEditing(null)
    showToast("success", `Série « ${editing.draft.name} » supprimée.`)
  }

  // Les lignes d'une section : les livres en cours, ou ceux d'une année.
  function renderEntries(entries: BookEntry[], section: ListSection) {
    const year = yearOf(section)
    return (
      <ul className="book-list">
        {entries.map(entry => {
          if (entry.kind === "book") {
            const { book } = entry
            return (
              <li key={book.id} className="book-list-entry">
                {editing?.kind === "book" && editing.draft.id === book.id ? (
                  <BookEditor
                    draft={editing.draft}
                    onChange={draft => setEditing({ kind: "book", draft })}
                    onSave={saveEditing}
                    onDelete={removeEditedBook}
                    onCancel={cancelEditing}
                  />
                ) : (
                  <BookItem
                    book={book}
                    pending={pendingId === book.id}
                    onFinish={() => finish(book)}
                    onEdit={() => editBook(book)}
                  />
                )}
              </li>
            )
          }
          const { series, volumes } = entry
          const allVolumes = volumesOf(books, series.id)
          return (
            <li key={series.id} className="book-list-entry">
              {editing?.kind === "series" &&
              editing.draft.id === series.id &&
              editing.section === section ? (
                <BookSeriesEditor
                  draft={editing.draft}
                  volumes={allVolumes.filter(
                    volume => !editing.removedVolumeIds.includes(volume.id),
                  )}
                  volumeCount={allVolumes.length}
                  onRemoveVolume={removeEditedVolume}
                  onChange={draft => setEditing({ ...editing, draft })}
                  yearReadLabel={`Tomes ${wording.donePlural} en ${year}`}
                  yearReadCount={editing.yearReadCount}
                  onYearReadCountChange={count =>
                    setEditing({ ...editing, yearReadCount: count })
                  }
                  onSave={saveEditing}
                  onDelete={removeEditedSeries}
                  onCancel={cancelEditing}
                />
              ) : (
                <BookSeriesItem
                  series={series}
                  allVolumes={allVolumes}
                  wording={wording}
                  yearVolumes={volumes}
                  year={year}
                  pending={pendingId === series.id}
                  onReadNext={() => readNextVolume(series)}
                  onNewVolumePublished={() => publishNewVolume(series)}
                  onEdit={() => editSeries(series, section)}
                />
              )}
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <Card variantColor={variantColor}>
      <AddBookForm
        format={format}
        form={newBook}
        books={books}
        seriesList={seriesList}
        recommendation={recommendation}
        onUnlinkRecommendation={onRecommendationDone}
        onChange={onNewBookChange}
        onAdd={addBook}
      />

      <input
        type="search"
        className="book-list-search"
        aria-label={`Rechercher dans ${wording.collection}`}
        placeholder="Rechercher un titre, une autrice, une série…"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {searching && foundBooks.length === 0 && (
        <p className="hint">Aucun livre ne correspond à « {search.trim()} ».</p>
      )}

      {foundBooks.length > 0 && (
        <div className="book-list-groups">
          {readingBooks.length > 0 && (
            <Accordion
              // Remonté comme les années : une recherche le rouvre s'il était replié.
              key={`reading-${searching}`}
              title={`En cours · ${plural(readingBooks.length, "livre", "livres")}`}
              defaultOpen
            >
              {renderEntries(
                groupBookEntries(readingBooks, seriesList),
                "reading",
              )}
            </Accordion>
          )}
          {yearGroups.map((group, index) => (
            <Fragment key={group.year}>
              {(index > 0 || readingBooks.length > 0) && <hr />}
              <Accordion
                // Remonté au début et à la fin d'une recherche, pour ouvrir
                // toutes les années qui ont un résultat, puis revenir à
                // l'année en cours seule.
                key={`${group.year}-${searching}`}
                title={`${group.year} · ${plural(group.finishedCount, "livre terminé", "livres terminés")}`}
                // Hors recherche, seule l'année en cours s'ouvre : c'est là qu'arrivent les livres terminés.
                defaultOpen={searching || group.year === thisYear}
              >
                {renderEntries(group.entries, group.year)}
              </Accordion>
            </Fragment>
          ))}
        </div>
      )}
    </Card>
  )
}
