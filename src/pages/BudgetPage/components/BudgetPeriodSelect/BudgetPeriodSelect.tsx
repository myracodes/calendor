import {
  parsePeriodKey,
  periodKey,
  periodLabel,
  periodOptions,
} from "../../../../budget/period"
import type { BudgetPeriod } from "../../../../budget/types"

interface BudgetPeriodSelectProps {
  period: BudgetPeriod
  onChange: (period: BudgetPeriod) => void
}

/** Le mois affiché (« Décembre 2026 »), parmi le mois en cours et les onze suivants. */
export function BudgetPeriodSelect({
  period,
  onChange,
}: BudgetPeriodSelectProps) {
  return (
    <label>
      Mois
      <select
        value={periodKey(period)}
        onChange={e => onChange(parsePeriodKey(e.target.value))}
      >
        {periodOptions().map(option => (
          <option key={periodKey(option)} value={periodKey(option)}>
            {periodLabel(option)}
          </option>
        ))}
      </select>
    </label>
  )
}
