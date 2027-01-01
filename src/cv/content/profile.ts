import type {
  CvPitch,
  LocalizedContactLine,
  LocalizedPersonalInfoLine,
  LocalizedText,
} from "../types"

// Identité et en-tête du CV : nom, accroches, titres par type de poste visé,
// et coordonnées de repli. Les deux langues s'écrivent côte à côte (fr/en),
// ou en une fois via bothLanguages quand le texte est identique — voir
// LocalizedText dans ../types.ts.

const EXPERIENCE_START_YEAR = 2021
const EXPERIENCE_START_MONTH = 7 // juillet
const MONTHS_BEFORE_ROUNDING_UP = 6 // À partir de ce nombre de mois dans l'année en cours, on arrondit à l'année suivante.

function getExperienceYears() {
  const now = new Date()
  const startDate = new Date(
    EXPERIENCE_START_YEAR,
    EXPERIENCE_START_MONTH - 1,
    1,
  )

  const totalMonths =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    (now.getMonth() - startDate.getMonth())

  let years = Math.floor(totalMonths / 12)
  const remainingMonths = totalMonths % 12

  // Ex. 5 ans et 6 mois → 6 ans, mais 5 ans et 5 mois → 5 ans.
  if (remainingMonths >= MONTHS_BEFORE_ROUNDING_UP) {
    years += 1
  }

  return years
}

export const NAME = "Myriam Mira"

/** Les accroches, par type de poste visé (le choix se fait sur la page CV, à la génération). */
export const PITCHES: Record<CvPitch, LocalizedText> = {
  dev: {
    fr: `Développeuse web, avec ${getExperienceYears()} ans d'expérience. Je conçois des interfaces accessibles, je fiabilise la CI, les tests, et les processus, et je réduis et anticipe la dette technique.\nÀ l'aise pour cadrer et découper un sujet technique de bout en bout, avec l'IA comme accélérateur.`,
    en: `Web developer for ${getExperienceYears()} years. I develop accessible interfaces, improve CI, testing, and processes, and I reduce and anticipate technical debt.\nComfortable with scoping and breaking down a technical topic end-to-end, with AI as an accelerator.`,
  },
  hybrid: {
    fr: `Cheffe de projets IT issue du développement web, habituée aux environnements Agile. Mon double profil technique et métier facilite la collaboration entre le métier et la technique.\nGrâce à une compréhension fine des enjeux, j'estime de façon fiable, anticipe les risques et pilote des projets qui exigent rigueur et coordination, notamment dans le secteur bancaire. L'IA m'aide à améliorer l'efficacité au niveau du projet.`,
    en: `IT Project Manager with a background in web development and experience in Agile environments. My hybrid profile facilitates collaboration and helps aligning business expectations with technical constraints.
    With a strong understanding of technical challenges, I provide reliable estimates, anticipate risks, and manage projects requiring rigor and coordination. AI helps me to improve global efficiency.`,
  },
  pm: {
    fr: `Cheffe de projets IT issue du développement web, avec ${getExperienceYears()} ans d'expérience dans la tech et 4 ans dans le secteur bancaire, et une forte sensibilité produit.\nMon double profil me permet d'assurer une coordination fluide entre équipes métier et technique, en garantissant la qualité du delivery.\nJ'anticipe les risques, j'optimise les processus, je facilite la communication, et je pilote des projets nécessitant de la rigueur. J'utilise l'IA pour renforcer l'efficacité collective.`,
    en: `IT Project Manager with a background in web development, ${getExperienceYears()} years of experience in tech, and 4 years in the banking sector, and a strong product sensibility.\nMy hybrid profile enables smooth coordination between business and technical teams, ensuring delivery quality.\nI anticipate risks, optimize processes, facilitate communication, and manage projects that require rigor. I use AI to strengthen collective efficiency.`,
  },
}

/** Titre par défaut du CV selon l'accroche choisie ; reste modifiable sur la page CV. */
export const DEFAULT_TITLES: Record<CvPitch, LocalizedText> = {
  dev: { fr: "Software developer", en: "Software Developer" },
  hybrid: {
    fr: "Cheffe de projet IT & développeuse web",
    en: "IT Project Manager & Web Developer",
  },
  pm: {
    fr: "Cheffe de projet IT - certifiée Scrum",
    en: "IT Project Manager - Scrum Certified",
  },
}

// Coordonnées de REMPLACEMENT : les vraies vivent dans Supabase (table
// cv_contact, une ligne par langue, voir supabase/cv_contact.sql) et
// remplacent ces valeurs à la génération. Ne jamais écrire les vraies
// coordonnées ici : ce fichier est versionné et finit dans le bundle public.
export const CONTACT_PLACEHOLDER: LocalizedContactLine[] = [
  {
    text: { fr: "email@exemple.fr", en: "email@example.com" },
    url: "mailto:email@example.com",
  },
  { text: { bothLanguages: "+33(0)6.00.00.00.00" }, url: "tel:+33600000000" },
  {
    text: { fr: "github.com/exemple", en: "github.com/example" },
    url: "https://github.com/example",
  },
  {
    text: { fr: "linkedin.com/in/exemple", en: "linkedin.com/in/example" },
    url: "https://www.linkedin.com/in/example/",
  },
  {
    text: { fr: "Bilingue anglais / français", en: "Fluent English / French" },
  },
]

/**
 * Lignes d'informations pratiques, de REMPLACEMENT elles aussi (les vraies
 * vivent dans Supabase). `id` est utilisé pour masquer une ligne précise
 * depuis la page CV (voir CvPage.tsx) : ne pas le changer sans mettre à jour
 * la colonne `infos` de la table cv_contact (voir supabase/cv_contact.sql).
 */
export const PERSONAL_INFO_PLACEHOLDER: LocalizedPersonalInfoLine[] = [
  {
    id: "location",
    text: { fr: "Basée quelque part", en: "Based somewhere" },
  },
  {
    id: "practical",
    text: {
      fr: "Vélo | Permis B | remote :)",
      en: "Bike | driving license | remote :)",
    },
  },
]
