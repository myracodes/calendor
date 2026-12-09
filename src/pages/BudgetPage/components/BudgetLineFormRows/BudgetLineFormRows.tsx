import type { ReactNode, Ref } from "react"
import { ALL_MONTHS } from "../../../../budget/months"
import type { BudgetLineDraft } from "../../../../budget/types"
import type { Month } from "../../../../constants/months"
import { monthName, monthShortName } from "../../../../dates"
import { AmountInput } from "../AmountInput/AmountInput"
import "./BudgetLineFormRows.css"

interface BudgetLineFormRowsProps {
  draft: BudgetLineDraft
  onChange: (draft: BudgetLineDraft) => void
  /** Id du <form> posé dans la cellule des actions : les champs des autres cellules s'y rattachent. */
  formId: string
  /** Fin du nom des champs pour les lecteurs d'écran : « du nouveau poste (Revenus) », « de « Loyer » ». */
  subject: string
  /** Exemple de libellé, pour la ligne d'ajout. */
  labelPlaceholder?: string
  labelRef?: Ref<HTMLInputElement>
  /** Le <form> et ses boutons, dans la dernière cellule. */
  actions: ReactNode
}

/**
 * Les champs d'un poste dans le tableau de sa rubrique, un par colonne : le
 * libellé, la fréquence, le montant, puis les boutons. Champs en taille small,
 * comme les boutons-icônes de la page. « Certains mois » ouvre en dessous une
 * ligne avec une case par mois.
 */
export function BudgetLineFormRows({
  draft,
  onChange,
  formId,
  subject,
  labelPlaceholder,
  labelRef,
  actions,
}: BudgetLineFormRowsProps) {
  function toggleMonth(month: Month, checked: boolean) {
    onChange({
      ...draft,
      months: checked
        ? [...draft.months, month]
        : draft.months.filter(other => other !== month),
    })
  }

  return (
    <>
      <tr
        className={`table-row-editing${draft.everyMonth ? "" : " budget-line-form-row--with-months"}`}
      >
        <td>
          <input
            ref={labelRef}
            type="text"
            className="input--small"
            form={formId}
            aria-label={`Libellé ${subject}`}
            placeholder={labelPlaceholder}
            value={draft.label}
            onChange={e => onChange({ ...draft, label: e.target.value })}
          />
        </td>
        <td>
          <select
            className="input--small"
            form={formId}
            aria-label={`Fréquence ${subject}`}
            value={draft.everyMonth ? "every" : "some"}
            onChange={e =>
              onChange({ ...draft, everyMonth: e.target.value === "every" })
            }
          >
            <option value="every">Chaque mois</option>
            <option value="some">Certains mois</option>
          </select>
        </td>
        <td className="table-cell-number">
          <AmountInput
            form={formId}
            label={`Montant ${subject}`}
            value={draft.amount}
            onChange={amount => onChange({ ...draft, amount })}
          />
        </td>
        <td>{actions}</td>
      </tr>
      {!draft.everyMonth && (
        <tr className="table-row-editing">
          <td colSpan={4} className="budget-line-form-months-cell">
            <fieldset className="budget-line-form-months">
              <legend>Mois où il tombe</legend>
              {ALL_MONTHS.map(month => (
                <label key={month} className="checkbox-option">
                  <input
                    type="checkbox"
                    form={formId}
                    aria-label={monthName(month)}
                    checked={draft.months.includes(month)}
                    onChange={e => toggleMonth(month, e.target.checked)}
                  />
                  {monthShortName(month)}
                </label>
              ))}
            </fieldset>
          </td>
        </tr>
      )}
    </>
  )
}
