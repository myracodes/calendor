# Règles pour les agents IA

Règles à respecter dans ce projet. Ce fichier est mis à jour au fil de l'eau.

Pour créer une nouvelle feature, suivre aussi [NEW_FEATURE.md](NEW_FEATURE.md).

## Git

- Ne jamais effectuer d'action git (commit, push, branch, reset, etc.). Les opérations git sont gérées manuellement par Myriam.
- Après chaque refactorisation (ou lot de modifications cohérent), proposer un titre de commit — sans faire le commit. Style des titres existants : Conventional Commits, en anglais, en minuscules (ex. `refactor(global): share pdf download helper across pages`) avec le périmètre entre parenthèses : `global` si on touche à quelque chose qui n'est pas spécifique à une seule feature, sinon la feature concernée (`bujo`, `cv`, `calendar`, etc.) ou autre si plus pertinent.

## CSS

- Pas de CSS inline (attribut `style` ou objets de style dans le JSX). Si du style est nécessaire, créer un fichier CSS dédié et l'importer.
  - Seule exception : une valeur qui dépend des données et ne peut pas s'écrire dans un CSS statique (ex. le pourcentage d'un anneau de progression) peut passer par une **variable CSS** posée en `style` (`style={{ "--progress": "16%" }}`). Tout le reste du dessin reste dans le `.css`, et un commentaire au-dessus du `style` justifie l'exception. Modèle : `src/shared/ProgressRing/`.
- Les contrôles communs (cases à cocher, inputs, boutons…) gardent tous le même style : réutiliser les classes partagées (ex. `.checkbox-option` de `App.css`) sans ajouter de retouche propre à une page ou à une instance.
- Les couleurs doivent toujours garantir un score d'accessibilité optimal : viser un contraste WCAG AAA (≥ 7:1 pour le texte) sur les fonds du thème (`--paper`, `--surface`). Utiliser les tokens du thème (`src/index.css`) — notamment `--success`, `--info`, `--warning`, `--danger` — plutôt que des couleurs en dur. Si besoin d'ajouter des couleurs, demander la permission en justifiant le besoin, puis vérifier le ratio. 

## Interface

- Préférer, quand c'est possible, le layout le plus léger. Pour un ajout rapide à une liste (un seul champ ou quelques champs courts), mettre le champ et un bouton quick action à côté (`InlineEntryForm` : un `IconButton` + ou coche) plutôt qu'un formulaire avec un grand bouton pleine largeur (`EntryForm` / `ActionButton`), réservé aux formulaires plus riches ou à l'action principale d'une page.
- Dans un formulaire large, « Supprimer » et « Enregistrer » sont sur une seule ligne, réduits à une corbeille et une coche si la place manque : utiliser `FormActions` (`src/shared/`, déjà inclus dans `EntryForm`), ne pas empiler deux `ActionButton`.

## Icônes (SVG)

- Pas de SVG inline dans le JSX : chaque icône vit dans un fichier `.svg` de `src/assets/icons/`, importé comme URL (`import eyeIcon from "…/assets/icons/eye.svg"`) et affiché via `<img>`. Avant de créer une icône, vérifier si elle n'existe pas déjà dans ce dossier.
- Un SVG affiché via `<img>` n'hérite pas du CSS de la page (`currentColor`, variables) : fixer la couleur dans le fichier `.svg` avec la valeur hexadécimale d'un token du thème, et l'indiquer en commentaire dans le fichier (ex. `#3b3554 = token "ink"`).

## Organisation des fichiers

