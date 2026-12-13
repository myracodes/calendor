import { StyleSheet, Text, View } from "@react-pdf/renderer"
import type { CalendarLanguage } from "../../calendar/languages"
import { INK, SCHEDULE } from "../../colors"
import type { Schedule } from "../../events/schedules.type"
import { languageFont } from "./languageFont"

const styles = StyleSheet.create({
  // Cellule d'en-tête d'une colonne jour, en haut de la grille du mois (une par jour de la semaine).
  cell: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  // Nom du jour de la semaine (ex. "lundi"), centré dans la cellule.
  name: {
    fontFamily: "BadScript",
    fontSize: 10,
    textTransform: "capitalize",
    color: INK,
  },
  // Ligne d'horaire récurrent sous le nom du jour (ex. "L'écume 11h-19h"), colorée par lieu.
  schedule: {
    fontSize: 6.5,
    lineHeight: 1.2,
    textAlign: "center",
  },
})

/** "L'écume 11h-19h", ou juste "Marché" quand aucun horaire n'est renseigné. */
function scheduleLabel(schedule: Schedule): string {
  return schedule.hours ? `${schedule.name} ${schedule.hours}` : schedule.name
}

// Chaque lieu peut avoir sa propre couleur (voir src/events/schedules.ts) ;
// on la transforme en style via StyleSheet.create, mis en cache par couleur,
// plutôt que d'injecter un objet de style directement dans le JSX.
const scheduleColorStyles = new Map<string, { color: string }>()
function scheduleColorStyle(color: string) {
  let style = scheduleColorStyles.get(color)
  if (!style) {
    style = StyleSheet.create({ text: { color } }).text
    scheduleColorStyles.set(color, style)
  }
  return style
}

interface WeekdayHeaderCellProps {
  name: string
  language: CalendarLanguage
  /** Horaires affichés sous le nom (vide quand les horaires ne sont pas demandés). */
  schedules: Schedule[]
}

/** En-tête d'une colonne de jour : son nom, et les horaires récurrents qui s'y rattachent. */
export function WeekdayHeaderCell({
  name,
  language,
  schedules,
}: WeekdayHeaderCellProps) {
  return (
    <View style={styles.cell}>
      <Text style={[styles.name, ...languageFont(language)]}>{name}</Text>
      {schedules.map(schedule => (
        <Text
          key={`${schedule.name}-${schedule.hours ?? ""}`}
          style={[
            styles.schedule,
            scheduleColorStyle(schedule.color ?? SCHEDULE),
          ]}
        >
          {scheduleLabel(schedule)}
        </Text>
      ))}
    </View>
  )
}
