import {
  formatBirthday,
  formatLongDate,
  formatTime,
} from "../../../../home/format"
import {
  birthdaysOn,
  publicHolidayOn,
  schedulesOn,
} from "../../../../home/today"
import type { LifeEventEntry } from "../../../../lifeEvents/types"
import type { SchoolHoliday } from "../../../../schoolHolidays/types"
import { Card } from "../../../../shared/Card/Card"
import { useDoubleTap } from "../../../../shortcuts/useDoubleTap"
import "./TodayCard.css"

interface TodayCardProps {
  now: Date
  /** Anniversaires et décès enregistrés en base (vide tant qu'ils chargent). */
  lifeEvents: LifeEventEntry[]
  /** Échec du chargement des anniversaires : signalé à leur place. */
  lifeEventsError: string | null
  /** Vacances scolaires du jour, null tant qu'elles chargent ou si leur chargement a échoué. */
  schoolHolidays: SchoolHoliday[] | null
  /** Échec du chargement des vacances : la piscine n'est pas affichée, on dit pourquoi. */
  schoolHolidaysError: string | null
  /** Double-clic / double-toucher sur la date : affiche les pages cachées. */
  onDateDoubleTap: () => void
}

/**
 * La journée en deux colonnes : à gauche la date, l'heure, le jour férié et les anniversaires ;
 * à droite les horaires hebdomadaires du jour (marché, bibliothèque, piscine…).
 */
export function TodayCard({
  now,
  lifeEvents,
  lifeEventsError,
  schoolHolidays,
  schoolHolidaysError,
  onDateDoubleTap,
}: TodayCardProps) {
  const dateTapHandlers = useDoubleTap(onDateDoubleTap)
  const holiday = publicHolidayOn(now)
  const birthdays = birthdaysOn(lifeEvents, now)
  const schedules = schedulesOn(now, schoolHolidays)

  return (
    <Card variantColor="sun">
      <div className="today-card-columns">
        <div className="today-card-column">
          <h2 className="today-card-date" {...dateTapHandlers}>
            {formatLongDate(now)}
          </h2>
          <p className="today-card-time">{formatTime(now)}</p>
          {holiday !== undefined && (
            <p className="today-card-holiday">Jour férié : {holiday.name}</p>
          )}
          {birthdays.length > 0 && (
            <ul className="today-card-list">
              {birthdays.map(birthday => (
                <li key={birthday.id}>
                  {formatBirthday(birthday, now.getFullYear())}
                </li>
              ))}
            </ul>
          )}
          {lifeEventsError !== null && (
            <p className="hint">
              Anniversaires non chargés : {lifeEventsError}
            </p>
          )}
        </div>
        <div className="today-card-column today-card-schedules">
          {schedules.length === 0 ? (
            <p className="hint">Rien de prévu aujourd'hui.</p>
          ) : (
            <ul className="today-card-list">
              {schedules.map(schedule => (
                <li key={schedule.name}>
                  <span className="today-card-list-label">{schedule.name}</span>
                  {schedule.hours !== undefined && ` : ${schedule.hours}`}
                </li>
              ))}
            </ul>
          )}
          {schoolHolidaysError !== null && (
            <p className="hint">
              Horaires de la piscine indisponibles (vacances scolaires non
              chargées) : {schoolHolidaysError}
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}
