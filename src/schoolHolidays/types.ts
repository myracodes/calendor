/** Une période de vacances scolaires, ou un pont (« Pont de l'Ascension »). */
export interface SchoolHoliday {
  /** Libellé du ministère : « Vacances de la Toussaint », « Vacances d'Été »… */
  label: string
  /** Premier jour sans classe, au format ISO « aaaa-mm-jj ». */
  startDate: string
  /** Dernier jour sans classe, inclus : la veille de la reprise. */
  endDate: string
}
