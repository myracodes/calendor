import type { ReactNode } from "react"
import "./TitleAuthorsRow.css"

interface TitleAuthorsRowProps {
  /** Le champ du titre (ou du nom de la série), puis l'AuthorsField. */
  children: ReactNode
}

/** Titre et autrices sur une même ligne, l'un sous l'autre sur petit écran. */
export function TitleAuthorsRow({ children }: TitleAuthorsRowProps) {
  return <div className="row title-authors-row">{children}</div>
}
