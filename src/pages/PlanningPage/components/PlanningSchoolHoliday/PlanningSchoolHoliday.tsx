import type { CSSProperties } from "react"
import type { SchoolHolidayPlacement } from "../../../../planning/schoolHolidays"
import "../../taskCategories.css"
import "./PlanningSchoolHoliday.css"

interface PlanningSchoolHolidayProps {
  placement: SchoolHolidayPlacement
  /** « Vacances de Noël (zone C) ». */
  label: string
  /** Lignes de la grille de son premier et de son dernier jour affichés (voir gridRows.ts). */
  rows: { first: number; last: number }
}

/**
 * Des vacances scolaires : une bande verticale discrète, aux couleurs off,
 * le long des dates de leurs jours, leur nom écrit dans sa longueur. Ni
 * modifiables ni déplaçables : elles viennent de l'API du ministère.
 */
export function PlanningSchoolHoliday({
  placement,
  label,
  rows,
}: PlanningSchoolHolidayProps) {
  const classes = [
    "planning-school-holiday",
    "task-category--off",
    placement.startsBefore && "planning-school-holiday--starts-before",
    placement.endsAfter && "planning-school-holiday--ends-after",
  ]
    .filter(Boolean)
    .join(" ")

  // Exception à la règle "pas de CSS inline" (voir AGENTS.md) : seules ses
  // lignes de jours dans la grille passent par style, tout le dessin reste
  // dans le .css. Le cast est nécessaire, CSSProperties ne connaît pas les
  // variables CSS.
  const placementStyle = {
    "--first-row": rows.first,
    "--row-span": rows.last - rows.first + 1,
  } as CSSProperties

  return (
    <div className={classes} style={placementStyle} title={label}>
      <span className="planning-school-holiday-label">{label}</span>
    </div>
  )
}
