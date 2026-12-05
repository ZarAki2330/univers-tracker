<p align="center">
  <img src="univers-tracker-logo.svg" alt="Univers Tracker" width="420">
</p>

<p align="center">
  <b>Suis ton visionnage des grandes sagas — dans l'ordre de l'histoire ou de sortie.</b><br>
  Un hub à onglets couvrant <b>28 univers</b> (Marvel, Star Wars, Le Seigneur des Anneaux,
  MonsterVerse, Jurassic Park, James Bond, Wizarding World, DC, Dune, Star Trek, Alien/Predator…)
  pour cocher films et séries et ne rien rater.
</p>

<p align="center">
  <img alt="HTML, CSS et JavaScript" src="https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-vanilla-7C5CFF?style=flat-square&labelColor=0B0D13&logo=javascript&logoColor=white">
  <img alt="Sans dépendance" src="https://img.shields.io/badge/d%C3%A9pendances-0-4BD5FF?style=flat-square&labelColor=0B0D13">
  <img alt="28 univers" src="https://img.shields.io/badge/univers-28-F0B429?style=flat-square&labelColor=0B0D13">
  <img alt="Accessibilité" src="https://img.shields.io/badge/WCAG%202.2%20A%2FAA-0%20violation-4BD5FF?style=flat-square&labelColor=0B0D13">
  <a href="https://github.com/ZarAki2330/univers-tracker/actions/workflows/ci.yml"><img alt="Vérification automatique" src="https://img.shields.io/github/actions/workflow/status/ZarAki2330/univers-tracker/ci.yml?branch=main&style=flat-square&labelColor=0B0D13&label=v%C3%A9rification"></a>
</p>

<p align="center">
  <a href="#fonctionnalités"><b>Fonctionnalités</b></a> ·
  <a href="#utilisation"><b>Utilisation</b></a> ·
  <a href="#ajouter-un-univers"><b>Ajouter un univers</b></a> ·
  <a href="TODO.md"><b>Feuille de route</b></a>
</p>

> [!TIP]
> Aucune installation : on télécharge le dossier et on ouvre `univers-tracker.html` dans son navigateur.

## Fonctionnalités

- **28 univers en onglets**, chacun avec son thème, son logo, ses couleurs et sa police, regroupés par catégories (Super-héros, Science-fiction, Horreur…).
- **Deux ordres d'affichage** : l'**ordre de l'histoire** (chronologie interne, dates in-universe) et, pour Marvel, un **ordre de sortie** qui dissocie les univers — le MCU découpé par **Phases**, les films **X-Men (Fox)** et **Sony**, les séries **Netflix (Defenders)**.
- **Films ET séries** (live-action et animation), avec des badges SÉRIE / ANIMÉ / SPÉCIAL.
- **Affiches des films** sur chaque carte (chargées à la volée, avec une tuile de secours si l'image manque ou hors ligne).
- **Pastilles de plateformes** de streaming par abonnement (Disney+, Netflix…) et **note** (★) indicative sur chaque titre.
- **Lien « où regarder »** par titre (ouvre JustWatch) et **recherche globale** dans tous les univers à la fois.
- **Page d'accueil « Ma collection »** : avancement global, prochaines sorties avec compte à rebours, et une carte de progression par univers.
- **Suivi d'avancement** : clique (ou clavier) pour cocher, barre de progression, **« Tout cocher »** par saga et bouton **« Reprendre »** (aller au prochain titre non vu). Sauvegarde **automatique** dans le navigateur, séparément par univers, avec **export / import** en fichier `.json`.
- **Accessible** : navigation et coche au clavier, libellés pour lecteurs d'écran (ARIA), contrastes renforcés et respect de `prefers-reduced-motion` — **0 violation WCAG 2.2 A/AA**, vérifié avec axe-core sur l'accueil et les 28 univers à chaque envoi sur GitHub.
- **Responsive** : utilisable de 320 px de large au grand écran, en portrait comme en paysage.
- **Zéro dépendance.** Fonctionne hors ligne (replis automatiques pour les logos et les polices).

## Structure du projet

Le code est séparé en quatre fichiers, à garder **dans le même dossier** :

| Fichier | Rôle |
|---|---|
| `univers-tracker.html` | La structure de la page (à ouvrir dans le navigateur). |
| `styles.css` | Tout le style : thèmes par univers, navbar, frise, cartes, accessibilité. |
| `data.js` | Les **données** : univers, films, séries, notes, dates de sortie, affiches, plateformes. |
| `app.js` | La **logique** : onglets, modes d'affichage, filtres, cases à cocher, recherche, progression. |

Le dossier `scripts/` et le `package.json` ne servent qu'aux vérifications : le site n'en a pas besoin.

## Vérifications automatiques

À chaque envoi sur GitHub, la CI vérifie que :

- le JavaScript se lit sans erreur ;
- les données sont cohérentes : univers et catégories, titres en double, notes, dates, plateformes, et toute affiche, note ou date rattachée à un titre qui existe (`npm run verifier`, sans installation) ;
- l'accueil et les 28 univers n'ont aucune violation WCAG 2.2 A/AA (axe-core) et ne débordent pas sur un écran de 320 px (`npm run audit`, après `npm install` et `npx playwright install chromium`).

## Utilisation

1. Garde les 4 fichiers dans le même répertoire.
2. Ouvre **`univers-tracker.html`** dans ton navigateur (double-clic).
3. Choisis un univers via les onglets, puis clique (ou tabulation + Entrée/Espace) sur un titre pour le marquer comme vu.
4. Mets la page en favori (Ctrl+D) pour retrouver ta progression.

> La sauvegarde est liée au navigateur : ouvre toujours le même fichier, dans le même navigateur. Pour transférer ton avancement, utilise l'export / import `.json` du bloc « Sauvegarde ».

## Ajouter un univers

Tout se passe dans **`data.js`** : ajoute une entrée au tableau `UNIVERSES` (nom, couleur, logo, sagas avec leurs films/séries, date du prochain film). L'onglet, le thème et le compte à rebours apparaissent automatiquement. Pour un thème dédié, ajoute un bloc `body[data-theme="<id>"]{…}` dans `styles.css`.

## Feuille de route

L'avancement du projet et les idées à venir sont suivis dans [`TODO.md`](TODO.md).

## Stack

HTML + CSS + JavaScript vanilla, sans framework ni build. Affiches servies par un CDN public (identifiants IMDb), logos officiels chargés depuis le web (avec repli intégré), polices via Google Fonts (avec repli système).

---

<p align="center"><i>Projet personnel — bon visionnage.</i></p>
