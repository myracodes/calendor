import type { CalendarSettings } from "../types"
import { showsFrenchContent } from "./languages"

/** Le PDF trace-t-il les vacances scolaires ? Mensuel ou annuel, en français, case cochée. */
export function showsSchoolHolidays(settings: CalendarSettings): boolean {
  return (
    settings.includeSchoolHolidays &&
    settings.format !== "weekly" &&
    showsFrenchContent(settings.language)
  )
}

/**
 * Faut-il charger les vacances pour ce PDF ? Pour les tracer, ou pour les
 * horaires de la piscine du calendrier mensuel, qui en dépendent.
 */
export function needsSchoolHolidays(settings: CalendarSettings): boolean {
  return (
    showsSchoolHolidays(settings) ||
    (settings.includeSchedules && settings.format === "monthly")
  )
}
