import { useMemo, useState } from "react"
import {
  cleanCourrierFileName,
  courrierFileName,
  defaultCourrierFileName,
} from "../../courrier/fileName"
import type { CourrierSettings } from "../../courrier/types"
import { todayIso } from "../../dates"
import { CourrierDocument } from "../../pdf/courrier/CourrierDocument"
import { downloadPdf, PDF_ERROR_MESSAGE } from "../../pdf/shared/downloadPdf"
import { ActionButton } from "../../shared/ActionButton/ActionButton"
import { Card } from "../../shared/Card/Card"
import { PdfPreview } from "../../shared/PdfPreview/PdfPreview"
import { Switch } from "../../shared/Switch/Switch"
import { useToast } from "../../shared/Toast/useToast"
import { usePersistentState } from "../../shared/usePersistentState"
import "./CourrierPage.css"

// Réglages sauvegardés dans localStorage : tout sauf la date (voir CourrierPage).
type PersistedSettings = Omit<CourrierSettings, "date">

const DEFAULT_SETTINGS: PersistedSettings = {
  expediteur: "",
  destinataire: "",
  lieu: "",
  inclureDate: true,
  objet: "",
  corps: "",
  margesVerticalesReduites: false,
  margesHorizontalesReduites: false,
  ecartsReduits: false,
  texteJustifie: true,
}

export function CourrierPage() {
  const [persistedSettings, setPersistedSettings] =
    usePersistentState<PersistedSettings>("courrier.settings", DEFAULT_SETTINGS)
  // Pas persistée : un courrier est daté du jour où on le (re)génère.
  const [date, setDate] = useState(todayIso)
  // Hors des réglages : le document ne s'en sert pas, la saisir ne doit donc
  // pas régénérer l'aperçu. `null` tant qu'il n'a pas été modifié : le champ
  // propose alors le nom tiré de l'objet, et le suit quand l'objet change.
  const [customFileName, setCustomFileName] = usePersistentState<string | null>(
    "courrier.fileName",
    null,
  )
  const [generating, setGenerating] = useState(false)
  const { toast, showToast } = useToast()

  // Les valeurs par défaut complètent une sauvegarde antérieure à l'ajout
  // d'un nouveau réglage.
  const settings: CourrierSettings = {
    ...DEFAULT_SETTINGS,
    ...persistedSettings,
    date,
  }
  const fileName = customFileName ?? defaultCourrierFileName(settings.objet)

  // Le même document sert à l'aperçu et au téléchargement. Mémoïsé : l'aperçu
  // ne se régénère que si un réglage change.
  const courrierDocument = useMemo(
    () => <CourrierDocument settings={settings} />,
    // `settings` est recréé à chaque rendu : ses valeurs sont les vraies dépendances.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [persistedSettings, date],
  )

  function update<K extends keyof PersistedSettings>(
    key: K,
    value: PersistedSettings[K],
  ) {
    setPersistedSettings({ ...persistedSettings, [key]: value })
  }

  function resetSettings() {
    if (
      !window.confirm(
        "Effacer tout le courrier et remettre les réglages par défaut ?",
      )
    )
      return
    setPersistedSettings(DEFAULT_SETTINGS)
    setDate(todayIso())
    setCustomFileName(null)
  }

  async function generatePdf() {
    setGenerating(true)
    try {
      await downloadPdf(
        courrierDocument,
        courrierFileName(fileName, settings.objet),
      )
    } catch (error) {
      console.error(error)
      showToast("error", PDF_ERROR_MESSAGE)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="courrier-page">
      <div>
        <Card variantColor="sun">
          <label className="courrier-field">
            Expéditrice
            <textarea
              value={settings.expediteur}
              placeholder={
                "Myriam\n221 B Baker Street\nLondon\nemail@gmail.com\n07 07 07 07 07"
              }
              onChange={e => update("expediteur", e.target.value)}
            />
          </label>

          <label className="courrier-field">
            Destinataire
            <textarea
              value={settings.destinataire}
              placeholder={
                "Service client\n10 avenue des Réclamations\n75008 Paris"
              }
              onChange={e => update("destinataire", e.target.value)}
            />
          </label>

          <div className="row">
            <label>
              Lieu (optionnel)
              <input
                type="text"
                value={settings.lieu}
                placeholder="Paris"
                onChange={e => update("lieu", e.target.value)}
              />
            </label>
            <div className="courrier-date">
              <Switch
                label="Date"
                checked={settings.inclureDate}
                onChange={checked => update("inclureDate", checked)}
              />
              <input
                type="date"
                aria-label="Date du courrier"
                value={settings.date}
                disabled={!settings.inclureDate}
                onChange={e => setDate(e.target.value)}
              />
            </div>
          </div>
          <label className="courrier-field courrier-objet">
            Objet (optionnel)
            <input
              type="text"
              value={settings.objet}
              placeholder="Relance pour un remboursement"
              onChange={e => update("objet", e.target.value)}
            />
          </label>

          <label className="courrier-field">
            Corps du courrier
            <textarea
              className="courrier-corps"
              value={settings.corps}
              placeholder={
                "Madame, Monsieur,\n\nJe me permets de vous relancer au sujet de…\n\nCordialement"
              }
              onChange={e => update("corps", e.target.value)}
            />
          </label>

          <h2>Mise en page</h2>
          <div className="row">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={settings.margesVerticalesReduites}
                onChange={e =>
                  update("margesVerticalesReduites", e.target.checked)
                }
              />
              Réduire les marges verticales
            </label>
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={settings.margesHorizontalesReduites}
                onChange={e =>
                  update("margesHorizontalesReduites", e.target.checked)
                }
              />
              Réduire les marges horizontales
            </label>
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={settings.ecartsReduits}
                onChange={e => update("ecartsReduits", e.target.checked)}
              />
              Réduire les écarts
            </label>
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={settings.texteJustifie}
                onChange={e => update("texteJustifie", e.target.checked)}
              />
              Justifier le texte
            </label>
          </div>

          <label className="courrier-field">
            Nom du fichier PDF (optionnel)
            <input
              type="text"
              value={fileName}
              onChange={e => setCustomFileName(e.target.value)}
              // Nettoyé seulement en quittant le champ, pour pouvoir taper
              // espaces et accents. Vidé puis quitté, il repropose le nom tiré
              // de l'objet (pas aussitôt vidé, pour pouvoir retaper un nom).
              onBlur={() => {
                if (customFileName === null) return
                const cleanName = cleanCourrierFileName(customFileName)
                setCustomFileName(cleanName === "" ? null : cleanName)
              }}
            />
          </label>
        </Card>

        <div className="courrier-actions">
          <ActionButton
            variant="secondary"
            aria-label="Réinitialiser le formulaire"
            title="Réinitialiser le formulaire"
            onClick={resetSettings}
          >
            Réinitialiser
          </ActionButton>

          <ActionButton
            busy={generating}
            disabled={settings.corps.trim() === ""}
            onClick={generatePdf}
          >
            {generating ? "Génération…" : "Générer le PDF"}
          </ActionButton>
        </div>
      </div>

      <PdfPreview pdfDocument={courrierDocument} title="Aperçu du courrier" />
      {toast}
    </div>
  )
}
