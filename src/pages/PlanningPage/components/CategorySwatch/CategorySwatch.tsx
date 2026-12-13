import type { TaskCategory } from "../../../../planning/categories"
import "../../taskCategories.css"
import "./CategorySwatch.css"

/** Pastille d'une catégorie, aux couleurs de ses tâches, devant son nom. */
export function CategorySwatch({ category }: { category: TaskCategory }) {
  return (
    <span
      className={`category-swatch task-category--${category}`}
      aria-hidden="true"
    />
  )
}
