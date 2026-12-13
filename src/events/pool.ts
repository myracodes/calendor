import { POOL } from "../colors"
import { MONTH } from "../constants/months"
import { WEEKDAY, type Weekday } from "../constants/weekdays"
import { toIso, weekdayOf } from "../dates"
import type { SchoolHoliday } from "../schoolHolidays/types"
import { easterSunday, publicHolidaysForYear } from "./publicHolidays"
import type { Schedule } from "./schedules.type"

/**
 * Horaires de la piscine, qui changent selon la période : semaine d'école,
 * petites vacances (Toussaint, hiver, printemps) ou vacances d'été. Fermée
 * les jours fériés, sauf le 14 juillet et le 15 août.
 */

export const POOL_NAME = "Piscine"

type PoolPeriod = "school" | "holidays" | "summer"

/** Mêmes horaires en semaine d'un côté, le week-end de l'autre. */
function weekdaysAndWeekend(
  weekdays: string,
  weekend: string,
): Record<Weekday, string> {
  return {
    [WEEKDAY.LUNDI]: weekdays,
    [WEEKDAY.MARDI]: weekdays,
    [WEEKDAY.MERCREDI]: weekdays,
    [WEEKDAY.JEUDI]: weekdays,
    [WEEKDAY.VENDREDI]: weekdays,
    [WEEKDAY.SAMEDI]: weekend,
    [WEEKDAY.DIMANCHE]: weekend,
  }
}

const POOL_HOURS: Record<PoolPeriod, Record<Weekday, string>> = {
  school: {
    [WEEKDAY.LUNDI]: "12h-13h30 et 18h-19h30",
    [WEEKDAY.MARDI]: "12h-13h30",
    [WEEKDAY.MERCREDI]: "12h-19h30",
    [WEEKDAY.JEUDI]: "12h-13h30 et 18h-19h30",
    [WEEKDAY.VENDREDI]: "12h-13h30 et 18h-20h30",
    [WEEKDAY.SAMEDI]: "14h30-17h30",
    [WEEKDAY.DIMANCHE]: "9h-12h30",
  },
  holidays: weekdaysAndWeekend(
    "12h-13h30 et 15h-18h30",
    "10h-12h30 et 14h-17h",
  ),
  summer: weekdaysAndWeekend(
    "11h-13h30 et 14h30-19h30",
    "10h-13h30 et 14h30-18h30",
  ),
}

// Noms des vacances tels que les donne l'API de l'Éducation nationale. Les
// vacances de Noël et le pont de l'Ascension gardent les horaires d'école.
const POOL_PERIOD_BY_SCHOOL_HOLIDAY: Record<string, PoolPeriod> = {
  "Vacances de la Toussaint": "holidays",
  "Vacances d'Hiver": "holidays",
  "Vacances de Printemps": "holidays",
  "Vacances d'Été": "summer",
}

// Jours fériés où la piscine reste ouverte, aux horaires de la période.
const OPEN_PUBLIC_HOLIDAYS = [
  { month: MONTH.JUILLET, day: 14 },
  { month: MONTH.AOÛT, day: 15 },
]

// Dimanches de Pâques et de Pentecôte : fermée aussi, sans être fériés.
const PENTECOST_OFFSET_DAYS = 49

function isClosed(year: number, month: number, day: number): boolean {
  const isOpenPublicHoliday = OPEN_PUBLIC_HOLIDAYS.some(
    open => open.month === month && open.day === day,
  )
  const isPublicHoliday = publicHolidaysForYear(year).some(
    holiday => holiday.month === month && holiday.day === day,
  )
  if (isPublicHoliday && !isOpenPublicHoliday) return true

  const easter = easterSunday(year)
  const pentecost = new Date(easter)
  pentecost.setDate(easter.getDate() + PENTECOST_OFFSET_DAYS)
  return [easter, pentecost].some(
    sunday => sunday.getMonth() + 1 === month && sunday.getDate() === day,
  )
}

// weekdayOf renvoie toujours 0 … 6, d'où le cast vers Weekday.
function weekdayOn(year: number, month: number, day: number): Weekday {
  return weekdayOf(year, month, day) as Weekday
}

function periodOn(iso: string, schoolHolidays: SchoolHoliday[]): PoolPeriod {
  const holiday = schoolHolidays.find(
    candidate => iso >= candidate.startDate && iso <= candidate.endDate,
  )
  return holiday === undefined
    ? "school"
    : (POOL_PERIOD_BY_SCHOOL_HOLIDAY[holiday.label] ?? "school")
}

/** Horaires de la piscine un jour donné, null quand elle est fermée. */
export function poolHoursOn(
  year: number,
  month: number,
  day: number,
  schoolHolidays: SchoolHoliday[],
): string | null {
  if (isClosed(year, month, day)) return null
  const period = periodOn(toIso(year, month, day), schoolHolidays)
  return POOL_HOURS[period][weekdayOn(year, month, day)]
}

/** La ligne « Piscine » d'un jour, « fermée » les jours de fermeture. */
export function poolScheduleOn(
  year: number,
  month: number,
  day: number,
  schoolHolidays: SchoolHoliday[],
): Schedule {
  return {
    name: POOL_NAME,
    weekday: weekdayOn(year, month, day),
    hours: poolHoursOn(year, month, day, schoolHolidays) ?? "fermée",
    color: POOL,
  }
}

/**
 * Les lignes « Piscine » sous le nom d'un jour de la semaine, sur la page
 * d'un mois : une seule quand ce jour garde les mêmes horaires tout le mois,
 * sinon une par horaire, celles des vacances marquées comme telles. Les jours
 * de fermeture sont signalés dans leur case, pas ici.
 */
export function poolSchedulesForMonthWeekday(
  year: number,
  month: number,
  weekday: Weekday,
  days: number[],
  schoolHolidays: SchoolHoliday[],
): Schedule[] {
  const hoursByPeriod = new Map<string, PoolPeriod>()
  for (const day of days) {
    if (isClosed(year, month, day)) continue
    const period = periodOn(toIso(year, month, day), schoolHolidays)
    const hours = POOL_HOURS[period][weekday]
    if (!hoursByPeriod.has(hours)) hoursByPeriod.set(hours, period)
  }
  const isMixed = hoursByPeriod.size > 1
  return [...hoursByPeriod].map(([hours, period]) => ({
    name:
      isMixed && period !== "school" ? `${POOL_NAME} (vacances)` : POOL_NAME,
    weekday,
    hours,
    color: POOL,
  }))
}