- Un fichier = une responsabilité (données, types, logique d'affichage). Découper plutôt qu'entasser : voir `src/events/` (un fichier de données par catégorie + un fichier de types partagé) et `src/pdf/` (un composant par bloc de mise en page, tokens de style partagés dans `theme.ts`).
- Composants : `src/shared/` ne contient que les composants partagés (utilisés par l'app ou par plusieurs pages, ex. `Navbar`, `IllustrationSection`, `Tabs`). Un composant propre à une seule page vit dans `src/pages/<Page>/components/<Composant>/`.
- Jours et mois : ne jamais écrire un chiffre "magique" pour désigner un jour de la semaine ou un mois — utiliser les constantes partagées de `src/constants/` (`WEEKDAY.MARDI`, `MONTH.JUILLET`) et les types `Weekday` / `Month` associés.

## Commandes terminal

- Avant de demander une autorisation pour une commande dans le terminal, toujours expliquer à quoi elle sert et comment elle est construite (en une ligne)

## Langue

- Le code (identifiants, noms de variables/fonctions/fichiers) est en anglais (ex. `setLanguage`, pas `setLangue`), sauf si l'anglais rend vraiment le code incompréhensible. L'exception : quand le code manipule directement des données en français (libellés d'articles, presets, événements…), rester en français a du sens (ex. `src/courses/`, où `SelectionParCategorie` ou `validerSelection` collent aux données qu'ils décrivent).
- Typographie : en français, les caractères `:` `;` `?` `!` sont toujours précédés d'une espace fine insécable (U+202F, « mon texte : ici »). En anglais, il n'y a jamais d'espace avant ces caractères (« my text: here »). À appliquer à tout texte écrit pour l'utilisateur final (contenus, libellés, CV, PDF…), pas au code lui-même (ternaires, objets, etc.).
- Documents multilingues : colocaliser les langues au même endroit plutôt que de maintenir des fichiers parallèles (ex. le CV : type `LocalizedText` de `src/cv/types.ts`, clés `fr`/`en` côte à côte, `bothLanguages` quand le texte est identique dans les deux langues). Si un contenu reste malgré tout dupliqué par langue, toute modification d'une langue doit déclencher la vérification et, si besoin, la mise à jour de l'autre.
- Ajout de contenu dans un document multilingue : l'ajouter dans toutes les langues (en traduisant), sauf mention contraire explicite.

## Nommage

- Des noms explicites, toujours : pas de variables d'une lettre ni d'abréviations opaques. Exception : les usages idiomatiques si communs qu'ils sont évidents, comme `e` dans un `onChange(e)` ou l'index `i` d'un `.map()`.

## Commentaires

- Pas besoin de rédiger les commentaires en anglais. Ce projet est une sorte de `util` personnel, qui n'a pas vocation à être partagé, ni développé avec des non-francophones.
- Dans les styles des PDF (`StyleSheet.create` de `src/pdf/`), le nom de la clé de style doit se suffire à lui-même : si un nom comme `itemTitre`/`itemTexte` ne dit pas à quoi correspond l'item, le renommer (`itemLabel`/`itemDetail`…) plutôt que de compenser par un commentaire.
- Le commentaire qui dit à quoi correspond un style sur la page (ex. "Conteneur d'une section de la colonne (Formation, Compétences…)") vit au-dessus de la clé du style, pas éparpillé sur ses propriétés — c'est là qu'on le cherche, et il ne s'écrit qu'une fois. Les commentaires sur les propriétés, eux, ne justifient qu'une valeur précise (voir ligne suivante) : ne pas y répéter ce que dit déjà le commentaire de la clé. Les commentaires doivent permettre de comprendre instantanément à quoi correspond chaque élément du PDF.
- Un commentaire décrit le code tel qu'il est aujourd'hui, jamais un état passé (« avant c'était fait comme ceci », « repris de l'ancienne version », « depuis le refacto »…). Quand une modification rend un commentaire obsolète, le corriger ou le supprimer en même temps.
- Pas de commentaire "comme X" pour justifier une valeur reprise d'ailleurs (ex. `// 2 cm, comme les marges du courrier`). S'il y a une vraie raison logique pour que les deux valeurs restent identiques, partager une constante ; sinon, écrire juste la valeur.
- Ne pas commenter ce qu'une propriété CSS fait déjà comprendre par elle-même (un `marginBottom` espace avec l'élément suivant, un `flexDirection: row` aligne les enfants en ligne, un `fontWeight: bold` met en gras…). Commenter uniquement ce qui n'est pas déductible de la ligne : un choix de valeur précis (pourquoi 31% et pas un tiers rond), une couleur/police posée pour une raison propre à cet usage (et non déjà expliquée à la définition du token), un contournement d'une limite de react-pdf, une dépendance entre deux styles (un margin qui s'aligne sur un autre).