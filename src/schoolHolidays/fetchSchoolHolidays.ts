// Vacances scolaires via l'API publique du ministère de l'Éducation nationale
// (sans clé, appelable depuis le navigateur), jeu de données « Calendrier
// scolaire », licence Etalab 2.0 :
// https://data.education.gouv.fr/explore/dataset/fr-en-calendrier-scolaire/

import { addDays } from "../dates"
import type { SchoolHoliday } from "./types"
import type { SchoolZone } from "./zones"

const RECORDS_URL =
  "https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-calendrier-scolaire/records"

/** Partie d'une ligne de la réponse lue ici. */
interface HolidayRecord {
  description: string
  /** Instant UTC du premier jour, minuit à Paris (22 h ou 23 h UTC la veille). */
  start_date: string
  /** Instant UTC du jour de la reprise, minuit à Paris. */
  end_date: string | null
  /** « - », « Élèves », « Enseignants »… : seules comptent les dates des élèves. */
  population: string
}

/** Assez pour une zone sur plusieurs années (une dizaine de lignes par an et par académie). */
const PAGE_SIZE = 100

/**
 * Le jour d'un minuit à Paris donné en UTC (22 h ou 23 h UTC la veille,
 * selon l'heure d'été) : décalé de 12 h, l'instant retombe dans son jour UTC,
 * sans calcul de fuseau.
 */
function parisDayOf(utcInstant: string): string {
  const shifted = new Date(Date.parse(utcInstant) + 12 * 60 * 60 * 1000)
  return shifted.toISOString().slice(0, 10)
}

function toHoliday(record: HolidayRecord): SchoolHoliday {
  const startDate = parisDayOf(record.start_date)
  // La fin est le jour de la reprise. Sans fin, ou avec une fin égale au
  // début (un pont d'un jour, ou le « Début des Vacances d'Été » d'une année
  // dont la rentrée n'est pas encore fixée), la période tient en un jour.
  const resumeDate =
    record.end_date === null ? startDate : parisDayOf(record.end_date)
  const endDate = resumeDate > startDate ? addDays(resumeDate, -1) : startDate
  return { label: record.description, startDate, endDate }
}

/**
 * Les vacances d'une zone qui touchent la période du `from` au `to` (ISO,
 * inclus), triées par date. Le ministère donne une ligne par académie : les
 * périodes identiques n'en font qu'une. Rejetée avec un message à afficher.
 */
export async function fetchSchoolHolidays(
  zone: SchoolZone,
  from: string,
  to: string,
): Promise<SchoolHoliday[]> {
  const params = new URLSearchParams({
    where: `zones = "Zone ${zone}" and end_date >= date'${from}' and start_date <= date'${to}' and not population like "Enseignants*"`,
    select: "description, start_date, end_date, population",
    group_by: "description, start_date, end_date, population",
    order_by: "start_date",
    limit: String(PAGE_SIZE),
  })
  const response = await fetch(`${RECORDS_URL}?${params}`)
  if (!response.ok) {
    throw new Error(
      `Vacances scolaires indisponibles (erreur ${response.status}).`,
    )
  }
  const { results } = (await response.json()) as { results: HolidayRecord[] }
  const holidays = results.map(toHoliday)
  return holidays.filter(
    (holiday, index) =>
      holidays.findIndex(
        other =>
          other.label === holiday.label &&
          other.startDate === holiday.startDate &&
          other.endDate === holiday.endDate,
      ) === index,
  )
}
