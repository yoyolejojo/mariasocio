# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (statique), articles en Markdown/MDX dans le dépôt, édition via Pages CMS (version hébergée, branchée sur le dépôt GitHub), déploiement et hébergement sur Netlify. Pas de framework JavaScript sans raison. Le style du modèle « Astro Blog » est entièrement remplacé : ni sa mise en page ni son style ne servent de référence.

## Users

Deux publics d'importance égale :

- **Recruteurs** : ils doivent comprendre en quelques secondes qui elle est, ce qu'elle cherche et où trouver son CV.
- **Lecteurs** : ils viennent lire ses articles de sociologie et d'économie, souvent longs.

## Product Purpose

Site personnel d'une personne qui travaille en sociologie et en économie. Il sert à la fois de vitrine professionnelle (présentation, parcours, CV) et de lieu de publication (articles). Présentation et articles ont le même poids. Réussite : un recruteur trouve le CV et comprend son profil sans chercher, et un lecteur lit confortablement un article long avec notes, références, tableaux et graphiques.

## Positioning

Le site d'une chercheuse qui écrit : le parcours professionnel et le travail d'écriture se renforcent l'un l'autre sur un même site, au lieu d'un CV en ligne d'un côté et d'un blog séparé de l'autre.

## Operating Context

- Pages (en français) : Accueil (présentation courte, lien vers le CV, derniers articles) ; Articles (liste par date, filtres par thème et par type) ; Article (lecture longue avec notes, références, tableaux, graphiques) ; À propos et CV (parcours lisible sur la page + PDF téléchargeable) ; pied de page avec e-mail et LinkedIn.
- Le contenu est rédigé dans Pages CMS par une personne qui n'est pas développeuse : les images (PNG, JPG, WebP, SVG) s'insèrent depuis le CMS, avec texte alternatif, légende et source saisissables (`.pages.yml`).
- Types d'articles de départ : analyse, note de lecture, entretien (exemples du brief, à confirmer).

## Capabilities and Constraints

- Site 100 % statique, choisi pour réduire la maintenance au minimum : aucune base de données, aucun backend, aucun compte lecteur, aucun formulaire, aucun commentaire. Toute fonctionnalité qui demanderait un serveur ou une base de données doit être soumise à l'utilisateur avant d'être construite.
- Filtres par thème et par type à faire côté client ou au moment du build, sans serveur.
- Flux RSS, métadonnées de partage (Open Graph), sitemap.
- Responsive, accessible, rapide ; images adaptées au mobile et de poids limité ; graphiques lisibles et agrandissables.
- Langue : français uniquement.
- Rien n'est publié ni mis en ligne sans l'accord de l'utilisateur.
- Il faut aussi régler le soucis suivant : il n'y a qu'elle qui peut publier sur le site. Donc il faut qu'elle ai un accès spécial. Elle ne sait pas coder, n'a jamais fait d'informatique, donc ça doit être transparent pour elle. Si c'est impossible de lui faire un accès spécifique sans base de données, dis le moi et on en discuteras.

## Brand Commitments

- Références imposées par le brief (captures dans `../ProjectScreen/`) : AOC media (hiérarchie des titres, organisation, priorité au texte), Works in Progress (couleur affirmée, grands titres), et dans une moindre mesure Maggie Appleton (personnalité, liens entre thèmes, notes en marge). AOC et WIP priment. On reprend les principes sans copier mises en page, illustrations ni identités.
- Ton attendu : revue éditoriale, moderne et professionnel.
- Interdits : dégradés violets, grilles de cartes à icônes, animations gratuites, slogans creux, illustrations génériques générées par IA.
- Couleurs aimées ou à éviter : éviter les couleurs trop brut. Essayé de resté dans quelque chose de moderne. Le bordeau, le blanc, le noir, le rose sont ses couleurs préférées.

## Evidence on Hand

Aucun contenu réel pour l'instant. Restent « À COMPLÉTER », sans jamais rien inventer :

- Nom, situation (études / poste), poste ou domaine de recherche visé.
- Thèmes d'écriture (3 à 5).
- E-mail et lien LinkedIn.
- CV (contenu et PDF), photo éventuelle, articles.

Tout contenu de test doit être clairement identifié comme tel et retiré avant la mise en ligne. Les articles et images du modèle Astro (`src/content/blog/`, `src/assets/blog-placeholder-*`) ne sont pas du contenu réel.

## Product Principles

1. **Le recruteur en quelques secondes** : qui elle est, ce qu'elle cherche, où est le CV, visibles sans défilement ni recherche.
2. **Le texte d'abord** : la lecture longue (notes, références, tableaux, graphiques) est le cœur du site, pas un accessoire.
3. **Rien d'inventé** : chaque fait sur son parcours ou ses articles vient d'elle ; les manques restent marqués « À COMPLÉTER ».
4. **Maintenance minimale** : statique, contenu dans le dépôt, éditable depuis Pages CMS sans toucher au code.

## Accessibility & Inclusion

Accessibilité exigée par le brief (aucun niveau de norme précisé ; viser WCAG 2.2 AA par défaut). Texte alternatif obligatoire pour les images, graphiques lisibles sur mobile.
