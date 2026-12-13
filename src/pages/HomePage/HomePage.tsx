import { useAuth } from "../../auth/useAuth"
import { monthOf, toIso } from "../../dates"
import { useNow } from "../../home/useNow"
import { useLifeEvents } from "../../lifeEvents/useLifeEvents"
import { schoolZoneOf } from "../../schoolHolidays/schoolZone"
import { useSchoolHolidays } from "../../schoolHolidays/useSchoolHolidays"
import { TodayCard } from "./components/TodayCard/TodayCard"
import { WeatherCard } from "./components/WeatherCard/WeatherCard"

interface HomePageProps {
  onDateDoubleTap: () => void
}

export function HomePage({ onDateDoubleTap }: HomePageProps) {
  const now = useNow()
  const lifeEvents = useLifeEvents()
  const { session } = useAuth()
  // Les vacances du jour, pour les horaires de la piscine.
  const today = toIso(now.getFullYear(), monthOf(now), now.getDate())
  const schoolHolidays = useSchoolHolidays(
    { from: today, to: today },
    schoolZoneOf(session?.user ?? null),
  )

  return (
    <>
      <TodayCard
        now={now}
        lifeEvents={lifeEvents.entries}
        lifeEventsError={lifeEvents.loadError}
        schoolHolidays={
          schoolHolidays.loading || schoolHolidays.loadError !== null
            ? null
            : schoolHolidays.holidays
        }
        schoolHolidaysError={schoolHolidays.loadError}
        onDateDoubleTap={onDateDoubleTap}
      />
      <WeatherCard />
    </>
  )
}
