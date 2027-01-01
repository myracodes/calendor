import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer"
import type { CvData, CvPageNumber, Experience } from "../../cv/types"
import { CvExperience } from "./CvExperience"
import { CvSectionTitle } from "./CvSectionTitle"
import { CvIdentity, CvSidebarSections } from "./CvSidebar"
import {
  CONTENT_PADDING,
  CV_BODY_LINE_HEIGHT,
  CV_FONT,
  CV_FONT_DISPLAY,
  CV_PURPLE,
  CV_PURPLE_DARK,
  CV_TEXT,
  EXPERIENCE_SPACING,
  SIDEBAR_ITEM_SPACING,
  SIDEBAR_PADDING,
  SIDEBAR_SECTION_SPACING,
  TITLE_FONTSIZE,
  TITLE_PADDING_TOP,
} from "./cvTheme"

// Mise en page du CV : une ou deux pages A4 portrait, chacune découpée en deux
// colonnes (sidebar à gauche, expériences à droite). Le contenu de chaque
// page est choisi via les champs `page` et `pageFor` des blocs de
// src/cv/content/.
const styles = StyleSheet.create({
  page: {
    fontFamily: CV_FONT,
    color: CV_TEXT,
    flexDirection: "row", // pas de padding ici : le fond violet de la sidebar doit filer jusqu'aux bords de page
  },
  sidebar: {
    width: "31%",
    backgroundColor: CV_PURPLE_DARK,
    padding: SIDEBAR_PADDING,
    paddingTop: CONTENT_PADDING,
    paddingBottom:
      SIDEBAR_PADDING - SIDEBAR_SECTION_SPACING - SIDEBAR_ITEM_SPACING, // l'espace sous le dernier item et sa section complète la marge : sans ça, il déborde et crée une page vide
  },
  // main --> colonne de droite : expériences et side projects
  main: {
    flex: 1,
    padding: CONTENT_PADDING,
    paddingTop: TITLE_PADDING_TOP,
    paddingBottom: CONTENT_PADDING - EXPERIENCE_SPACING, // l'espace sous le dernier bloc complète la marge : sans ça, il déborde et crée une page vide
    paddingLeft: 20, // moins qu'à droite : l'aplat violet de la sidebar marque déjà la séparation
  },
  title: {
    // le titre du CV (nom + rôle) est le plus gros élément de la page
    fontFamily: CV_FONT_DISPLAY,
    fontSize: TITLE_FONTSIZE,
    color: CV_PURPLE,
    marginBottom: 4,
  },
  pitch: {
    fontSize: 9,
    lineHeight: CV_BODY_LINE_HEIGHT,
    marginBottom: 12,
  },
  pagination: {
    position: "absolute",
    bottom: 14,
    right: CONTENT_PADDING,
    fontSize: 7,
    color: CV_TEXT,
  },
})

/** Les expériences d'une page (side projects compris), un bloc chacune. */
function ExperienceList({ experiences }: { experiences: Experience[] }) {
  return experiences.map(experience => (
    <CvExperience
      key={`${experience.role} / ${experience.employer}`}
      experience={experience}
    />
  ))
}

/**
 * Document PDF "CV" : une ou deux pages A4 portrait. La page 2 n'est rendue que
 * si l'accroche choisie y laisse du contenu (sidebar ou expériences).
 */
export function CvDocument({ cv }: { cv: CvData }) {
  const sidebarSections = (page: CvPageNumber) =>
    cv.sidebar.filter(section => section.page === page)
  const experiences = (page: CvPageNumber) =>
    cv.experiences.filter(experience => experience.page === page)

  const page2Sidebar = sidebarSections(2)
  const page2Experiences = experiences(2)
  const hasPage2 = page2Sidebar.length > 0 || page2Experiences.length > 0

  return (
    <Document title={`CV - ${cv.name}`} author={cv.name}>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          <CvIdentity cv={cv} />
          <CvSidebarSections sections={sidebarSections(1)} />
        </View>
        <View style={styles.main}>
          <Text style={styles.title}>{cv.title}</Text>
          <Text style={styles.pitch}>{cv.pitch}</Text>
          <CvSectionTitle>{cv.experiencesTitle}</CvSectionTitle>
          <ExperienceList experiences={experiences(1)} />
        </View>
        {hasPage2 && <Text style={styles.pagination}>1/2</Text>}
      </Page>

      {hasPage2 && (
        <Page size="A4" style={styles.page}>
          <View style={styles.sidebar}>
            <CvSidebarSections sections={page2Sidebar} />
          </View>
          <View style={styles.main}>
            <ExperienceList experiences={page2Experiences} />
          </View>
          <Text style={styles.pagination}>2/2</Text>
        </Page>
      )}
    </Document>
  )
}
