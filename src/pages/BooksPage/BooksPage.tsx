import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { BOOK_FORMAT_WORDING } from "../../books/bookFormats"
import { BOOKS_PATH, type BooksPageState } from "../../books/booksPath"
import { emptyBookForm } from "../../books/newBookForm"
import type { BookFormat } from "../../books/types"
import { useBooks } from "../../books/useBooks"
import { Alert } from "../../shared/Alert/Alert"
import { type Tab, Tabs } from "../../shared/Tabs/Tabs"
import { useToast } from "../../shared/Toast/useToast"
import { usePersistentState } from "../../shared/usePersistentState"
import { isSupabaseConfigured } from "../../supabase/client"
import { BookList } from "./components/BookList/BookList"

const FORMAT_TABS: Tab<BookFormat>[] = [
  { id: "print", label: BOOK_FORMAT_WORDING.print.tabLabel },
  { id: "audio", label: BOOK_FORMAT_WORDING.audio.tabLabel },
]

export function BooksPage() {
  // Les livres sont en base : sans Supabase, pas de verrou ni de session,
  // donc rien à afficher.
  if (!isSupabaseConfigured) {
    return (
      <Alert variantColor="danger" title="Base de données non configurée">
        Renseigner VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY (voir
        .env.example).
      </Alert>
    )
  }

  return <BookTabs />
}

// Un onglet par format, sur les mêmes livres et séries chargés une seule fois.
function BookTabs() {
  const library = useBooks()
  const { toast, showToast } = useToast()
  const [activeFormat, setActiveFormat] = usePersistentState<BookFormat>(
    "books.format",
    "print",
  )
  const location = useLocation()
  const navigate = useNavigate()
  // Reco qu'on commence (bouton « Commencer » des recos) : préremplit l'ajout,
  // et sort des recos une fois le livre enregistré.
  const [recommendation, setRecommendation] = useState(
    () => (location.state as BooksPageState | null)?.recommendation ?? null,
  )
  // Un seul formulaire pour les deux onglets : on peut passer de l'un à l'autre
  // pour choisir le format sans ressaisir le livre.
  const [newBook, setNewBook] = useState(() =>
    emptyBookForm(recommendation?.title),
  )

  // Le navigateur garde l'état de navigation : sans ce nettoyage, recharger la
  // page après l'ajout préremplirait encore le formulaire.
  useEffect(() => {
    if (location.state !== null) {
      navigate(BOOKS_PATH, { replace: true, state: null })
    }
  }, [location.state, navigate])

  if (library.loading) return <p className="hint">Chargement des livres…</p>
  if (library.loadError !== null) {
    return (
      <Alert variantColor="danger" title="Impossible de charger les livres">
        {library.loadError}
      </Alert>
    )
  }

  return (
    <>
      <Tabs
        tabs={FORMAT_TABS}
        active={activeFormat}
        onSelect={setActiveFormat}
        ariaLabel="Format des livres"
      />
      {/* Onglets masqués plutôt que démontés : la recherche ou la modification
        en cours survivent au passage de l'un à l'autre. */}
      <div hidden={activeFormat !== "print"}>
        <BookList
          format="print"
          variantColor="sun"
          library={library}
          newBook={newBook}
          onNewBookChange={setNewBook}
          recommendation={recommendation}
          onRecommendationDone={() => setRecommendation(null)}
          showToast={showToast}
        />
      </div>
      <div hidden={activeFormat !== "audio"}>
        <BookList
          format="audio"
          variantColor="sky"
          library={library}
          newBook={newBook}
          onNewBookChange={setNewBook}
          recommendation={recommendation}
          onRecommendationDone={() => setRecommendation(null)}
          showToast={showToast}
        />
      </div>
      {toast}
    </>
  )
}
