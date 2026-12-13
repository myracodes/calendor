import type { SchoolHoliday } from "./types"
import { type SchoolZone, zoneName } from "./zones"

/** « Vacances de Noël (zone C) » : le libellé d'une période sur le calendrier et le planning. */
export function schoolHolidayLabel(
  holiday: SchoolHoliday,
  zone: SchoolZone,
): string {
  return `${holiday.label} (${zoneName(zone)})`
}

/** « Vacances scolaires, zone C » : la légende du trait sur le calendrier annuel. */
export function schoolHolidaysLegend(zone: SchoolZone): string {
  return `Vacances scolaires, ${zoneName(zone)}`
}
