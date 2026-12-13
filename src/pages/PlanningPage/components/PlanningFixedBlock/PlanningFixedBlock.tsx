import "../../taskCategories.css"
import "../PlanningTaskBlock/PlanningTaskBlock.css"
import "./PlanningFixedBlock.css"

/** Jour férié (allure d'une tâche off) ou anniversaire (indigo). */
export type PlanningFixedBlockKind = "holiday" | "birthday"

const KIND_CLASSES: Record<PlanningFixedBlockKind, string> = {
  holiday: "task-category--off",
  birthday: "planning-fixed--birthday",
}

interface PlanningFixedBlockProps {
  kind: PlanningFixedBlockKind
  /** « Noël », « 🎂 Maman (63 ans) »… */
  label: string
}

/**
 * Un jour férié ou un anniversaire, en tête de la ligne de son jour : il a
 * l'allure d'une tâche, mais il vient d'ailleurs (calculé, ou saisi dans
 * l'onglet Anniversaires des calendriers), donc ni modifiable ni déplaçable.
 */
export function PlanningFixedBlock({ kind, label }: PlanningFixedBlockProps) {
  return (
    <div className={`planning-task planning-fixed ${KIND_CLASSES[kind]}`}>
      <span className="planning-task-title" title={label}>
        {label}
      </span>
    </div>
  )
}
