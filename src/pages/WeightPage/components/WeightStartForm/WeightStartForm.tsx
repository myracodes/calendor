import { useState } from "react"
import { todayIso } from "../../../../dates"
import { InlineEntryForm } from "../../../../shared/InlineEntryForm/InlineEntryForm"
import type { useToast } from "../../../../shared/Toast/useToast"
import { formatFullDay } from "../../../../weight/format"
import type { WeightTracking } from "../../../../weight/useWeightTracking"

interface WeightStartFormProps {
  tracking: WeightTracking
  showToast: ReturnType<typeof useToast>["showToast"]
}

/**
 * La date de comparaison en une ligne, au-dessus de l'objectif : les kilos
 * perdus, le rythme et le sens de l'objectif se comptent depuis le poids de
 * ce jour-là (estimé entre deux pesées, voir startPoint). La corbeille revient
 * à la première pesée.
 */
export function WeightStartForm({ tracking, showToast }: WeightStartFormProps) {
  const { startOn, saveStart } = tracking
  // Vide quand la comparaison part de la première pesée.
  const [draft, setDraft] = useState(startOn ?? "")
  const today = todayIso()

  async function save() {
    if (draft === "") return
    await saveStart(draft)
    showToast(
      "success",
      `Date de comparaison fixée au ${formatFullDay(draft)}.`,
    )
  }

  async function undoReset(previousDay: string) {
    try {
      await saveStart(previousDay)
    } catch (caught) {
      showToast(
        "error",
        `Date de comparaison non restaurée : ${(caught as Error).message}`,
      )
      return
    }
    setDraft(previousDay)
    showToast(
      "info",
      `Date de comparaison du ${formatFullDay(previousDay)} restaurée.`,
    )
  }

  async function reset() {
    if (startOn === null) return
    const previousDay = startOn
    await saveStart(null)
    setDraft("")
    showToast("success", "Comparaison remise à la première pesée.", {
      label: "Annuler",
      onClick: () => undoReset(previousDay),
    })
  }

  return (
    <InlineEntryForm
      saveLabel="Enregistrer la date de comparaison"
      canSave={draft !== "" && draft <= today && draft !== startOn}
      onSave={save}
      deletion={{
        label: "Revenir à la première pesée",
        enabled: startOn !== null,
        onDelete: reset,
      }}
      showToast={showToast}
    >
      <label>
        Date de comparaison
        <input
          type="date"
          max={today}
          value={draft}
          onChange={e => setDraft(e.target.value)}
        />
      </label>
    </InlineEntryForm>
  )
}
