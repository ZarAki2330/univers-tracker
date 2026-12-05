# Univers Tracker

Page web locale pour suivre son visionnage des grandes sagas (28 univers), dans l'ordre de l'histoire ou de sortie.

À lire avant de travailler : `README.md` (utilisation, structure) et `TODO.md` (feuille de route, la seule liste de tâches, à mettre à jour avec le pourcentage à chaque tâche terminée).

## Façon de travailler

- Tout en **français** : interface, échanges, messages de commit.
- Un commit par tâche, avec un message court : une phrase qui dit ce qui change.
- Ne jamais inventer une date de sortie, une note ou un identifiant IMDb : les vérifier, ou laisser vide.

## Structure

HTML, CSS et JavaScript sans framework, sans dépendance ni étape de construction. On ouvre `univers-tracker.html` dans le navigateur.

| Fichier | Rôle |
|---|---|
| `univers-tracker.html` | structure de la page |
| `styles.css` | thèmes par univers (`body[data-theme="<id>"]`), navbar, frise, cartes |
| `data.js` | données : `UNIVERSES`, `CATEGORIES`, `RATINGS`, `RELEASE`, `WATCH`, `POSTERS`, logos |
| `app.js` | logique : onglets, filtres, cases à cocher, recherche, progression |

Pour ajouter un univers : une entrée dans `UNIVERSES` (`data.js`), et un thème dans `styles.css` si besoin. Les titres homonymes se distinguent par la clé « titre|année ».

## Règles

- **La progression est enregistrée dans le navigateur** : ne jamais changer l'identifiant d'un titre existant, sinon les cases déjà cochées sont perdues.
- **Accessibilité WCAG 2.1 A/AA** : 0 violation axe-core sur les 28 univers, à conserver. Contraste d'au moins 4,5:1 dans chaque thème, tout au clavier, `prefers-reduced-motion` respecté.
- Thème sombre uniquement : le thème clair a été essayé puis retiré.
- Tout ce qui vient d'internet (logos, affiches, polices) garde un affichage de secours hors ligne.
