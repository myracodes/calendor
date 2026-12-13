import type { User } from "@supabase/supabase-js"
import {
  saveSchoolZone,
  schoolZoneOf,
} from "../../../../schoolHolidays/schoolZone"
import { isSchoolZone, SCHOOL_ZONES } from "../../../../schoolHolidays/zones"
import type { useToast } from "../../../../shared/Toast/useToast"
import { useInlineAction } from "../../../../shared/useInlineAction"

interface SchoolZoneSelectProps {
  user: User
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * La zone des vacances scolaires affichées par l'app, enregistrée dès qu'on
 * en choisit une : un choix dans une liste ne se tape pas, rien à valider.
 */
export function SchoolZoneSelect({ user, showToast }: SchoolZoneSelectProps) {
  const { busy, run } = useInlineAction(showToast)

  function change(value: string) {
    if (!isSchoolZone(value)) return
    run(async () => {
      await saveSchoolZone(value)
      showToast("success", `Vacances scolaires : zone ${value}.`)
    })
  }

  return (
    <label>
      Zone des vacances scolaires
      <select
        value={schoolZoneOf(user)}
        disabled={busy}
        onChange={e => change(e.target.value)}
      >
        {SCHOOL_ZONES.map(zone => (
          <option key={zone} value={zone}>
            Zone {zone}
          </option>
        ))}
      </select>
    </label>
  )
}
