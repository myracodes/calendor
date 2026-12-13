import { LIBRARY, MARKET } from "../colors"
import { WEEKDAY } from "../constants/weekdays"
import type { Schedule } from "./schedules.type"

/**
 * Horaires et rendez-vous hebdomadaires (marché, bibliothèque, commerces…)
 * affichés sous le nom de chaque jour de la semaine. La piscine, dont les
 * horaires changent pendant les vacances, vit dans pool.ts.
 */
export const SCHEDULES: Schedule[] = [
  { name: "Marché", weekday: WEEKDAY.MERCREDI, color: MARKET },
  { name: "Marché", weekday: WEEKDAY.SAMEDI, color: MARKET },
  { name: "L'écume", weekday: WEEKDAY.VENDREDI, hours: "14h-18h" },
  { name: "L'écume", weekday: WEEKDAY.SAMEDI, hours: "11h-19h" },
  {
    name: "Bibliothèque",
    weekday: WEEKDAY.MARDI,
    hours: "15h-20h",
    color: LIBRARY,
  },
  {
    name: "Bibliothèque",
    weekday: WEEKDAY.MERCREDI,
    hours: "10h-18h",
    color: LIBRARY,
  },
  {
    name: "Bibliothèque",
    weekday: WEEKDAY.JEUDI,
    hours: "15h-20h",
    color: LIBRARY,
  },
  {
    name: "Bibliothèque",
    weekday: WEEKDAY.VENDREDI,
    hours: "15h-18h",
    color: LIBRARY,
  },
  {
    name: "Bibliothèque",
    weekday: WEEKDAY.SAMEDI,
    hours: "10h-18h",
    color: LIBRARY,
  },
]

/** Horaires récurrents pour un jour de la semaine donné (0 = lundi … 6 = dimanche). */
export function schedulesForWeekday(weekday: number): Schedule[] {
  return SCHEDULES.filter(schedule => schedule.weekday === weekday)
}
