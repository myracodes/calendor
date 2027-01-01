import type { LocalizedExperience, LocalizedText } from "../types"

// Expériences professionnelles du CV.
// - `page` (1 ou 2) : déplacer une expérience d'une page à l'autre pour rééquilibrer.
// - Une expérience peut être marquée `pageFor: { pm: 1 }` pour basculer sur
//   la page 1 uniquement quand l'accroche "pm" est choisie (`page` reste la
//   page par défaut pour les autres accroches) — utile pour faire tenir un
//   CV allégé sur une seule page, voir resolveExperiences dans ../buildLocale.ts.
// - Dans les textes, les segments entre ** sont rendus en gras violet.
// - Les deux langues s'écrivent côte à côte (fr/en), ou en une fois via
//   bothLanguages quand le texte est identique — voir LocalizedText dans ../types.ts.
// - Les missions s'affichent dans l'ordre du fichier. Une mission marquée
//   `firstFor: ["hybrid", "pm"]` passe en tête de sa liste pour ces accroches,
//   sans bouger pour les autres ; marquée `only: ["hybrid", "pm"]`, elle
//   n'apparaît que pour ces accroches — voir LocalizedMission dans ../types.ts.

/** Titre de la section, affiché en page 1 uniquement. */
export const EXPERIENCES_TITLE: LocalizedText = {
  fr: "Expérience professionnelle",
  en: "Professional experience",
}

