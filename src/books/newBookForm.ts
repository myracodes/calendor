import { currentYear } from "./readYear"
import type { NewBookForm } from "./types"

/** Formulaire d'ajout vide, ou avec le titre d'une reco qu'on commence. */
export function emptyBookForm(title = ""): NewBookForm {
  // En cours par défaut : un livre s'ajoute souvent dès qu'on le commence.
  return {
    seriesName: "",
    volume: 1,
    title,
    authors: [""],
    readYear: currentYear(),
    inProgress: true,
  }
}
