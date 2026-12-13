import { Page, StyleSheet, Text, View } from "@react-pdf/renderer"
import {
  BIRTHDAY,
  DAY_OFF,
  DEATH,
  FESTIVE,
  INK,
  INK_LIGHT,
  LINE,
  PAPER,
  POOL,
  SCHOOL_HOLIDAY,
} from "../../colors"
import { WEEKDAY, type Weekday } from "../../constants/weekdays"
import { monthGrid, monthName, weekdayNames } from "../../dates"
import { CALENDAR_LANGUAGES } from "../../calendar/languages"
import { showsSchoolHolidays } from "../../calendar/schoolHolidays"
import {
  POOL_NAME,
  poolHoursOn,
  poolSchedulesForMonthWeekday,
} from "../../events/pool"
import { schedulesForWeekday } from "../../events/schedules"
import type { Schedule } from "../../events/schedules.type"
import type { LifeEventEntry } from "../../lifeEvents/types"
import type { SchoolHoliday } from "../../schoolHolidays/types"
import { schoolHolidayLabel } from "../../schoolHolidays/wording"
import type { SchoolZone } from "../../schoolHolidays/zones"
import type { CalendarSettings } from "../../types"
import {
  eventsForDay,
  type CalendarLifeEventKey,
  lifeEventKinds,
  lifeEventLabel,
  lifeEventsForDay,
  publicHolidaysFor,
  schoolHolidaySegments,
} from "./calendarData"
import { backgroundForMonth } from "../shared/monthBackgrounds"
import { PageBackground } from "../shared/PageBackground"
import { RainbowBar, SURFACE } from "../shared/shared"
import { languageFont } from "./languageFont"
import { WeekdayHeaderCell } from "./WeekdayHeaderCell"

const styles = StyleSheet.create({
  // Fond de la page (couleur de secours visible sous l'image de fond, le temps qu'elle charge).
  page: {
    backgroundColor: PAPER,
    color: INK,
    fontFamily: "PatrickHand",
    flexDirection: "column",
  },
  // Conteneur de tout le contenu (au-dessus de l'image de fond), avec la marge de la page.
  pageContent: {
    flexGrow: 1,
    flexDirection: "column",
    padding: 8,
  },
  // Bloc d'en-tête : titre du mois + liseré coloré en dessous.
  header: {
    flexDirection: "column",
    marginBottom: 8,
    marginLeft: 40,
  },
  // Titre "<mois> <année>" en haut de page.
  monthTitle: {
    fontFamily: "BadScript",
    fontSize: 16,
    textTransform: "capitalize",
    marginLeft: 40,
  },
  // Équivalent du liseré sous le titre de l'app (.app-title-row)
  titleUnderline: {
    flexDirection: "row",
    width: 170,
    height: 2,
  },
  // Cadre englobant toute la grille du mois (en-tête des jours de la semaine + semaines).
  grid: {
    flexGrow: 1,
    backgroundColor: SURFACE,
    borderWidth: 1,
    borderColor: LINE,
  },
  // Liseré coloré en haut de la grille, comme sur les cartes de l'app
  gridAccent: {
    flexDirection: "row",
    height: 3,
  },
  // Ligne d'en-tête avec le nom de chaque jour de la semaine (une WeekdayHeaderCell par colonne).
  weekdayRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: LINE,
  },
  // Une ligne de la grille = une semaine (7 jours, lundi à dimanche).
  week: {
    flexDirection: "row",
    flexGrow: 1,
    borderTopWidth: 1,
    borderTopColor: LINE,
  },
  // La toute première semaine du mois n'a pas de bordure supérieure (déjà celle de la grille).
  firstWeek: {
    borderTopWidth: 0,
  },
  // Une cellule de la grille = un jour du mois (ou une cellule vide de padding hors mois).
  dayCell: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: LINE,
    padding: 3,
  },
  // La toute première cellule d'une semaine (lundi) n'a pas de bordure gauche.
  firstDayCell: {
    borderLeftWidth: 0,
  },
  // Fond légèrement plus sombre (pink-orchid translucide) des cases week-end et jour férié.
  dayOffCell: {
    backgroundColor: DAY_OFF,
  },
  // Coin haut-droit de la cellule, en absolu : numéro du jour, et mention "férié" en
  // dessous si besoin. Hors du flux, la première ligne d'événement démarre ainsi tout
  // en haut de la cellule.
  dayCorner: {
    position: "absolute",
    top: 0,
    right: 3,
    flexDirection: "column",
    alignItems: "flex-end",
  },
  // Numéro du jour.
  dayNumber: {
    fontFamily: "BadScript",
    fontSize: 14,
  },
  // Mention "férié" sous le numéro du jour.
  holidayTag: {
    fontFamily: "PatrickHand",
    fontWeight: "normal",
    fontSize: 10,
    color: INK_LIGHT,
    marginTop: -2,
  },
  // Ligne de texte d'un événement personnalisé (settings.events) dans une cellule jour.
  event: {
    fontSize: 8,
    lineHeight: 1.15,
    color: INK,
  },
  // Ligne de texte d'un événement de vie (anniversaire / décès / jour de fête) dans une cellule jour.
  lifeEvent: {
    fontSize: 8,
    lineHeight: 1.15,
  },
  // « Piscine fermée » dans la case d'un jour de fermeture (férié, Pâques, Pentecôte).
  poolClosed: {
    fontSize: 8,
    lineHeight: 1.15,
    color: POOL,
  },
  // Vacances scolaires d'une semaine : leur libellé au-dessus d'un trait qui
  // court sur leurs jours, en bas de la ligne de la semaine, par-dessus ses
  // cases. Position et largeur posées par jour couvert (voir MonthPage).
  schoolHoliday: {
    position: "absolute",
    paddingHorizontal: 3,
  },
  schoolHolidayLabel: {
    fontSize: 7,
    lineHeight: 1,
    color: INK,
  },
  schoolHolidayLine: {
    height: 2,
    backgroundColor: SCHOOL_HOLIDAY,
    borderRadius: 1,
  },
  // Couleur du texte pour un anniversaire (lifeEventKinds "birthday").
  birthday: {
    color: BIRTHDAY,
  },
  // Couleur du texte pour un décès (lifeEventKinds "death").
  death: {
    color: DEATH,
  },
  // Couleur du texte pour un jour de fête (lifeEventKinds "festive").
  festive: {
    color: FESTIVE,
  },
})