export const EXPERIENCES: LocalizedExperience[] = [
  {
    page: 1,
    role: {
      fr: "Développeuse front-end & IA",
      en: "Front-end & AI web developer",
    },
    employer: {
      fr: "Cap Collectif (2024 - aujourd'hui)",
      en: "Cap Collectif (2024 - present)",
    },
    team: {
      fr: "Équipe de 9 personnes (5 dev / 1 DevOps / 1 QA / 1 PO / 1 UX/UI designer)",
      en: "Team of 9 people: 5 dev / 1 DevOps / 1 QA / 1 PO / 1 UX/UI designer",
    },
    context: [
      {
        fr: "Cap Collectif développe des outils open source d'intelligence collective, en SaaS.",
        en: "Cap Collectif develops open-source collective intelligence tools, offered as SaaS.",
      },
    ],
    missions: [
      // #region FEATURES
      {
        only: ["dev", "hybrid"],
        fr: "Refontes (full-stack), nouvelles fonctionnalités et correction de bugs (front-end)",
        en: "Redesigns (full-stack), new features and bug fixes (front-end)",
      },
      // #endregion FEATURES
      // ---------------------
      {
        only: ["pm"],
        fr: "Gestion des incidents, des demandes de support, et des commandes clients",
        en: "Managed incidents, support requests, and client orders",
      },
      // ---------------------
      {
        only: ["dev", "hybrid"],
        fr: "**Design System** (45 composants) : refontes, nouveautés, **accessibilité**",
        en: "**Design System** (45 components): redesigns, new features, **accessibility**",
      },

      // ---------------------
      {
        fr: "**IA** : création de skills et agents, automatisations, découpage, analyses, etc.",
        en: "**AI**: created skills and agents, automations, task breakdown, analyses, etc.",
      },
      // ---------------------
      {
        only: ["dev", "hybrid", "pm"],
        firstFor: ["hybrid", "pm"],
        fr: "**Pilotage des sujets techniques** : analyse, EPIC, découpage, priorisation, et planification",
        en: "**Owned technical matters**: analysis, EPICs, task breakdown, prioritization, planning",
      },
      // ---------------------
      {
        only: ["dev", "hybrid"],
        fr: "**Dette technique** : 100% de tests legacy migrés, back-office legacy en cours de migration (52 pages sur 70), mises à jour de sécurité, montées de versions des librairies",
        en: "**Technical debt**: 100% of legacy tests migrated, legacy back-office migration in progress (52 out of 70 pages), security updates, upgraded libraries",
      },

      // ---------------------
      // #region DX et fiabilité des tests
      // missions rédigées différemment selon le rôle
      {
        only: ["dev"],
        fr: "**Fiabilité des tests et DX :** 100% des tests flaky corrigés, faux diffs Chromatic éliminés",
        en: "**Reliability of tests and DX:** fixed 100% of flaky tests, eliminated false Chromatic diffs",
      },
      {
        only: ["hybrid"],
        fr: "**Correction de 100% des tests instables et des faux positifs** (dans la CI et Chromatic)",
        en: "**Fixed 100% of unstable tests and false positives** (in CI, & Chromatic)",
      },
      {
        only: ["pm"],
        fr: "**Fiabilité des tests automatisés** : 100% des tests instables et des faux positifs corrigés",
        en: "**Automated test reliability**: fixed 100% of unstable tests and false positives",
      },
      // #endregion DX et fiabilité des tests
      // ---------------------
      {
        firstFor: ["hybrid"],
        fr: "**Réduction des coûts :** 40% d'économies sur la CI",
        en: "**Cost reduction**: 40% savings on CI yearly",
      },
      // ---------------------
      {
        only: ["hybrid", "pm"],
        firstFor: ["hybrid"],
        fr: "Coordination avec les PO, QA et designer pour aligner besoins, contraintes et priorités.",
        en: "Coordinated with PO, QA, and design to align priorities.",
      },
      // ---------------------
      {
        only: ["dev"],
        fr: "Bonnes pratiques : code reviews, pair programming, déduplication de code, etc.",
        en: "Best practices: code reviews, pair programming, code deduplication, etc.",
      },
      // ---------------------
      {
        firstFor: ["hybrid"],
        only: ["hybrid", "pm"],
        fr: "**Contribution à la vision produit** via des propositions d'améliorations UX/UI",
        en: "Contributed to the product vision through UX/UI improvement proposals",
      },
      // ---------------------
      {
        only: ["dev", "hybrid"],
        fr: "Partage : mise en place des ADR, présentations techniques",
        en: "Sharing: implemented ADRs, technical presentations",
      },
      // ---------------------
      // #region TRACKING TOOLS
      // deux missions regroupées en une pour "pm", dont le CV doit tenir sur une page
      {
        firstFor: ["hybrid"],
        only: ["hybrid"],
        fr: "**Mise en place / amélioration des outils et processus de suivi**.",
        en: "**Implemented / improved tracking tools and processes**.",
      },
      // ---------------------
      {
        firstFor: ["hybrid"],
        only: ["hybrid"],
        fr: "Mise en place **d'automatisations** dans le backlog (GitHub Actions)",
        en: "Implemented automations in backlog (GitHub Actions)",
      },
      {
        only: ["pm"],
        fr: "**Outils et processus de suivi** : création, amélioration, automatisations (GitHub Actions)",
        en: "**Implemented / improved tracking tools and processes**, automations (GitHub Actions)",
      },
      // #endregion TRACKING TOOLS
      // ---------------------
      {
        only: ["dev"],
        fr: "SEO (Core Web Vitals, TTFB, etc.)",
        en: "SEO (Core Web Vitals, TTFB, etc.)",
      },
    ],
    stack: [
      { bothLanguages: "React" },
      { bothLanguages: "TypeScript" },
      { bothLanguages: "GraphQL" },
      { bothLanguages: "Next.js" },
      { bothLanguages: "Relay" },
      { bothLanguages: "Storybook" },
      { bothLanguages: "Chromatic" },
      { bothLanguages: "Figma" },
      // { bothLanguages: "Cypress" },
      // { bothLanguages: "CircleCI" },
      // { bothLanguages: "react-hook-form" },
      // { bothLanguages: "Docker" },
      // { bothLanguages: "NPM" },
      { fr: "Agile", en: "Agile" },
      // { bothLanguages: "Claude Code" },
      // { fr: "IA", en: "AI" },
    ],
  },
  {
    page: 1,
    role: { fr: "Développeuse front-end", en: "Front-end web developer" },
    employer: {
      fr: "Avanade (ESN) (2022 - 2024)",
      en: "Avanade (consulting firm) (2022 - 2024)",
    },
    projects: [
      {
        name: {
          fr: "Projet VEOLIA - Wat.erp : portage du front-end vers Angular",
          en: "VEOLIA - Wat.erp project: migrate the front-end to Angular",
        },
        team: {
          fr: "Équipe de 15 personnes (6 front / 4 back / 1 PO / 1 PM / 1 QA / 1 designer / 1 DevOps)",
          en: "Team of 15 people (6 front / 4 back / 1 PO / 1 PM / 1 QA / 1 UX/UI designer / 1 DevOps)",
        },
        context: [
          {
            fr: "Build et run du logiciel qui gère les contrats eau de ~90% du territoire français (Wat.erp).",
            en: "Build & run of Wat.erp, the water contract management software for ~90% of France.",
          },
        ],
        missions: [
          // ---------------------
          {
            only: ["dev", "hybrid"],
            fr: "Portage des écrans (ASP.NET > Angular), intégration des API REST, correction des bugs",
            en: "Migrated ASP.NET screens to Angular, integrated REST APIs, fixed bugs",
          },
          // ---------------------
          // #region UX/UI COLLABORATION
          {
            only: ["dev"],
            fr: "Mise en place du **Design System**",
            en: "Implemented the **Design System**",
          },
          {
            only: ["hybrid"],
            fr: "Coordination avec l'UX/UI designer autour des contraintes techniques",
            en: "Coordinated with the UX/UI regarding technical constraints",
          },
          {
            only: ["pm"],
            fr: "Analyse des contraintes métier et techniques, gestion des incidents",
            en: "Business and technical constraints analysis, incident management",
          },
          // #endregion UX/UI COLLABORATION
          // ---------------------
          {
            fr: "Mise en place de normes et bonnes pratiques",
            en: "Championed implementation of standards & best practices",
          },
        ],
        stack: [
          { bothLanguages: "Angular" },
          { bothLanguages: "TypeScript" },
          { bothLanguages: "REST" },
          { bothLanguages: "Tailwind" },
          { bothLanguages: "NgRx" },
          { bothLanguages: "Scrum" },
          { bothLanguages: "Azure DevOps" },
          // { bothLanguages: "SCSS" },
          { bothLanguages: "PrimeNG" },
          // { bothLanguages: "Adobe XD" },
          // { bothLanguages: "Figma" },
        ],
      },
    ],
  },
  {
    page: 1,
    role: { fr: "Développeuse full-stack", en: "Full-stack web developer" },
    employer: {
      fr: "Agence Visigo & projet GOOD Vibes (2021 - 2022)",
      en: "Visigo agency & GOOD Vibes project (2021 - 2022)",
    },
    team: {
      fr: "Équipe de 3 personnes (1 CTPO / 1 dev full-stack / 1 UX/UI designer)",
      en: "Team of 3 people (1 CTPO / 1 full-stack developer / 1 UX/UI designer)",
    },
    context: [
      {
        fr: "GOOD Vibes (édité par Visigo) : envoi de vidéos interactives par SMS, via un dashboard.",
        en: "GOOD Vibes (published by Visigo): interactive videos sent by SMS, via a dashboard.",
      },
    ],
    missions: [
      {
        only: ["dev", "hybrid"],
        fr: "Développement **front-end et back-end (React / Node.js)**, refonte du site vitrine",
        en: "Developed **front-end and back-end (React / Node.js)**, completely revamped the GOOD Vibes marketing website",
      },
      // ---------------------
      // #region BUGS FIXING
      // missions rédigées différemment selon le rôle
      {
        only: ["dev"],
        fr: "Correction des bugs, standardisation des composants",
        en: "Fixed production bugs and standardized components",
      },
      {
        only: ["hybrid"],
        fr: "Gestion des incidents",
        en: "Incident management",
      },
      // #endregion BUGS FIXING
      // ---------------------
      {
        firstFor: ["hybrid", "pm"],
        fr: "Amélioration continue : gestion des projets techniques de l'agence, documentation approfondie du code et des processus, amélioration des processus internes",
        en: "Drove continuous improvement: technical projects management, in-depth code documentation, internal processes",
      },
      // ---------------------
      {
        only: ["dev", "hybrid"],
        fr: "Définition et application de la stratégie **SEO**",
        en: "Designed and rolled out the **SEO** strategy",
      },
      // ---------------------
      {
        fr: "Mise en place d'outils digitaux & formation de l'équipe",
        en: "Set up and deployed digital tools, and trained the team to use them",
      },
      // ---------------------
      {
        only: ["hybrid"],
        fr: "Monitoring de la qualité éditoriale (FR/EN) et applicative",
        en: "Monitored editorial quality (FR/EN) and application quality",
      },
      {
        only: ["pm"],
        fr: "Gestion des incidents, monitoring de la qualité éditoriale (FR/EN) et applicative",
        en: "Managed incidents, monitored editorial (FR/EN) and application quality",
      },
    ],
    stack: [
      { bothLanguages: "React" },
      { bothLanguages: "Node.js" },
      { bothLanguages: "Storybook" },
      { bothLanguages: "Chromatic" },
      // { bothLanguages: "Figma" },
      { bothLanguages: "Cypress" },
      // { bothLanguages: "Jest" },
      // { bothLanguages: "Netlify" },
      { bothLanguages: "Sentry" },
      // { bothLanguages: "GitHub" },
      // { bothLanguages: "Asana" },
      // { bothLanguages: "AppDrag" },
      { bothLanguages: "Google Analytics" },
      // { bothLanguages: "Search Console" },
      // { bothLanguages: "Twilio" },
    ],
  },
  {
    page: 1,
    pageFor: { pm: 1 },
    role: {
      fr: "Chargée de projets digitaux et événements",
      en: "Digital projects and events officer",
    },
    employer: { bothLanguages: "BNP Paribas (2015 - 2018)" },
    context: [
      {
        fr: "Projets menés dans 3 entités : Mécénat, Legal, Achats.",
        en: "Projects led in 3 entities: Philanthropy, Legal, Procurement.",
      },
    ],
    missions: [
      {
        fr: "Organisation d'événements (jusqu'à 130/an), communication digitale",
        en: "Organized events (up to 130/year), digital communications",
      },
      // ---------------------
      // #region ACCULTURATION & CHANGE MANAGEMENT
      {
        only: ["dev"],
        fr: "Acculturation digitale et accompagnement au changement",
        en: "Digital acculturation and change management",
      },
      {
        only: ["hybrid", "pm"],
        firstFor: ["hybrid", "pm"],
        fr: "Mise en place d'outils, formation, et accompagnement au changement",
        en: "Deployed new tools, trainings, and change management",
      },
      // #endregion ACCULTURATION & CHANGE MANAGEMENT
      // ---------------------
      {
        firstFor: ["hybrid", "pm"],
        fr: "Fluidification de la gestion et du reporting",
        en: "Improved project tracking and reporting",
      },
    ],
  },
]
