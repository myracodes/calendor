import { todayIso } from "../../../../dates"
import { Card } from "../../../../shared/Card/Card"
import type { useToast } from "../../../../shared/Toast/useToast"
import { weightPoints } from "../../../../weight/chartPoints"
import { goalForecast } from "../../../../weight/goalForecast"
import { goalProgress } from "../../../../weight/goalProgress"
import { entriesBetween, periodStart } from "../../../../weight/periods"
import { startPoint } from "../../../../weight/startPoint"
import type { WeightTracking } from "../../../../weight/useWeightTracking"
import { weightChange } from "../../../../weight/weightChange"
import {
  goalForecastLabel,
  goalProgressLabel,
  weightChangeLabel,
  weightChartDescription,
} from "../../../../weight/wording"
import { AddWeightEntryForm } from "../AddWeightEntryForm/AddWeightEntryForm"
import { LineChart } from "../LineChart/LineChart"
import { PeriodSelect } from "../PeriodSelect/PeriodSelect"
import { usePeriod } from "../PeriodSelect/usePeriod"
import { WeightGoalForm } from "../WeightGoalForm/WeightGoalForm"
import { WeightStartForm } from "../WeightStartForm/WeightStartForm"
import "./WeightTrackingCard.css"

interface WeightTrackingCardProps {
  tracking: WeightTracking
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * La card « Suivi » : l'ajout d'une pesée, puis sa courbe sur la période
 * choisie, jusqu'à aujourd'hui, la date de comparaison, l'objectif que la
 * courbe trace en pointillés et les kilos qui restent pour l'atteindre, la
 * date prévue pour y arriver au rythme moyen, et les kilos perdus depuis la
 * date de comparaison (la première pesée, sauf si on choisit un autre jour).
 */
export function WeightTrackingCard({
  tracking,
  showToast,
}: WeightTrackingCardProps) {
  const { entries, goalKg, startOn } = tracking
  const [period, setPeriodId] = usePeriod("weight.period")
  const today = todayIso()
  const start = periodStart(period, entries, today)
  const points = weightPoints(entriesBetween(entries, start, today))
  const progress = goalProgress(entries, goalKg, startOn)
  const change = weightChange(entries, startOn)
  const forecast = goalForecast(entries, goalKg, startOn)

  function renderChart() {
    if (entries.length === 0) {
      return <p className="hint">Pas encore de pesée : ajoute la première.</p>
    }
    if (points.length === 0) {
      return <p className="hint">Aucune pesée sur cette période.</p>
    }
    return (
      <LineChart
        series={[
          {
            id: "weight",
            label: "Poids",
            tone: "accent",
            points,
            startValue: startPoint(entries, startOn),
          },
        ]}
        start={start}
        end={today}
        unit="kg"
        reference={goalKg}
        showWeeklyPace
        description={weightChartDescription(period, points, goalKg)}
      />
    )
  }

  return (
    <Card variantColor="sun">
      <h2>Suivi</h2>
      <AddWeightEntryForm tracking={tracking} showToast={showToast} />
      <PeriodSelect period={period} onChange={setPeriodId} />
      {renderChart()}
      <WeightStartForm tracking={tracking} showToast={showToast} />
      <WeightGoalForm tracking={tracking} showToast={showToast} />
      {(change !== null || progress !== null || forecast !== null) && (
        <div className="weight-tracking-summary">
          {change !== null && (
            <p className="hint">{weightChangeLabel(change)}</p>
          )}
          {progress !== null && (
            <p className="hint">{goalProgressLabel(progress)}</p>
          )}
          {forecast !== null && (
            <p className="hint">{goalForecastLabel(forecast)}</p>
          )}
        </div>
      )}
    </Card>
  )
}
