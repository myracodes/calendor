// Tokens de style du document CV : palette violet/doré.
// Ces couleurs sont propres au PDF (impression sur fond blanc), sans lien avec
// les tokens du thème de l'app (src/index.css).

export const CV_PURPLE = "#6d4fc4" // violet principal : titres, intitulés de postes, mots-clés en gras
export const CV_PURPLE_DARK = "#6a41ac" // violet foncé : fond de la colonne de gauche, et lignes employeur/équipe sur fond blanc. Assez foncé pour dépasser 7:1 avec le blanc (WCAG AAA) et 4,5:1 avec l'ambre (AA)
export const CV_GOLD = "#c8860f" // doré foncé : séparateurs "/" de la stack (décoratif)
export const CV_GOLD_LIGHT = "#f7cf5f" // doré clair : soulignés des titres de section de la colonne de droite (décoratif)
export const CV_TEXT = "#2e2a3a" // texte courant : quasi-noir légèrement violacé
export const CV_AMBER = "#ffc75f" // jaune ambre : libellés, liens et soulignés sur le fond violet (contraste ≈ 4,6:1)
export const CV_WHITE = "#ffffff" // texte courant sur le fond violet (contraste ≈ 7,1:1)
export const CV_FONT = "Quicksand" // sans-serif arrondie du CV (enregistrée dans shared.tsx)
export const CV_FONT_DISPLAY = "BadScript" // manuscrite réservée au nom et au titre du CV (trop fine pour les titres de section) — une seule graisse disponible
export const CV_BODY_LINE_HEIGHT = 1.35 // interligne commun à tous les corps de texte du CV
export const CONTENT_PADDING = 24
export const EXPERIENCE_SPACING = 14 // espace sous chaque expérience
export const SIDEBAR_PADDING = 20 // marge intérieure de la colonne de gauche
export const SIDEBAR_SECTION_SPACING = 12 // espace sous chaque section de la colonne de gauche (Formation, Compétences…)
export const SIDEBAR_ITEM_SPACING = 7 // espace sous chaque item d'une section (ex. un diplôme de Formation)
export const TITLE_PADDING_TOP = CONTENT_PADDING - 2 // espace au-dessus du titre du CV (nom + rôle) : le titre est le plus gros élément de la page
export const TITLE_FONTSIZE = 20 // taille du titre du CV (nom + rôle) : le plus gros élément de la page
// la font manuscrite paraît plus petite qu'une sans-serif à taille égale
