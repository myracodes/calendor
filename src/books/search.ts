import type { Book, BookSeries } from "./types"

/** Texte comparable : sans majuscules ni accents, pour trouver « Étranger » en tapant « etranger ». */
function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("fr-FR")
}

/**
 * Les livres dont le titre ou une autrice contient la recherche ; pour un
 * tome, ceux de sa série. Recherche vide : tous les livres.
 */
export function searchBooks(
  books: Book[],
  seriesList: BookSeries[],
  query: string,
): Book[] {
  const wanted = normalize(query.trim())
  if (wanted === "") return books
  return books.filter(book => {
    const series = seriesList.find(item => item.id === book.seriesId)
    const texts =
      series === undefined
        ? [book.title, ...book.authors]
        : [series.name, ...series.authors]
    return texts.some(text => normalize(text).includes(wanted))
  })
}
