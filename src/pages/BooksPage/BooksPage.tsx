import { BOOK_FORMAT_WORDING } from "../../books/bookFormats"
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
      {/* Onglets masqués plutôt que démontés : la recherche, l'ajout ou la
        modification en cours survivent au passage de l'un à l'autre. */}
      <div hidden={activeFormat !== "print"}>
        <BookList
          format="print"
          variantColor="sun"
          library={library}
          showToast={showToast}
        />
      </div>
      <div hidden={activeFormat !== "audio"}>
        <BookList
          format="audio"
          variantColor="sky"
          library={library}
          showToast={showToast}
        />
      </div>
      {toast}
    </>
  )
}
