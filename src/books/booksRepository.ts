// Lecture et écriture des livres lus dans Supabase (table `books`, voir supabase/books.sql).

import { requireSupabase } from "../supabase/client"
import type { Book, BookDraft, BookFormat, BookRating } from "./types"

const COLUMNS =
  "id, title, authors, read_year, in_progress, format, series_id, volume, rating, created_at"

type BookRow = {
  id: string
  title: string
  authors: string[]
  read_year: number
  in_progress: boolean
  format: BookFormat
  series_id: string | null
  volume: number | null
  rating: BookRating | null
  created_at: string
}

/** Code PostgreSQL d'une violation de contrainte unique (ici : tome déjà enregistré). */
const UNIQUE_VIOLATION = "23505"

function toBook(row: BookRow): Book {
  return {
    id: row.id,
    title: row.title,
    authors: row.authors,
    readYear: row.read_year,
    inProgress: row.in_progress,
    format: row.format,
    seriesId: row.series_id,
    volume: row.volume,
    rating: row.rating,
    createdAt: row.created_at,
  }
}

function toError(error: { code: string; message: string }): Error {
  if (error.code === UNIQUE_VIOLATION) {
    return new Error("Ce tome est déjà enregistré.")
  }
  return new Error(`Erreur de la base de données : ${error.message}`)
}

/** Tous les livres lus du compte connecté (l'ordre d'affichage est fait par groupBooksByYear). */
export async function fetchBooks(): Promise<Book[]> {
  const { data, error } = await requireSupabase().from("books").select(COLUMNS)
  if (error !== null) throw toError(error)
  return (data as BookRow[]).map(toBook)
}

/** Crée le livre s'il est nouveau (id null), sinon le met à jour. */
export async function saveBook(draft: BookDraft): Promise<Book> {
  const isVolume = draft.seriesId !== null
  const values = {
    // Un tome prend le titre et les autrices de sa série.
    title: isVolume ? "" : draft.title.trim(),
    // Les champs d'autrice laissés vides sont ignorés.
    authors: isVolume
      ? []
      : draft.authors
          .map(author => author.trim())
          .filter(author => author !== ""),
    read_year: draft.readYear,
    in_progress: draft.inProgress,
    format: draft.format,
    series_id: draft.seriesId,
    volume: draft.volume,
    // Un tome est noté avec sa série.
    rating: isVolume ? null : draft.rating,
  }
  const table = requireSupabase().from("books")
  const { data, error } =
    draft.id === null
      ? await table.insert(values).select(COLUMNS).single()
      : await table.update(values).eq("id", draft.id).select(COLUMNS).single()
  if (error !== null) throw toError(error)
  return toBook(data as BookRow)
}

export async function deleteBook(id: string): Promise<void> {
  const { error } = await requireSupabase().from("books").delete().eq("id", id)
  if (error !== null) throw toError(error)
}
