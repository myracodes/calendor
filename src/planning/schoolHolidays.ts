// Vacances scolaires affichées par le planning (src/schoolHolidays/) : une
// bande le long des dates de leurs jours.

import type { SchoolHoliday } from "../schoolHolidays/types"
import { isVisible, type VisibleDays, visibleDays } from "./layout"
import type { DayRange } from "./range"

/** Des vacances placées dans la grille, coupées aux jours affichés. */
export interface SchoolHolidayPlacement extends VisibleDays {
  holiday: SchoolHoliday
}

export function placeSchoolHolidays(
  holidays: SchoolHoliday[],
  range: DayRange,
): SchoolHolidayPlacement[] {
  return holidays
    .filter(holiday => isVisible(holiday, range))
    .map(holiday => ({ holiday, ...visibleDays(holiday, range) }))
}
