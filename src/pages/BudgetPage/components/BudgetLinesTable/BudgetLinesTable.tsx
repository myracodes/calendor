import { type ReactNode, useState } from "react"
import type { BudgetCategoryInfo } from "../../../../budget/categories"
import { isSameDraft, toDraft } from "../../../../budget/drafts"
import { appliesIn } from "../../../../budget/months"
import type {
  BudgetLine,
  BudgetLineDraft,
  BudgetPeriod,
} from "../../../../budget/types"
import type { BudgetLines } from "../../../../budget/useBudgetLines"
import { monthName } from "../../../../dates"
import { Table } from "../../../../shared/Table/Table"
import type { useToast } from "../../../../shared/Toast/useToast"
import { BudgetLineRow } from "../BudgetLineRow/BudgetLineRow"
import { BudgetLineRowEditor } from "../BudgetLineRowEditor/BudgetLineRowEditor"
import "./BudgetLinesTable.css"

interface BudgetLinesTableProps {
  category: BudgetCategoryInfo
  /** Tous les postes de la rubrique, qu'ils tombent ou non le mois affiché, dans leur ordre d'affichage. */
  lines: BudgetLine[]
  /** Le mois affiché : les postes qui n'y tombent pas portent une étiquette. */
  period: BudgetPeriod
  budget: BudgetLines
  showToast: ReturnType<typeof useToast>["showToast"]
  /** La ligne d'ajout, en pied de tableau : chaque champ sous sa colonne. */
  addRows: ReactNode
}

// Les postes d'une rubrique en tableau : le libellé, les mois où il tombe, le
// montant, puis le crayon (la ligne passe en modification à sa place) et la
// corbeille ; et en bas, la ligne d'ajout.
export function BudgetLinesTable({
  category,
  lines,
  period,
  budget,
  showToast,
  addRows,
}: BudgetLinesTableProps) {
  // Poste ouvert en modification (un seul à la fois par rubrique).
  const [editing, setEditing] = useState<BudgetLineDraft | null>(null)
  // Poste en cours de suppression, pour ne désactiver que ses boutons.
  const [pendingId, setPendingId] = useState<string | null>(null)

  function hasUnsavedChanges(): boolean {
    if (editing === null) return false
    const saved = lines.find(line => line.id === editing.id)
    return saved !== undefined && !isSameDraft(editing, toDraft(saved))
  }

  // Protège les modifications en cours avant de fermer l'éditeur ou d'en ouvrir un autre.
  function canLeaveEditing(): boolean {
    return (
      !hasUnsavedChanges() ||
      window.confirm("Abandonner les modifications en cours ?")
    )
  }

  function edit(line: BudgetLine) {
    if (!canLeaveEditing()) return
    setEditing(toDraft(line))
  }

  function cancelEditing() {
    if (canLeaveEditing()) setEditing(null)
  }

  async function saveEditing() {
    if (editing === null) return
    const saved = await budget.save(editing)
    setEditing(null)
    showToast("success", `« ${saved.label} » enregistré.`)
  }

  async function undoRemove(line: BudgetLine) {
    try {
      await budget.restore(line)
    } catch (caught) {
      showToast(
        "error",
        `« ${line.label} » non restauré : ${(caught as Error).message}`,
      )
      return
    }
    showToast("info", `« ${line.label} » restauré.`)
  }

  // Sans confirmation : le toast propose « Annuler ».
  async function remove(line: BudgetLine) {
    setPendingId(line.id)
    try {
      await budget.remove(line.id)
    } catch (caught) {
      showToast(
        "error",
        `« ${line.label} » non supprimé : ${(caught as Error).message}`,
      )
      return
    } finally {
      setPendingId(null)
    }
    showToast("success", `« ${line.label} » retiré ${category.removedFrom}.`, {
      label: "Annuler",
      onClick: () => undoRemove(line),
    })
  }

  return (
    <Table label={category.label}>
      <thead>
        <tr>
          <th scope="col">Poste</th>
          <th scope="col">Mois</th>
          <th scope="col" className="table-cell-number">
            Montant
          </th>
          <th scope="col">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {lines.map(line =>
          editing?.id === line.id ? (
            <BudgetLineRowEditor
              key={line.id}
              line={line}
              draft={editing}
              onChange={setEditing}
              onSave={saveEditing}
              onClose={cancelEditing}
              showToast={showToast}
            />
          ) : (
            <BudgetLineRow
              key={line.id}
              line={line}
              absentFrom={
                appliesIn(line, period.month) ? null : monthName(period.month)
              }
              busy={pendingId === line.id}
              onEdit={() => edit(line)}
              onDelete={() => remove(line)}
            />
          ),
        )}
      </tbody>
      <tfoot>{addRows}</tfoot>
    </Table>
  )
}
