<h1 align="center">Univers Tracker</h1>

<p align="center">
  <b>Suis ton visionnage des grandes sagas — dans l'ordre de l'histoire ou de sortie.</b><br>
  Un hub à onglets couvrant <b>28 univers</b> (Marvel, Star Wars, Le Seigneur des Anneaux,
  MonsterVerse, Jurassic Park, James Bond, Wizarding World, DC, Dune, Star Trek, Alien/Predator…)
  pour cocher films et séries et ne rien rater.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black">
  <img alt="Sans dépendance" src="https://img.shields.io/badge/d%C3%A9pendances-0-brightgreen">
  <img alt="Accessibilité" src="https://img.shields.io/badge/WCAG_2.1_A%2FAA-0_violation-brightgreen">
</p>

## Fonctionnalités

- **28 univers en onglets**, chacun avec son thème, son logo, ses couleurs et sa police, regroupés par catégories (Super-héros, Science-fiction, Horreur…).
- **Deux ordres d'affichage** : l'**ordre de l'histoire** (chronologie interne, dates in-universe) et, pour Marvel, un **ordre de sortie** qui dissocie les univers — le MCU découpé par **Phases**, les films **X-Men (Fox)** et **Sony**, les séries **Netflix (Defenders)**.
- **Films ET séries** (live-action et animation), avec des badges SÉRIE / ANIMÉ / SPÉCIAL.
- **Affiches des films** sur chaque carte (chargées à la volée, avec une tuile de secours si l'image manque ou hors ligne).
- **Pastilles de plateformes** de streaming par abonnement (Disney+, Netflix…) et **note** (★) indicative sur chaque titre.
- **Lien « où regarder »** par titre (ouvre JustWatch) et **recherche globale** dans tous les univers à la fois.
- **Page d'accueil « Ma collection »** : avancement global, prochaines sorties avec compte à rebours, et une carte de progression par univers.
- **Suivi d'avancement** : clique (ou clavier) pour cocher, barre de progression, **« Tout cocher »** par saga et bouton **« Reprendre »** (aller au prochain titre non vu). Sauvegarde **automatique** dans le navigateur, séparément par univers, avec **export / import** en fichier `.json`.
- **Accessible** : navigation et coche au clavier, libellés pour lecteurs d'écran (ARIA), contrastes renforcés et respect de `prefers-reduced-motion` — **0 violation WCAG 2.1 A/AA** (vérifié avec axe-core sur les 28 univers).
- **Zéro dépendance.** Fonctionne hors ligne (replis automatiques pour les logos et les polices).

## Structure du projet

Le code est séparé en quatre fichiers, à garder **dans le même dossier** :

| Fichier | Rôle |
|---|---|
| `univers-tracker.html` | La structure de la page (à ouvrir dans le navigateur). |
| `styles.css` | Tout le style : thèmes par univers, navbar, frise, cartes, accessibilité. |
| `data.js` | Les **données** : univers, films, séries, notes, dates de sortie, affiches, plateformes. |
| `app.js` | La **logique** : onglets, modes d'affichage, filtres, cases à cocher, recherche, progression. |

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
