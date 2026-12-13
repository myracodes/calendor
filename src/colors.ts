// Palette de couleurs centralisée, dérivée de la palette pastel de l'app
// (voir src/index.css pour les tokens CSS équivalents utilisés dans l'UI).

export const INK = "#3b3554"
export const INK_LIGHT = "#767093"
export const PAPER = "#ffffff"
// Noir pur, pour les documents sobres (papier à musique)
export const BLACK = "#000000"
export const LINE = "#e9e5f4"
export const BIRTHDAY = "#b565a8" // pink-orchid foncé, lisible sur fond clair
// Fond des cases week-end / jour férié du calendrier mensuel : cotton-rose en transparence légère
export const DAY_OFF = "#ffcfd240"
export const DEATH = "#8f7bd8" // accent-strong de l'app
export const FESTIVE = "#3d84b8" // sky-blue foncé, lisible sur fond clair
export const SCHEDULE = "#3f8f63" // celadon foncé, lisible sur fond clair

// Les teintes pastel de l'app (tokens du même nom dans src/index.css).
export const LEMON_CHIFFON = "#fbf8cc"
export const POWDER_PETAL = "#fde4cf"
export const COTTON_ROSE = "#ffcfd2"
export const PINK_ORCHID = "#f1c0e8"
export const PERIWINKLE = "#cfbaf0"
export const BABY_BLUE_ICE = "#a3c4f3"
export const SKY_BLUE = "#90dbf4"
export const ELECTRIC_AQUA = "#8eecf5"
export const SOFT_CYAN = "#98f5e1"
export const CELADON = "#b9fbc0"

// Trait des vacances scolaires sous les jours du calendrier mensuel : un
// simple repère, le texte de son libellé reste en INK.
export const SCHOOL_HOLIDAY = BABY_BLUE_ICE

// Le dégradé arc-en-ciel de l'app, décliné en dix teintes pastel.
export const RAINBOW = [
  LEMON_CHIFFON,
  POWDER_PETAL,
  COTTON_ROSE,
  PINK_ORCHID,
  PERIWINKLE,
  BABY_BLUE_ICE,
  SKY_BLUE,
  ELECTRIC_AQUA,
  SOFT_CYAN,
  CELADON,
]

// Horaires hebdomadaires (voir src/events/schedules.ts)
export const MARKET = "#DB504A"
export const LIBRARY = "#A14EBF"
export const POOL = "#6C91BF"

// Couleurs par personne, réutilisables dans les presets de tâches
export const QQ = "#258ea6"
export const MY = "#ff0f80"
