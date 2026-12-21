import type { CSSProperties, ReactNode } from "react"
import plusIcon from "../../../../assets/icons/plus.svg"
import { WEEKDAY } from "../../../../constants/weekdays"
import { weekdayOfIso } from "../../../../dates"
import { longDay, shortDay } from "../../../../planning/wording"
import { PlanningFixedBlock } from "../PlanningFixedBlock/PlanningFixedBlock"
import "./PlanningDayRow.css"

interface PlanningDayRowProps {
  /** Le jour, au format ISO « aaaa-mm-jj ». */
  day: string
  /** Sa ligne dans la grille, 1 = la première (voir gridRows.ts). */
  row: number
  /** Premier jour affiché de son mois : juste sous l'intitulé du mois. */
  firstOfMonth: boolean
  today: string
  /** Nom du jour férié qui tombe ce jour-là, absent sinon. */
  publicHoliday?: string
  /** Libellés des anniversaires du jour (« 🎂 Maman (63 ans) »), vide s'il n'y en a pas. */
  birthdays: string[]
  /** Couloirs des tâches de plusieurs jours occupés ce jour-là (voir lanesUsedOn), que ses tâches laissent à leur gauche. */
  lanesBefore: number
  onAdd: () => void
  /** Ses tâches d'un seul jour, dans leur ordre. */
  children: ReactNode
}

/**
 * La ligne d'un jour : sa date à gauche, puis son jour férié et ses
 * anniversaires s'il en a, et ses tâches d'un seul jour, qui passent à la
 * ligne quand elles ne tiennent plus en largeur. Ils commencent après les
 * tâches de plusieurs jours en cours ce jour-là, ou juste après la date s'il
 * n'y en a pas. Tout autour d'elles, un clic ouvre l'ajout d'une tâche ce
 * jour-là.
 */
export function PlanningDayRow({
  day,
  row,
  firstOfMonth,
  today,
  publicHoliday,
  birthdays,
  lanesBefore,
  onAdd,
  children,
}: PlanningDayRowProps) {
  const weekday = weekdayOfIso(day)

  const classes = [
    "planning-day",
    day === today && "planning-day--today",
    weekday >= WEEKDAY.SAMEDI && "planning-day--weekend",
    // Pas de trait de semaine sous l'intitulé d'un mois, qui sépare déjà.
    weekday === WEEKDAY.LUNDI && !firstOfMonth && "planning-day--week-start",
  ]
    .filter(Boolean)
    .join(" ")

  // Exception à la règle "pas de CSS inline" (voir AGENTS.md) : seules la
  // ligne du jour dans la grille et la colonne où commencent ses tâches
  // passent par style, tout le dessin reste dans le .css. Le cast est
  // nécessaire, CSSProperties ne connaît pas les variables CSS.
  const rowStyle = {
    "--day-row": row,
    // + 2 : la grille commence par la colonne des dates.
    "--tasks-column": lanesBefore + 2,
  } as CSSProperties

  return (
    // data-planning-day : dit à useTaskDrag sur quel jour est le pointeur.
    <div className={classes} style={rowStyle} data-planning-day={day}>
      <span className="planning-day-label">{shortDay(day)}</span>
      <button
        type="button"
        className="planning-day-add"
        aria-label={`Ajouter une tâche le ${longDay(day)}`}
        title="Ajouter une tâche"
        onClick={onAdd}
      >
        {/* alt vide : le bouton porte déjà le libellé (aria-label). */}
        <img src={plusIcon} alt="" />
      </button>
      <div className="planning-day-tasks">
        {publicHoliday !== undefined && (
          <PlanningFixedBlock kind="holiday" label={publicHoliday} />
        )}
        {birthdays.map(birthday => (
          <PlanningFixedBlock key={birthday} kind="birthday" label={birthday} />
        ))}
        {children}
      </div>
    </div>
  )
}
