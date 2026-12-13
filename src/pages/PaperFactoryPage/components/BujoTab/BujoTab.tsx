import { useState } from "react"
import type {
  BujoColumn,
  BujoSettings,
  DottedWidth,
} from "../../../../bujo/types"
import { BujoDocument } from "../../../../pdf/bujo/BujoDocument"
import {
  downloadPdf,
  PDF_ERROR_MESSAGE,
} from "../../../../pdf/shared/downloadPdf"
import { ActionButton } from "../../../../shared/ActionButton/ActionButton"
import { Card } from "../../../../shared/Card/Card"
import { IllustrationSection } from "../../../../shared/IllustrationSection/IllustrationSection"
import { useToast } from "../../../../shared/Toast/useToast"
import "./BujoTab.css"

const WIDTH_OPTIONS: { value: DottedWidth; label: string }[] = [
  { value: "small", label: "Petit (une lettre)" },
  { value: "medium", label: "Moyen (quelques mots)" },
  { value: "large", label: "Grand (le reste de la page)" },
]

function makeColumn(): BujoColumn {
  return { id: crypto.randomUUID(), label: "", kind: "dotted", width: "medium" }
}

function buildInitialSettings(): BujoSettings {
  return {
    title: "",
    orientation: "portrait",
    pageCount: 1,
    illustration: null,
    // Exemple de départ : un suivi de tâches, à adapter librement.
    columns: [
      {
        id: crypto.randomUUID(),
        label: "Date",
        kind: "dotted",
        width: "medium",
      },
      {
        id: crypto.randomUUID(),
        label: "Tâche",
        kind: "dotted",
        width: "large",
      },
      {
        id: crypto.randomUUID(),
        label: "Fait",
        kind: "checkbox",
        width: "medium",
      },
    ],
  }
}

export function BujoTab() {
  const [settings, setSettings] = useState<BujoSettings>(buildInitialSettings)
  const [generating, setGenerating] = useState(false)
  const { toast, showToast } = useToast()

  function update<K extends keyof BujoSettings>(
    key: K,
    value: BujoSettings[K],
  ) {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  function updateColumn(id: string, patch: Partial<Omit<BujoColumn, "id">>) {
    setSettings(prev => ({
      ...prev,
      columns: prev.columns.map(column =>
        column.id === id ? { ...column, ...patch } : column,
      ),
    }))
  }

  function addColumn() {
    setSettings(prev => ({ ...prev, columns: [...prev.columns, makeColumn()] }))
  }

  function removeColumn(id: string) {
    setSettings(prev => ({
      ...prev,
      columns: prev.columns.filter(column => column.id !== id),
    }))
  }

  async function generatePdf() {
    setGenerating(true)
    try {
      const slug = settings.title.trim().toLowerCase().replace(/\s+/g, "-")
      await downloadPdf(
        <BujoDocument settings={settings} />,
        slug === "" ? "bujo.pdf" : `bujo-${slug}.pdf`,
      )
    } catch (error) {
      console.error(error)
      showToast("error", PDF_ERROR_MESSAGE)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <>
      <Card variantColor="sun">
        <h2>Page</h2>
        <div className="row">
          <label>
            Titre de la page
            <input
              type="text"
              value={settings.title}
              placeholder="Suivi des habitudes"
              onChange={e => update("title", e.target.value)}
            />
          </label>
          <label>
            Orientation
            <select
              value={settings.orientation}
              onChange={e =>
                update(
                  "orientation",
                  e.target.value as BujoSettings["orientation"],
                )
              }
            >
              <option value="portrait">Portrait</option>
              <option value="landscape">Paysage</option>
            </select>
          </label>
          <label>
            Nombre de pages
            <input
              type="number"
              min={1}
              max={50}
              value={settings.pageCount}
              onChange={e =>
                update(
                  "pageCount",
                  Math.max(1, Math.min(50, Number(e.target.value) || 1)),
                )
              }
            />
          </label>
        </div>
      </Card>

      <Card variantColor="candy">
        <h2>Colonnes</h2>
        <ul className="bujo-column-list">
          {settings.columns.map(column => (
            <li key={column.id} className="bujo-column">
              <label className="bujo-column-label">
                Intitulé
                <input
                  type="text"
                  value={column.label}
                  onChange={e =>
                    updateColumn(column.id, { label: e.target.value })
                  }
                />
              </label>
              <label>
                Contenu
                <select
                  value={column.kind}
                  onChange={e =>
                    updateColumn(column.id, {
                      kind: e.target.value as BujoColumn["kind"],
                    })
                  }
                >
                  <option value="dotted">Pointillés</option>
                  <option value="checkbox">Case à cocher</option>
                </select>
              </label>
              {column.kind === "dotted" && (
                <label>
                  Largeur
                  <select
                    value={column.width}
                    onChange={e =>
                      updateColumn(column.id, {
                        width: e.target.value as DottedWidth,
                      })
                    }
                  >
                    {WIDTH_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <button
                type="button"
                className="btn-remove"
                onClick={() => removeColumn(column.id)}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={addColumn}>
          Ajouter une colonne
        </button>
        {settings.columns.length === 0 && (
          <p className="hint">
            Ajoute au moins une colonne pour générer la page.
          </p>
        )}
      </Card>

      <Card variantColor="candy">
        <h2>Image de fond</h2>
        <IllustrationSection
          illustration={settings.illustration}
          onUpdate={value => update("illustration", value)}
        />
      </Card>

      <ActionButton
        busy={generating}
        disabled={settings.columns.length === 0}
        onClick={generatePdf}
      >
        {generating ? "Génération…" : "Générer le PDF"}
      </ActionButton>
      {toast}
    </>
  )
}