// Hauteur d'une période de vacances (libellé de 7 pt + trait de 2 pt, et un
// peu d'air) : la suivante de la même semaine se pose au-dessus.
const SCHOOL_HOLIDAY_LEVEL_HEIGHT = 11

// Couleur du texte par type d'événement de vie (voir lifeEventKinds).
const LIFE_EVENT_STYLE: Record<CalendarLifeEventKey, typeof styles.birthday> = {
  birthday: styles.birthday,
  death: styles.death,
  festive: styles.festive,
}

interface MonthPageProps {
  settings: CalendarSettings
  /** Anniversaires et décès enregistrés en base, affichés selon les réglages. */
  lifeEvents: LifeEventEntry[]
  /** Vacances scolaires de la période (vide quand elles ne sont pas demandées). */
  schoolHolidays: SchoolHoliday[]
  schoolZone: SchoolZone
  year: number
  month: number
}

export function MonthPage({
  settings,
  lifeEvents,
  schoolHolidays,
  schoolZone,
  year,
  month,
}: MonthPageProps) {
  const enabledLifeEventKinds = lifeEventKinds(lifeEvents).filter(kind =>
    kind.isEnabled(settings),
  )
  const weeks = monthGrid(year, month)
  const { locale } = CALENDAR_LANGUAGES[settings.language]
  const weekdays = weekdayNames(locale)
  const publicHolidays = publicHolidaysFor(settings, year)
  // Toujours reçues quand les horaires sont demandés (la piscine en dépend),
  // tracées seulement si la case Vacances scolaires est cochée.
  const shownSchoolHolidays = showsSchoolHolidays(settings)
    ? schoolHolidays
    : []

  function weekdaySchedules(weekday: Weekday): Schedule[] {
    if (!settings.includeSchedules) return []
    const days = weeks.flatMap(week =>
      week[weekday].day === null ? [] : [week[weekday].day],
    )
    return [
      ...schedulesForWeekday(weekday),
      ...poolSchedulesForMonthWeekday(
        year,
        month,
        weekday,
        days,
        schoolHolidays,
      ),
    ]
  }

  // L'image envoyée par l'utilisateur remplace l'image par défaut ;
  // sans upload, l'image par défaut du mois est utilisée en fond de page.
  const backgroundImage = settings.illustration ?? backgroundForMonth(month)

  return (
    <Page size="A4" orientation="landscape" style={styles.page}>
      {settings.showBackground && <PageBackground src={backgroundImage} />}

      <View style={styles.pageContent}>
        <View style={styles.header}>
          <Text style={[styles.monthTitle, ...languageFont(settings.language)]}>
            {monthName(month, locale)} {year}
          </Text>
          <RainbowBar style={styles.titleUnderline} />
        </View>

        <View style={styles.grid}>
          <RainbowBar style={styles.gridAccent} />
          <View style={styles.weekdayRow}>
            {weekdays.map((name, weekday) => (
              <WeekdayHeaderCell
                key={name}
                name={name}
                language={settings.language}
                // weekdayNames liste les jours de lundi (0) à dimanche (6).
                schedules={weekdaySchedules(weekday as Weekday)}
              />
            ))}
          </View>
          {weeks.map((week, weekIndex) => (
            <View
              key={weekIndex}
              style={
                weekIndex === 0 ? [styles.week, styles.firstWeek] : styles.week
              }
            >
              {week.map(({ day, iso, weekday }, cellIndex) => {
                const isHoliday =
                  day !== null &&
                  lifeEventsForDay(publicHolidays, month, day).length > 0
                const isWeekend =
                  weekday === WEEKDAY.SAMEDI || weekday === WEEKDAY.DIMANCHE
                const cellStyle = [
                  styles.dayCell,
                  ...(cellIndex === 0 ? [styles.firstDayCell] : []),
                  // Case teintée seulement pour un vrai jour (pas les cases vides hors mois).
                  ...(day !== null && (isWeekend || isHoliday)
                    ? [styles.dayOffCell]
                    : []),
                ]
                return (
                  <View key={cellIndex} style={cellStyle}>
                    {day !== null && iso !== null ? (
                      <>
                        {enabledLifeEventKinds.map(kind =>
                          lifeEventsForDay(kind.events, month, day).map(
                            event => (
                              <Text
                                key={`${kind.key}-${event.name}`}
                                style={[
                                  styles.lifeEvent,
                                  LIFE_EVENT_STYLE[kind.key],
                                ]}
                              >
                                {lifeEventLabel(
                                  kind.emoji ?? "",
                                  event,
                                  year,
                                  kind.showAge,
                                )}
                              </Text>
                            ),
                          ),
                        )}
                        {eventsForDay(settings.events, day, iso, weekday).map(
                          event => (
                            <Text
                              key={event.id}
                              style={[
                                styles.event,
                                {
                                  color:
                                    event.color ??
                                    (event.rule.kind === "daily"
                                      ? INK_LIGHT
                                      : INK),
                                },
                              ]}
                            >
                              • {event.label}
                            </Text>
                          ),
                        )}
                        {settings.includeSchedules &&
                        poolHoursOn(year, month, day, schoolHolidays) ===
                          null ? (
                          <Text style={styles.poolClosed}>
                            {POOL_NAME} fermée
                          </Text>
                        ) : null}
                        {/* Rendu en dernier pour rester lisible par-dessus une ligne d'événement qui le chevaucherait. */}
                        <View style={styles.dayCorner}>
                          <Text style={styles.dayNumber}>{day}</Text>
                          {isHoliday ? (
                            <Text style={styles.holidayTag}>férié</Text>
                          ) : null}
                        </View>
                      </>
                    ) : null}
                  </View>
                )
              })}
              {schoolHolidaySegments(week, shownSchoolHolidays).map(segment => (
                <View
                  key={segment.holiday.startDate}
                  style={[
                    styles.schoolHoliday,
                    // Seule exception aux styles du StyleSheet : la place du
                    // trait dépend des jours couverts dans la semaine.
                    {
                      left: `${(segment.firstColumn / 7) * 100}%`,
                      width: `${(segment.columnCount / 7) * 100}%`,
                      bottom: 2 + segment.level * SCHOOL_HOLIDAY_LEVEL_HEIGHT,
                    },
                  ]}
                >
                  <Text style={styles.schoolHolidayLabel}>
                    {schoolHolidayLabel(segment.holiday, schoolZone)}
                  </Text>
                  <View style={styles.schoolHolidayLine} />
                </View>
              ))}
            </View>
          ))}
        </View>
      </View>
    </Page>
  )
}
