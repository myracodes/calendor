import type { LocalizedSidebarSection } from "../types"

// Sections de la colonne de gauche du CV (Formation, Compétences…).
// - `page` (1 ou 2) : déplacer une section d'une page à l'autre pour rééquilibrer.
// - Les deux langues s'écrivent côte à côte (fr/en), ou en une fois via
//   bothLanguages quand le texte est identique — voir LocalizedText dans ../types.ts.
// - Une section, un item, ou une simple ligne d'item peut être marqué
//   `hiddenFor: ["pm"]` (ou toute autre accroche) pour être masqué
//   entièrement quand cette accroche est choisie sur la page CV.
// - Une section peut être marquée `pageFor: { pm: 1 }` pour basculer sur la
//   page 1 uniquement quand l'accroche "pm" est choisie (`page` reste la
//   page par défaut pour les autres accroches) — utile pour faire tenir un
//   CV allégé sur une seule page.
// - Une section peut aussi être marquée `titleFor: { pm: { fr: "…", en: "…" } }`
//   pour remplacer son titre quand l'accroche "pm" est choisie — voir
//   resolveSidebar dans ../buildLocale.ts.
// - Une section peut porter un `id` stable (indépendant de la langue et de
//   l'accroche) pour être masquée manuellement depuis la page CV (voir la
//   section "Activités" ci-dessous, et CvPage.tsx).

export const SIDEBAR: LocalizedSidebarSection[] = [
  {
    title: { fr: "Compétences", en: "Skills" },
    page: 1,
    items: [
      {
        label: {
          fr: "Intelligence Artificielle (IA)",
          en: "Artificial Intelligence (AI)",
        },
        lines: [
          { fr: "skills et agents sur mesure", en: "custom skills and agents" },
          {
            fr: "débugging, refactoring, codage",
            en: "debugging, refactoring, coding",
            hiddenFor: ["pm"],
          },
          {
            fr: "découpage, automatisations",
            en: "task breakdown, automation",
          },
          {
            fr: "analyses techniques et fonctionnelles",
            en: "technical and functional analyses",
          },
        ],
      },
      {
        label: { bothLanguages: "Stack" },
        hiddenFor: ["pm"],
        lines: [
          { bothLanguages: "React / Next.js / Angular" },
          { bothLanguages: "JavaScript / TypeScript" },
          { bothLanguages: "Node.js / PHP / Java" },
          { bothLanguages: "Storybook / Chromatic" },
          { bothLanguages: "Cypress / Jest / Jasmine" },
          {
            fr: "Tailwind / librairies de composants",
            en: "Tailwind / component libraries",
          },
        ],
      },
      {
        label: { bothLanguages: "UX/UI" },
        hiddenFor: ["pm"],
        lines: [
          { bothLanguages: "Figma / Photoshop / Adobe XD" },
          { bothLanguages: "Design Systems" },
          { fr: "perfectionnisme UX/UI", en: "UX/UI sensitivity" },
          { fr: "accessibilité (WCAG/ARIA)", en: "accessibility (WCAG/ARIA)" },
        ],
      },
      {
        label: { fr: "Gestion de projet", en: "Project management" },
        hiddenFor: ["dev", "hybrid"],
        lines: [
          {
            bothLanguages:
              "GitHub Projects, Notion, Trello, Asana, Azure DevOps, Jira",
          },
        ],
      },
      {
        label: { fr: "Méthodologie", en: "Methodology" },
        lines: [
          { bothLanguages: "pair programming", hiddenFor: ["pm"] },
          { bothLanguages: "code reviews", hiddenFor: ["pm"] },
          { bothLanguages: "Agile - Scrum / Kanban" },
          {
            fr: "Certifiée Scrum PSM I",
            en: "Scrum certified (PSM I)",
          },
        ],
      },
      {
        label: { bothLanguages: "Certifications" },
        hiddenFor: ["pm"],
        lines: [
          { bothLanguages: "Scrum PSM I" },
          { bothLanguages: "Microsoft AZ-900" },
          { bothLanguages: "Microsoft PL-900" },
        ],
      },
      {
        label: { fr: "Partage et veille", en: "Share and tech watch" },
        hiddenFor: ["pm"],
        lines: [
          { bothLanguages: "meetups" },
          {
            fr: "conférences",
            en: "conferences",
          },
          { fr: "oratrice Ladies of Code", en: "speaker for Ladies of Code" },
        ],
      },
      {
        label: { fr: "Lectures tech", en: "Tech reads" },
        hiddenFor: ["pm"],
        lines: [
          {
            fr: "The Pragmatic Programmer, Software Craft, Clean Code, Programmer avec Java, etc.",
            en: "The Pragmatic Programmer, Software Craft, Clean Code, Programming with Java, etc.",
          },
        ],
      },
      {
        label: { fr: "Langues", en: "Languages" },
        lines: [
          { fr: "Français (natif)", en: "French (native)" },
          { fr: "Anglais courant C1/C2", en: "English fluent C1/C2" },
        ],
      },
    ],
  },
  {
    title: { fr: "Formation", en: "Education" },
    page: 2,
    pageFor: { pm: 1 },
    items: [
      {
        label: {
          // Titre officiel de la formation : "Développement web et mobile avancé"
          fr: "Développement web et mobile",
          en: "Advanced web and mobile development",
        },
        lines: [{ bothLanguages: "Wild Code School (2021-2022)" }],
      },
      {
        label: {
          fr: "Développement web fullstack",
          en: "Full-stack web development",
        },
        lines: [
          {
            fr: "Ironhack (2021) - RNCP niveau 6",
            en: "Ironhack (2021) - Bachelor's degree (RNCP Level 6)",
          },
        ],
      },
      {
        label: {
          fr: "M2 Manager de la Communication et Stratégie Digitale",
          en: "Communications, Management, and Digital Strategy",
        },
        lines: [
          {
            fr: "Sup de Pub - INSEEC (2018)",
            en: "Master's Degree: Sup de Pub (2018)",
          },
        ],
      },
      {
        label: {
          fr: "Licence Pro (L3) Métiers du Numérique : conception, rédaction et réalisation web",
          en: "Digital Professions: Web Design, Writing, and Development",
        },
        lines: [
          {
            fr: "Université de Cergy-Pontoise (2016)",
            en: "Bachelor's Degree: Cergy-Pontoise University (2016)",
          },
        ],
      },
    ],
  },
  {
    title: { bothLanguages: "Soft skills" },
    page: 2,
    pageFor: { pm: 1 },
    items: [
      {
        lines: [
          { bothLanguages: "Communication" },
          {
            fr: "Leadership / capacité à fédérer",
            en: "Leadership / ability to unite",
          },
          // { fr: "Esprit d'équipe", en: "Team spirit" },
          { fr: "Capacité d'adaptation", en: "Adaptability" },
          { fr: "Amélioration continue", en: "Continuous improvement" },
          { fr: "Vision long terme", en: "Long-term thinking" },
          // { fr: "Curiosité", en: "Curiosity" },
          // { fr: "Sens du détail", en: "Attention to detail" },
          { fr: "Proactivité", en: "Proactivity" },
        ],
      },
    ],
  },
  {
    id: "activities",
    title: { fr: "Activités", en: "Activities" },
    page: 2,
    pageFor: { pm: 1 },
    items: [
      {
        lines: [
          {
            fr: "Sport / chant & guitare / bénévolat / lecture / théâtre / couture / langues vivantes / et autres !",
            en: "Sports / singing & guitar playing / volunteering / reading / theater / sewing / languages / and more!",
          },
        ],
      },
    ],
  },
]
