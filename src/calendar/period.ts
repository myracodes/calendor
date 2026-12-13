import { addMonths, daysInMonth, toIso } from "../dates"
import { MONTH } from "../constants/months"
import type { CalendarSettings } from "../types"

/** Premier et dernier jour (ISO, inclus) couverts par un calendrier annuel ou mensuel. */
export function calendarPeriod(settings: CalendarSettings): {
  from: string
  to: string
} {
  if (settings.format === "annual") {
    return {
      from: toIso(settings.year, MONTH.JANVIER, 1),
      to: toIso(settings.year, MONTH.DÉCEMBRE, 31),
    }
  }
  const last = addMonths(
    settings.year,
    settings.startMonth,
    settings.monthCount - 1,
  )
  return {
    from: toIso(settings.year, settings.startMonth, 1),
    to: toIso(last.year, last.month, daysInMonth(last.year, last.month)),
  }
}
