import { Fragment, useMemo, useState } from "react"
import { BUDGET_CATEGORIES } from "../../budget/categories"
import { linesForMonth } from "../../budget/months"
import { budgetFileName, defaultPeriod, periodName } from "../../budget/period"
import { useBudgetLines } from "../../budget/useBudgetLines"
import { prefixWithDe } from "../../french"
import { BudgetDocument } from "../../pdf/budget/BudgetDocument"
import { downloadPdf, PDF_ERROR_MESSAGE } from "../../pdf/shared/downloadPdf"
import { ActionButton } from "../../shared/ActionButton/ActionButton"
import { Alert } from "../../shared/Alert/Alert"
import { Card } from "../../shared/Card/Card"
import { PdfPreview } from "../../shared/PdfPreview/PdfPreview"
import { useToast } from "../../shared/Toast/useToast"
import { isSupabaseConfigured } from "../../supabase/client"
import { BudgetCategorySection } from "./components/BudgetCategorySection/BudgetCategorySection"
import { BudgetOverview } from "./components/BudgetOverview/BudgetOverview"
import { BudgetPeriodSelect } from "./components/BudgetPeriodSelect/BudgetPeriodSelect"
import "./BudgetPage.css"

// Les postes du budget sont gardés en base, mais la feuille ne dépend que
// d'eux : sans base (ou si elle ne répond pas), ils restent en mémoire le
// temps de la visite, et la feuille se génère quand même.
export function BudgetPage() {
  const budget = useBudgetLines()
  const { toast, showToast } = useToast()
  // Pas persisté : le mois en cours, ou le suivant en fin de mois (voir defaultPeriod).
  const [period, setPeriod] = useState(() => defaultPeriod())
  const [generating, setGenerating] = useState(false)
  // Les postes qui tombent le mois affiché : ceux du bilan et de la feuille.
  const monthLines = useMemo(
    () => linesForMonth(budget.lines, period.month),
    [budget.lines, period.month],
  )

  // Le même document sert à l'aperçu et au téléchargement. Mémoïsé : l'aperçu
  // ne se régénère que si le mois ou un de ses postes change.
  const budgetDocument = useMemo(
    () => <BudgetDocument period={period} lines={monthLines} />,
    [period, monthLines],
  )

  async function generatePdf() {
    setGenerating(true)
    try {
      await downloadPdf(budgetDocument, budgetFileName(period))
    } catch (error) {
      console.error(error)
      showToast("error", PDF_ERROR_MESSAGE)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="budget-page">
      <div>
        {!isSupabaseConfigured && (
          <Alert variantColor="warning" title="Base de données non configurée">
            Les postes ne seront pas enregistrés : la feuille reste imprimable,
            mais il faudra les ressaisir à la prochaine visite.
          </Alert>
        )}
        {budget.loadError !== null && (
          <Alert variantColor="warning" title="Budget non chargé">
            {budget.loadError} Les postes ajoutés ne seront pas enregistrés,
            mais la feuille reste imprimable.
          </Alert>
        )}

        <Card variantColor="sun">
          <h2>Mon budget</h2>
          <BudgetPeriodSelect period={period} onChange={setPeriod} />
          {budget.loading ? (
            <p className="hint">Chargement du budget…</p>
          ) : (
            <>
              <BudgetOverview period={period} lines={monthLines} />
              {BUDGET_CATEGORIES.map(category => (
                <Fragment key={category.id}>
                  <hr />
                  <BudgetCategorySection
                    category={category}
                    period={period}
                    budget={budget}
                    showToast={showToast}
                  />
                </Fragment>
              ))}
            </>
          )}
        </Card>

        <p className="hint">
          La feuille reprend les postes {prefixWithDe(periodName(period))} dans
          la colonne « Prévu » ; la colonne « Réel » se remplit à la main au fil
          du mois.
        </p>
        <ActionButton busy={generating || budget.loading} onClick={generatePdf}>
          {generating
            ? "Génération…"
            : `Générer la feuille ${prefixWithDe(periodName(period))}`}
        </ActionButton>
      </div>

      {/* Pas d'aperçu tant que les postes chargent : il montrerait une feuille vierge. */}
      <PdfPreview
        pdfDocument={budget.loading ? null : budgetDocument}
        title="Aperçu de la feuille de budget"
      />
      {toast}
    </div>
  )
}
