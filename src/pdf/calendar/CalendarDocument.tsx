import { Document } from "@react-pdf/renderer"
import { CALENDAR_TEXTS } from "../../calendar/languages"
import { addMonths } from "../../dates"
import type { LifeEventEntry } from "../../lifeEvents/types"
import type { SchoolHoliday } from "../../schoolHolidays/types"
import type { SchoolZone } from "../../schoolHolidays/zones"
import type { CalendarSettings } from "../../types"
import { AnnualPage } from "./AnnualPage"
import { MonthPage } from "./MonthPage"
import { WeekPage } from "./WeekPage"

interface CalendarDocumentProps {
  settings: CalendarSettings
  /** Anniversaires et décès enregistrés en base, affichés selon les réglages. */
  lifeEvents: LifeEventEntry[]
  /** Vacances scolaires de la période (vide quand elles ne sont pas demandées). */
  schoolHolidays: SchoolHoliday[]
  /** Leur zone, rappelée dans leur libellé. */
  schoolZone: SchoolZone
}

export function CalendarDocument({
  settings,
  lifeEvents,
  schoolHolidays,
  schoolZone,
}: CalendarDocumentProps) {
  const title = CALENDAR_TEXTS.documentTitle[settings.language]

  if (settings.format === "annual") {
    return (
      <Document title={title}>
        <AnnualPage
          settings={settings}
          lifeEvents={lifeEvents}
          schoolHolidays={schoolHolidays}
          schoolZone={schoolZone}
          year={settings.year}
        />
      </Document>
    )
  }

  if (settings.format === "weekly") {
    return (
      <Document title={title}>
        {Array.from({ length: settings.weekCount }, (_, i) => (
          <WeekPage key={i} language={settings.language} />
        ))}
      </Document>
    )
  }

  const months = Array.from({ length: settings.monthCount }, (_, i) =>
    addMonths(settings.year, settings.startMonth, i),
  )

  return (
    <Document title={title}>
      {months.map(({ year, month }) => (
        <MonthPage
          key={`${year}-${month}`}
          settings={settings}
          lifeEvents={lifeEvents}
          schoolHolidays={schoolHolidays}
          schoolZone={schoolZone}
          year={year}
          month={month}
        />
      ))}
    </Document>
  )
}
