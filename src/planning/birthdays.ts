// Anniversaires (de naissance, pas les décès) affichés par le planning, tirés
// de l'onglet Anniversaires des calendriers (table life_events) : ils ne se
// modifient pas depuis le planning.

import { daysInMonth, toIso } from "../dates"
import { formatBirthday } from "../home/format"
import type { LifeEventEntry } from "../lifeEvents/types"
import type { DayRange } from "./range"

/** Les anniversaires de la fenêtre : leurs libellés (« 🎂 Maman (63 ans) »), par jour ISO « aaaa-mm-jj ». */
export function birthdaysIn(
  lifeEvents: LifeEventEntry[],
  range: DayRange,
): Map<string, string[]> {
  const birthdays = new Map<string, string[]>()
  const firstYear = Number(range.from.slice(0, 4))
  const lastYear = Number(range.to.slice(0, 4))
  for (let year = firstYear; year <= lastYear; year++) {
    for (const event of lifeEvents) {
      if (event.kind !== "birthday") continue
      // Le 29 février ne tombe que les années bissextiles, comme sur l'accueil.
      if (event.day > daysInMonth(year, event.month)) continue
      const day = toIso(year, event.month, event.day)
      if (day < range.from || day > range.to) continue
      birthdays.set(day, [
        ...(birthdays.get(day) ?? []),
        formatBirthday(event, year),
      ])
    }
  }
  return birthdays
}
