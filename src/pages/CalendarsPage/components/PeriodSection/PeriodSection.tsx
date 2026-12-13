import { useState } from "react"
import {
  CALENDAR_LANGUAGES,
  type CalendarLanguage,
} from "../../../../calendar/languages"
import {
  type PeriodPresetKey,
  periodPresetsFor,
} from "../../../../calendar/periodPresets"
import { monthName } from "../../../../dates"
import type {
  CalendarFormat,
  CalendarSettings,
  SettingsUpdater,
} from "../../../../types"

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)

const CUSTOM_PERIOD = "custom"

type PeriodChoice = PeriodPresetKey | typeof CUSTOM_PERIOD

interface PeriodSectionProps {
  settings: CalendarSettings
  onUpdate: SettingsUpdater
  // true si le modèle actif (ex. "To do list") impose le format mensuel : dans ce cas, on masque le <select>
  lockToMonthly: boolean
  // le format hebdomadaire (grille pointillée vierge, sans dates) n'a de sens que pour "Calendrier vierge"
  allowWeekly: boolean
}

export function PeriodSection({
  settings,
  onUpdate,
  lockToMonthly,
  allowWeekly,
}: PeriodSectionProps) {
  // Ici et non dans les réglages : le PDF ne connaît que l'année et les mois
  // qu'un raccourci remplit.
  const [periodChoice, setPeriodChoice] = useState<PeriodChoice>(CUSTOM_PERIOD)
  const presets = periodPresetsFor(settings.format)
  // Un raccourci que le nouveau format ne propose pas (le mois prochain en
  // annuel) repasse en personnalisée, avec les valeurs qu'il avait remplies.
  const shownChoice = presets.some(preset => preset.key === periodChoice)
    ? periodChoice
    : CUSTOM_PERIOD
  const isCustom = shownChoice === CUSTOM_PERIOD

  function choosePeriod(choice: string) {
    const preset = presets.find(candidate => candidate.key === choice)
    if (preset === undefined) {
      setPeriodChoice(CUSTOM_PERIOD)
      return
    }
    setPeriodChoice(preset.key)
    const values = preset.values(new Date())
    onUpdate("year", values.year)
    onUpdate("startMonth", values.startMonth)
    onUpdate("monthCount", values.monthCount)
  }

  return (
    <div className="row row-divider">
      <label>
        Langue
        <select
          value={settings.language}
          onChange={e =>
            onUpdate("language", e.target.value as CalendarLanguage)
          }
        >
          {Object.entries(CALENDAR_LANGUAGES).map(([language, { label }]) => (
            <option key={language} value={language}>
              {label}
            </option>
          ))}
        </select>
      </label>
      {!lockToMonthly && (
        <label>
          Format
          <select
            value={settings.format}
            onChange={e => onUpdate("format", e.target.value as CalendarFormat)}
          >
            <option value="monthly">Mensuel</option>
            <option value="annual">Annuel</option>
            {allowWeekly && <option value="weekly">Hebdomadaire</option>}
          </select>
        </label>
      )}
      {settings.format === "weekly" ? (
        <label>
          Nombre de semaines
          <input
            type="number"
            min={1}
            max={60}
            value={settings.weekCount}
            onChange={e =>
              onUpdate(
                "weekCount",
                Math.max(1, Math.min(60, Number(e.target.value) || 1)),
              )
            }
          />
        </label>
      ) : (
        <>
          <label>
            Période
            <select
              value={shownChoice}
              onChange={e => choosePeriod(e.target.value)}
            >
              {presets.map(preset => (
                <option key={preset.key} value={preset.key}>
                  {preset.label}
                </option>
              ))}
              <option value={CUSTOM_PERIOD}>Personnalisée</option>
            </select>
          </label>
          {isCustom && (
            <label>
              Année
              <input
                type="number"
                value={settings.year}
                onChange={e => onUpdate("year", Number(e.target.value))}
              />
            </label>
          )}
          {isCustom && settings.format === "monthly" && (
            <>
              <label>
                Premier mois
                <select
                  value={settings.startMonth}
                  onChange={e => onUpdate("startMonth", Number(e.target.value))}
                >
                  {MONTHS.map(m => (
                    <option key={m} value={m}>
                      {monthName(m)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Nombre de mois
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={settings.monthCount}
                  onChange={e =>
                    onUpdate(
                      "monthCount",
                      Math.max(1, Math.min(24, Number(e.target.value) || 1)),
                    )
                  }
                />
              </label>
            </>
          )}
        </>
      )}
    </div>
  )
}
