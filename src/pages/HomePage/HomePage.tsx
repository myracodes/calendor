import { useNow } from "../../home/useNow"
import { useLifeEvents } from "../../lifeEvents/useLifeEvents"
import { TodayCard } from "./components/TodayCard/TodayCard"
import { WeatherCard } from "./components/WeatherCard/WeatherCard"

interface HomePageProps {
  onDateDoubleTap: () => void
}

export function HomePage({ onDateDoubleTap }: HomePageProps) {
  const now = useNow()
  const lifeEvents = useLifeEvents()

  return (
    <>
      <TodayCard
        now={now}
        lifeEvents={lifeEvents.entries}
        lifeEventsError={lifeEvents.loadError}
        onDateDoubleTap={onDateDoubleTap}
      />
      <WeatherCard />
    </>
  )
}
