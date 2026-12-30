import { useState } from "react"
import { HashRouter, Link, Navigate, Route, Routes } from "react-router-dom"
import "./App.css"
import { AuthProvider } from "./auth/AuthProvider"
import { useAuth } from "./auth/useAuth"
import { BOOKS_PATH } from "./books/booksPath"
import { HOME_PATH } from "./home/homePath"
import { RESTRICTED_PAGE } from "./pageAccess/restrictedPages"
import { useAccountPageAccess } from "./pageAccess/useAccountPageAccess"
import { BatchCookingPage } from "./pages/BatchCookingPage/BatchCookingPage"
import { BooksPage } from "./pages/BooksPage/BooksPage"
import { BudgetPage } from "./pages/BudgetPage/BudgetPage"
import { CalendarsPage } from "./pages/CalendarsPage/CalendarsPage"
import { CourrierPage } from "./pages/CourrierPage/CourrierPage"
import { CoursesPage } from "./pages/CoursesPage/CoursesPage"
import { CvPage } from "./pages/CvPage/CvPage"
import { GiftIdeasPage } from "./pages/GiftIdeasPage/GiftIdeasPage"
import { HomePage } from "./pages/HomePage/HomePage"
import { KeyboardPage } from "./pages/KeyboardPage/KeyboardPage"
import { LoginPage } from "./pages/LoginPage/LoginPage"
import { PaperFactoryPage } from "./pages/PaperFactoryPage/PaperFactoryPage"
import { PlanningPage } from "./pages/PlanningPage/PlanningPage"
import { RecommendationsPage } from "./pages/RecommendationsPage/RecommendationsPage"
import { SeriesPage } from "./pages/SeriesPage/SeriesPage"
import { SettingsPage } from "./pages/SettingsPage/SettingsPage"
import { WeightPage } from "./pages/WeightPage/WeightPage"
import { AccountMenu } from "./shared/AccountMenu/AccountMenu"
import { LastPageRedirect, LastPageTracker } from "./shared/LastPage/LastPage"
import { Navbar } from "./shared/Navbar/Navbar"
import { RestrictedRoute } from "./shared/RestrictedRoute/RestrictedRoute"
import { SETTINGS_PATH } from "./settings/settingsPath"
import { useAccountKeySequence } from "./shortcuts/useAccountKeySequence"
import { useKeySequence } from "./shortcuts/useKeySequence"
import { isSupabaseConfigured } from "./supabase/client"
import { COMMIT_HASH } from "./version"
import { WEIGHT_PATH } from "./weight/weightPath"

// Le verrou : l'app ne s'affiche qu'avec une session valide, en dev comme en
// prod, dès que Supabase est configuré (voir isSupabaseConfigured).
function AppGate() {
  const { session, loading, passwordRecovery } = useAuth()
  // Évite un flash de l'écran de connexion pendant la relecture de la session.
  if (loading) return null
  // Une session ouverte par un lien de réinitialisation passe d'abord par le
  // choix du nouveau mot de passe, sur l'écran de connexion.
  if (isSupabaseConfigured && (session === null || passwordRecovery)) {
    return <LoginPage />
  }
  return <AppContent />
}

export default function App() {
  return (
    <AuthProvider>
      <AppGate />
    </AuthProvider>
  )
}

function AppContent() {
  // Pages cachées (Poids) : visibles une fois la séquence de touches du
  // compte tapée, ou un double-clic / double-toucher sur la date du jour
  // (accueil), jusqu'au prochain rechargement de l'app. Réservées aux comptes
  // qui ont une séquence en base (supabase/shortcuts.sql) : sans elle, le
  // double-clic ne fait rien non plus.
  const keySequence = useAccountKeySequence()
  const keySequenceTyped = useKeySequence(keySequence)
  const [dateDoubleTapped, setDateDoubleTapped] = useState(false)
  const secretPagesUnlocked =
    keySequenceTyped || (dateDoubleTapped && keySequence !== null)
  // Pages réservées (CV) : visibles seulement des comptes qui y ont accès en
  // base (supabase/page_access.sql).
  const pageAccess = useAccountPageAccess()

  return (
    <HashRouter>
      <LastPageTracker />
      <main className="app">
        <div className="app-header">
          <div className="app-title-row">
            <h1>
              <Link to={HOME_PATH} className="app-title-link">
                Calendor
              </Link>
            </h1>
            <AccountMenu />
          </div>
          <Navbar
            showSecretLinks={secretPagesUnlocked}
            accessiblePages={pageAccess.pages}
          />
        </div>

        <Routes>
          <Route path="/" element={<LastPageRedirect />} />
          <Route
            path={HOME_PATH}
            element={
              <HomePage onDateDoubleTap={() => setDateDoubleTapped(true)} />
            }
          />
          <Route path="/calendars" element={<CalendarsPage />} />
          <Route path="/planning" element={<PlanningPage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/batch-cooking" element={<BatchCookingPage />} />
          <Route path="/paper-factory" element={<PaperFactoryPage />} />
          <Route path="/courrier" element={<CourrierPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route
            path="/cv"
            element={
              <RestrictedRoute page={RESTRICTED_PAGE.CV} access={pageAccess}>
                <CvPage />
              </RestrictedRoute>
            }
          />
          <Route path="/series" element={<SeriesPage />} />
          <Route path={BOOKS_PATH} element={<BooksPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/gift-ideas" element={<GiftIdeasPage />} />
          <Route path="/keyboard" element={<KeyboardPage />} />
          <Route path={SETTINGS_PATH} element={<SettingsPage />} />
          {/* Encore verrouillée (adresse tapée à la main, ou rechargement sur
              la page) : retour à l'accueil. */}
          <Route
            path={WEIGHT_PATH}
            element={
              secretPagesUnlocked ? (
                <WeightPage />
              ) : (
                <Navigate to={HOME_PATH} replace />
              )
            }
          />
        </Routes>

        <footer className="footer">
          <p>version {COMMIT_HASH}</p>
        </footer>
      </main>
    </HashRouter>
  )
}
