<h1 align="center">🎬 Univers Tracker</h1>

<p align="center">
  <b>Suis ton visionnage des grandes sagas — dans l'ordre chronologique.</b><br>
  Un hub à onglets (Marvel, Star Wars, Le Seigneur des Anneaux, MonsterVerse, Jurassic Park,
  James Bond, Wizarding World, DC, Conjuring…) pour cocher films et séries et ne rien rater.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black">
  <img alt="Sans dépendance" src="https://img.shields.io/badge/d%C3%A9pendances-0-brightgreen">
</p>

<p align="center">
  <img src="assets/screenshot-marvel.png" width="49%" alt="Onglet Marvel">
  <img src="assets/screenshot-starwars.png" width="49%" alt="Onglet Star Wars">
</p>

## ✨ Fonctionnalités

- **Neuf univers en onglets**, chacun avec son thème, son logo, ses couleurs et sa police.
- **Ordre chronologique interne** (les événements dans l'ordre de l'histoire), avec les dates in-universe.
- **Films ET séries** (live-action et animation), avec des badges (SAGA, SÉRIE, ANIMÉ).
- **Suivi d'avancement** : clique pour cocher, barre de progression, et un bouton **« Tout cocher »** par saga. La progression est **sauvegardée automatiquement** dans le navigateur, séparément par univers.
- **Filtres** (Films / Séries / Animés / À voir) et **compte à rebours** vers le prochain film de chaque univers.
- **Zéro dépendance.** Fonctionne hors ligne (repli automatique pour les logos et les polices).

## 📁 Structure du projet

Le code est séparé en quatre fichiers, à garder **dans le même dossier** :

| Fichier | Rôle |
|---|---|
| `univers-tracker.html` | La structure de la page (à ouvrir dans le navigateur). |
| `styles.css` | Tout le style : thèmes par univers, onglets, frise, cartes… |
| `data.js` | Les **données** : le tableau `UNIVERSES` (films, séries, logos). |
| `app.js` | La **logique** : onglets, rendu, filtres, cases à cocher, compte à rebours. |

## 🚀 Utilisation

1. Garde les 4 fichiers (+ le dossier `assets/`) dans le même répertoire.
2. Ouvre **`univers-tracker.html`** dans ton navigateur (double-clic).
3. Choisis l'univers via les onglets, puis clique sur un titre pour le marquer comme vu.
4. Mets la page en favori (Ctrl+D) pour retrouver ta progression.

> 💡 La sauvegarde est liée au navigateur : ouvre toujours le même fichier, dans le même navigateur.

## 🧩 Ajouter un univers

Tout se passe dans **`data.js`** : ajoute une entrée au tableau `UNIVERSES` (nom, couleur, URL du logo, sagas avec leurs films/séries, date du prochain film). L'onglet, le thème et le compte à rebours apparaissent automatiquement. Pour un thème dédié, ajoute un bloc `body[data-theme="<id>"]{…}` dans `styles.css`.

## 🗺️ Feuille de route

L'avancement du projet et les idées à venir sont suivis dans [`TODO.md`](TODO.md).

## 🛠️ Stack

HTML + CSS + JavaScript vanilla, sans framework ni build. Logos officiels chargés depuis le web (avec repli SVG intégré), polices via Google Fonts (avec repli système).

---

<p align="center"><i>Projet personnel — bon visionnage ! 🍿</i></p>
