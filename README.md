<h1 align="center">🎬 Univers Tracker</h1>

<p align="center">
  <b>Suis ton visionnage des grandes sagas — Marvel &amp; Star Wars — dans l'ordre chronologique.</b><br>
  Un hub à onglets, en un seul fichier HTML autonome, pour cocher films et séries et ne rien rater avant les prochaines sorties.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black">
  <img alt="Sans dépendance" src="https://img.shields.io/badge/d%C3%A9pendances-0-brightgreen">
  <img alt="Fichier unique" src="https://img.shields.io/badge/fichier-unique-blue">
</p>

<p align="center">
  <img src="assets/screenshot-marvel.png" width="49%" alt="Onglet Marvel">
  <img src="assets/screenshot-starwars.png" width="49%" alt="Onglet Star Wars">
</p>

## ✨ Fonctionnalités

- **Deux univers en onglets** — Marvel (MCU) et Star Wars, chacun avec son thème, son logo et ses couleurs.
- **Ordre chronologique interne** — les événements dans l'ordre de l'histoire (pas l'ordre de sortie), avec les dates in-universe (années MCU, av./ap. bataille de Yavin).
- **Films ET séries** — longs-métrages, séries live-action et séries animées, chacun avec son badge (SAGA, ESSENTIEL, SÉRIE, ANIMÉ…).
- **Suivi d'avancement** — clique sur un titre pour le cocher ; barre de progression et compteur « vus / total ». La progression est **sauvegardée automatiquement** dans le navigateur, séparément pour chaque univers.
- **Filtres** — Films / Séries / Animés / Essentiels / À voir.
- **Compte à rebours** — jusqu'au prochain film au cinéma de chaque univers.
- **Polices thématiques** — *Anton* pour Marvel, *Orbitron* pour Star Wars.
- **Zéro dépendance, un seul fichier** — HTML, CSS et JS réunis. Fonctionne hors ligne (repli automatique pour les logos et les polices).

## 🚀 Utilisation

1. Ouvre **`univers-tracker.html`** dans ton navigateur (double-clic).
2. Choisis l'univers via les onglets en haut.
3. Clique sur un film ou une série pour le marquer comme vu.
4. Mets la page en favori (Ctrl+D) pour retrouver ta progression à chaque visite.

> 💡 La sauvegarde est liée au navigateur : ouvre toujours le même fichier, dans le même navigateur, pour conserver ton avancement.

## 🧩 Ajouter un univers

Tout est piloté par le tableau `UNIVERSES` dans le fichier. Ajoute une entrée avec le nom, la couleur, l'URL du logo, les sagas (films &amp; séries) et la date du prochain film : l'onglet, le thème et le compte à rebours apparaissent automatiquement.

## 🗺️ Feuille de route

L'avancement du projet et les idées à venir sont suivis dans [`TODO.md`](TODO.md).

## 📅 Prochaines sorties suivies

| Univers | Prochain film | Date |
|---|---|---|
| Marvel | *Avengers: Doomsday* | 18 décembre 2026 |
| Star Wars | *Star Wars: Starfighter* | 28 mai 2027 |

## 🛠️ Stack

HTML + CSS + JavaScript vanilla, sans framework ni build. Logos officiels chargés depuis Wikimedia Commons (avec repli SVG intégré), polices via Google Fonts (avec repli système).

---

<p align="center"><i>Projet personnel — bon visionnage ! 🍿</i></p>
