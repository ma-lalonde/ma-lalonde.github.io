---
title: "Chocolat Infini (2024-2026)"
description: "J'ai fondé Chocolat Infini, ma PME de fabrication (2024-2026), où j'ai synchronisé la boutique, les paiements, la comptabilité et l'inventaire, automatisé la torréfaction et le tempérage, et récupéré des heures chaque semaine."
tag: project
date: 2026-09-30
image: '/images/chocolat_infini_home.jpg'
---

## Résumé

**Contexte** - J'ai fondé et fait rouler seul une PME de fabrication alimentaire (2024-2026), qui comprenait la production, la boutique en ligne, la comptabilité et l'inventaire.

**Problème** - Je perdais du temps de trois façons. Entre la boutique en ligne, les paiements et la comptabilité, les mêmes données se ressaisissaient à la main. La torréfaction se surveillait à la main. Des lots de chocolat mal tempérés étaient à refaire.

**Ce que j'ai fait** - J'ai synchronisé la boutique en ligne (WooCommerce), les paiements, la comptabilité et l'inventaire (ERPNext). J'ai automatisé la torréfaction en boucle fermée. J'ai ajouté un contrôle de température aux machines de tempérage.

**Résultat** -

- La boutique, les paiements, la comptabilité et l'inventaire se synchronisent, ce qui me fait récupérer au moins 1 heure par semaine et supprime une tâche pénible.
- La torréfaction est automatisée en boucle fermée, ce qui me fait récupérer 3 à 5 heures par semaine et rend la qualité plus constante.
- Le contrôle de température des machines de tempérage élimine des heures par semaine de lots refaits et améliore la qualité.
- Quelques-unes de mes barres ont remporté des médailles d'or au [Craft Chocolat Challenge 2025](https://www.craftchocolatchallenge.com/season-four).

**Outils** - Home Assistant, PCB 2 couches sur mesure, contrôle de température en boucle fermée, ERPNext, WordPress/WooCommerce.

## L'histoire complète

![chocolat-infini-home](/images/chocolat_infini_home.jpg)

J'ai lancé Chocolat Infini à partir de zéro en 2024, après un voyage au Costa Rica et en Équateur, et je l'ai opéré seul jusqu'en 2026. C'était une fabrique de chocolat bean-to-bar, un métier traditionnellement d'intuition, où il est difficile de faire évoluer les recettes et de reproduire les mêmes résultats d'un lot à l'autre. C'était aussi un laboratoire où je pouvais modifier les machines et optimiser le procédé de fabrication.

Quelques-unes de mes barres ont remporté des médailles d'or au [Craft Chocolat Challenge 2025](https://www.craftchocolatchallenge.com/season-four).

J'ai tout bâti moi-même : j'ai modifié chaque machine, conçu les contrôleurs de température en boucle fermée et les PCB qui les pilotent, puis développé l'intégration logicielle entre le site web, le processeur de paiement et ERPNext.

Une des particularités les plus originales de cette petite opération, c'était que _chaque machine_ était modifiée et contrôlée à distance par un tableau de bord Home Assistant clair. Ça amenait une rigueur industrielle à un métier traditionnellement artisanal, et ça m'a permis d'améliorer rapidement les recettes.

![ha-dashboard](/images/ha_dashboard.png)

Parmi les projets techniques liés au chocolat sur lesquels j'ai travaillé pour faire grossir l'entreprise :
- J'ai mis en boucle fermée un petit torréfacteur électrique à tambour Behmor, qui torréfiait les fèves de cacao parfaitement, peu importe la météo.

![roasting-curve](/images/roasting_curve.png)

- J'ai ajouté des contrôleurs de température en boucle fermée à chaque machine, y compris les mélangeurs à pierre qui broient les grués de cacao et le sucre en masse de chocolat, et les machines de tempérage qui font cristalliser le chocolat en une barre brun foncé, brillante et savoureuse. Un simple PCB deux couches peut être un outil très rentable.

![chocolate-controller](/images/chocolate_controller.jpg)

- J'imprimais et je découpais l'emballage à l'atelier avec une découpeuse à matrice.
- J'ai fait une intégration logicielle complète entre le site web, le processeur de paiement et le logiciel de comptabilité/inventaire (ERPNext), ce qui sauvait beaucoup de temps à l'impôt ou quand vient le temps de commander de nouveaux ingrédients.

Visitez le site officiel pour tout savoir sur le chocolat : [chocolatinfini.com](https://chocolatinfini.com).
