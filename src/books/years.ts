import type { Book, BookSeries } from "./types"

/** Une ligne de la liste : un livre seul, ou des tomes d'une même série. */
export type BookEntry =
  | { kind: "book"; book: Book }
  | { kind: "series"; series: BookSeries; volumes: Book[] }

export interface BookYearGroup {
  year: number
  /** Lectures terminées dans l'année : un tome terminé compte pour un, même si sa série ne l'est pas. */
  finishedCount: number
  entries: BookEntry[]
}

/**
 * Les lignes d'une section de la liste, la dernière ajoutée d'abord (faute de
 * date de lecture) ; une série prend la place de son dernier tome ajouté, ses
 * tomes triés par numéro.
 */
export function groupBookEntries(
  books: Book[],
  seriesList: BookSeries[],
): BookEntry[] {
  const sorted = [...books].sort(
    (first, second) =>
      Date.parse(second.createdAt) - Date.parse(first.createdAt),
  )
  const entries: BookEntry[] = []
  for (const book of sorted) {
    const series = seriesList.find(item => item.id === book.seriesId)
    if (series === undefined) {
      entries.push({ kind: "book", book })
      continue
    }
    const seriesEntry = entries.find(
      entry => entry.kind === "series" && entry.series.id === series.id,
    )
    if (seriesEntry?.kind === "series") seriesEntry.volumes.push(book)
    else entries.push({ kind: "series", series, volumes: [book] })
  }
  for (const entry of entries) {
    if (entry.kind === "series") {
      entry.volumes.sort(
        (first, second) => (first.volume ?? 0) - (second.volume ?? 0),
      )
    }
  }
  return entries
}

/** Les livres regroupés par année de lecture, la plus récente d'abord. */
export function groupBooksByYear(
  books: Book[],
  seriesList: BookSeries[],
): BookYearGroup[] {
  const years = [...new Set(books.map(book => book.readYear))].sort(
    (first, second) => second - first,
  )
  return years.map(year => {
    const yearBooks = books.filter(book => book.readYear === year)
    return {
      year,
      finishedCount: yearBooks.filter(book => !book.inProgress).length,
      entries: groupBookEntries(yearBooks, seriesList),
    }
  })
}
