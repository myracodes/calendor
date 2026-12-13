import { MONTH } from "../constants/months"
import { addMonths } from "../dates"
import type { CalendarFormat, CalendarSettings } from "../types"

// Raccourcis du choix « Période » de la page Calendriers. « Personnalisée »
// n'en est pas un : elle laisse saisir année, premier mois et nombre de mois.

export type PeriodPresetKey = "nextMonth" | "nextSixMonths" | "nextYear"

type PeriodValues = Pick<CalendarSettings, "year" | "startMonth" | "monthCount">

interface PeriodPreset {
  key: PeriodPresetKey
  label: string
  /** Formats où le raccourci a un sens : l'annuel ne connaît que l'année. */
  formats: CalendarFormat[]
  values: (today: Date) => PeriodValues
}

function nextMonths(today: Date, monthCount: number): PeriodValues {
  const start = addMonths(today.getFullYear(), today.getMonth() + 1, 1)
  return { year: start.year, startMonth: start.month, monthCount }
}

export const PERIOD_PRESETS: PeriodPreset[] = [
  {
    key: "nextMonth",
    label: "Le mois prochain",
    formats: ["monthly"],
    values: today => nextMonths(today, 1),
  },
  {
    key: "nextSixMonths",
    label: "Les 6 prochains mois",
    formats: ["monthly"],
    values: today => nextMonths(today, 6),
  },
  {
    key: "nextYear",
    label: "L'année prochaine",
    formats: ["monthly", "annual"],
    values: today => ({
      year: today.getFullYear() + 1,
      startMonth: MONTH.JANVIER,
      monthCount: 12,
    }),
  },
]

export function periodPresetsFor(format: CalendarFormat): PeriodPreset[] {
  return PERIOD_PRESETS.filter(preset => preset.formats.includes(format))
}
