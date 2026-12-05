---
title: "CONTENU DE TEST — Analyse statistique d'une enquête"
description: "Exemple de résumé : la question étudiée, les données, ce que le projet a montré. Affiché dans la liste de la page À propos."
annee: "2025"
outils: [R, Questionnaire, Régression]
lien: ""
draft: false
---

Exemple de page projet, écrite dans Pages CMS comme un article. Ce texte n'est pas réel.[^1]

## Données et méthode

Le traitement a été fait avec R :

```r
library(dplyr)
enquete |>
  group_by(categorie) |>
  summarise(age_moyen = mean(age, na.rm = TRUE))
```

| Catégorie   | Effectif | Âge moyen |
| ----------- | -------: | --------: |
| Catégorie A |      240 |      41,2 |
| Catégorie B |      198 |      38,7 |

[^1]: Exemple de note de bas de page.
