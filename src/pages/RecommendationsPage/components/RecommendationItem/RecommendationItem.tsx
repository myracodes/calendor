import pencilIcon from "../../../../assets/icons/pencil.svg"
import { fromWhom } from "../../../../recommendations/format"
import type { Recommendation } from "../../../../recommendations/types"
import { ActionButton } from "../../../../shared/ActionButton/ActionButton"
import { IconButton } from "../../../../shared/IconButton/IconButton"
import "./RecommendationItem.css"

interface RecommendationItemProps {
  recommendation: Recommendation
  /** Livre seulement : commencer la lecture, sur la page Livres. */
  onStart?: () => void
  onEdit: () => void
}

/** Une reco de la liste : titre, qui l'a recommandée (si renseigné), lecture à commencer pour un livre, et accès à l'édition. */
export function RecommendationItem({
  recommendation,
  onStart,
  onEdit,
}: RecommendationItemProps) {
  return (
    <div className="recommendation-item">
      <div>
        <p className="recommendation-item-title">{recommendation.title}</p>
        {recommendation.recommendedBy !== "" && (
          <p className="recommendation-item-from">
            {fromWhom(recommendation.recommendedBy)}
          </p>
        )}
      </div>
      <div className="recommendation-item-actions">
        {onStart !== undefined && (
          <ActionButton
            size="medium"
            className="recommendation-item-start"
            aria-label={`Commencer « ${recommendation.title} »`}
            title="L'ajouter à mes lectures"
            onClick={onStart}
          >
            Commencer
          </ActionButton>
        )}
        <IconButton
          icon={pencilIcon}
          label={`Modifier « ${recommendation.title} »`}
          variant="secondary"
          onClick={onEdit}
        />
      </div>
    </div>
  )
}
