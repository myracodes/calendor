import { formatAmount, formatShare } from "../../../../budget/amount"
import { BUDGET_CATEGORIES } from "../../../../budget/categories"
import { periodName } from "../../../../budget/period"
import {
  balance,
  categoryTotal,
  countMissingAmounts,
  shareOfIncome,
} from "../../../../budget/totals"
import type { BudgetLine, BudgetPeriod } from "../../../../budget/types"
import { plural, prefixWithDe } from "../../../../french"
import { Table } from "../../../../shared/Table/Table"
import "./BudgetOverview.css"

interface BudgetOverviewProps {
  period: BudgetPeriod
  /** Les postes qui tombent le mois affiché. */
  lines: BudgetLine[]
}

/** « 42 % », ou un tiret (des mots pour les lecteurs d'écran) quand la part n'a pas de sens. */
function ShareCell({ share }: { share: number | null }) {
  return (
    <td className="table-cell-number">
      {share === null ? (
        <>
          <span aria-hidden="true">—</span>
          <span className="sr-only">Sans objet</span>
        </>
      ) : (
        formatShare(share)
      )}
    </td>
  )
}

/**
 * Ce qui reste en fin de mois, en une phrase (en vert, en rouge si le budget
 * ne tient pas), puis le bilan : le total de chaque rubrique et sa part des
 * revenus, et le solde. Les postes sans montant ne comptent pas : la phrase
 * le rappelle, pour que le solde ne rassure pas à tort.
 */
export function BudgetOverview({ period, lines }: BudgetOverviewProps) {
  const name = periodName(period)

  if (lines.length === 0) {
    return (
      <p className="budget-overview-sentence">
        Aucun poste en {name} : ajoute tes revenus et tes dépenses ci-dessous
        pour voir ce qui reste en fin de mois.
      </p>
    )
  }

  const missingCount = countMissingAmounts(lines)
  if (missingCount === lines.length) {
    return (
      <p className="budget-overview-sentence">
        Les postes {prefixWithDe(name)} n'ont pas encore de montant : la feuille
        les imprimera avec des cases à remplir à la main.
      </p>
    )
  }

  const remaining = balance(lines)
  const tone = remaining < 0 ? "negative" : "positive"
  const sentence =
    remaining > 0
      ? `Il reste ${formatAmount(remaining)} en ${name}.`
      : remaining < 0
        ? `Il manque ${formatAmount(-remaining)} en ${name}.`
        : `Le budget ${prefixWithDe(name)} est juste à l'équilibre.`

  return (
    <div className="budget-overview">
      <p
        className={`budget-overview-sentence budget-overview-sentence--${tone}`}
      >
        {sentence}
      </p>
      {missingCount > 0 && (
        <p className="budget-overview-note">
          Sans compter {plural(missingCount, "poste", "postes")} sans montant.
        </p>
      )}
      <Table label={`Bilan ${prefixWithDe(name)}`}>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Rubrique</span>
            </th>
            <th scope="col" className="table-cell-number">
              Montant
            </th>
            <th scope="col" className="table-cell-number">
              Part des revenus
            </th>
          </tr>
        </thead>
        <tbody>
          {BUDGET_CATEGORIES.map(category => {
            const total = categoryTotal(lines, category.id)
            return (
              <tr key={category.id}>
                <th scope="row">{category.label}</th>
                <td className="table-cell-number">{formatAmount(total)}</td>
                <ShareCell
                  share={
                    category.id === "income"
                      ? null
                      : shareOfIncome(total, lines)
                  }
                />
              </tr>
            )
          })}
          <tr
            className={`budget-overview-balance budget-overview-balance--${tone}`}
          >
            <th scope="row">Solde</th>
            <td className="table-cell-number">{formatAmount(remaining)}</td>
            <ShareCell share={shareOfIncome(remaining, lines)} />
          </tr>
        </tbody>
      </Table>
    </div>
  )
}
