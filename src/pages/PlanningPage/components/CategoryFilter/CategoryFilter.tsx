import {
  TASK_CATEGORIES,
  type TaskCategory,
} from "../../../../planning/categories"
import { CategorySwatch } from "../CategorySwatch/CategorySwatch"
import "../../categoryOptions.css"

interface CategoryFilterProps {
  /** Les catégories décochées, dont les tâches ne s'affichent pas. */
  hiddenCategories: TaskCategory[]
  onChange: (hiddenCategories: TaskCategory[]) => void
}

/** Une case par catégorie, au-dessus du planning : décochée, ses tâches sont masquées. */
export function CategoryFilter({
  hiddenCategories,
  onChange,
}: CategoryFilterProps) {
  function toggle(category: TaskCategory, shown: boolean) {
    onChange(
      shown
        ? hiddenCategories.filter(hidden => hidden !== category)
        : [...hiddenCategories, category],
    )
  }

  return (
    <fieldset className="category-options">
      <legend>Catégories affichées</legend>
      {TASK_CATEGORIES.map(category => (
        <label key={category.id} className="checkbox-option">
          <input
            type="checkbox"
            checked={!hiddenCategories.includes(category.id)}
            onChange={e => toggle(category.id, e.target.checked)}
          />
          <CategorySwatch category={category.id} />
          {category.label}
        </label>
      ))}
    </fieldset>
  )
}
