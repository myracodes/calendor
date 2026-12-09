import pencilIcon from "../../../../assets/icons/pencil.svg"
import trashIcon from "../../../../assets/icons/trash.svg"
import { formatAmount } from "../../../../budget/amount"
import { monthsSummary } from "../../../../budget/months"
import type { BudgetLine } from "../../../../budget/types"
import { IconButton } from "../../../../shared/IconButton/IconButton"
import { Tag } from "../../../../shared/Tag/Tag"
import "./BudgetLineRow.css"

interface BudgetLineRowProps {
  line: BudgetLine
  /** Nom du mois affiché (« décembre ») quand le poste n'y tombe pas ; null s'il y tombe. */
  absentFrom: string | null
  /** Suppression en cours : désactive les boutons de la ligne. */
  busy: boolean
  onEdit: () => void
  onDelete: () => void
}

/**
 * Un poste d'une rubrique : son libellé, les mois où il tombe, son montant,
 * puis le crayon et la corbeille. Un poste qui ne tombe pas le mois affiché
 * le dit par une étiquette : il ne compte pas dans les totaux de ce mois.
 */
export function BudgetLineRow({
  line,
  absentFrom,
  busy,
  onEdit,
  onDelete,
}: BudgetLineRowProps) {
  return (
    <tr>
      <th scope="row">{line.label}</th>
      <td>
        <span className="budget-line-row-months">
          {monthsSummary(line.months)}
          {absentFrom !== null && (
            <Tag variantColor="neutral">Pas en {absentFrom}</Tag>
          )}
        </span>
      </td>
      <td className="table-cell-number">
        {line.amount === null ? (
          // Un tiret à l'écran, des mots pour les lecteurs d'écran.
          <>
            <span aria-hidden="true">—</span>
            <span className="sr-only">Montant à remplir</span>
          </>
        ) : (
          formatAmount(line.amount)
        )}
      </td>
      <td>
        <div className="table-actions">
          <IconButton
            icon={pencilIcon}
            label={`Modifier « ${line.label} »`}
            variant="secondary"
            size="small"
            busy={busy}
            onClick={onEdit}
          />
          <IconButton
            icon={trashIcon}
            label={`Supprimer « ${line.label} »`}
            variant="secondary"
            size="small"
            busy={busy}
            onClick={onDelete}
          />
        </div>
      </td>
    </tr>
  )
}
