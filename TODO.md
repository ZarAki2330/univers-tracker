# Univers Tracker — Feuille de route

Liste des fonctionnalités à faire et des améliorations.

**Progression : 20 / 27 — 74 %**

`███████████████░░░░░`

## Estimation du temps de travail

_Estimations approximatives, en heures de travail équivalent développeur (pas le temps réel de nos échanges). À réévaluer à chaque mise à jour de la feuille de route._

- **Réalisé** (20 tâches) : **~10 h** — l'essentiel : les quatre frises chronologiques (Marvel, Star Wars, Le Seigneur des Anneaux et MonsterVerse, films + séries), leur hub unique à onglets thémé, la sauvegarde d'avancement, les logos, les polices, le dépôt git et sa mise en ligne sur GitHub.
- **Restant** (7 tâches) : **~5,5 h** (hors la tâche récurrente « ajouter un nouvel univers », au temps variable).
- **Total projet** : **~15 h**.

Détail des tâches restantes :

| Tâche | Est. |
|---|---|
| Vérifier le rendu des vrais logos | ~0,5 h |
| Logos + polices intégrés en local | ~1 h |
| Vérifier l'affichage sur mobile | ~1 h |
| Ajouter un nouvel univers (récurrent) | variable |
| Export / import de l'avancement | ~1 h |
| Liens « où regarder » par titre | ~1,5 h |
| Bouton « cocher toute une saga » | ~0,5 h |

## Bugs à corriger

_Aucun bug en attente. 🎉_

## Priorité haute

- [ ] **Vérifier le rendu des vrais logos chez toi** — confirmer que les logos officiels Marvel et Star Wars (chargés depuis Wikimedia) s'affichent bien avec internet. Si un lien casse ou s'affiche mal, basculer sur l'intégration locale (voir « Qualité »).

## Qualité du projet

- [ ] **Intégrer les logos et les polices en local** — pour un rendu 100 % fidèle et hors ligne, embarquer les vrais logos (data URI dans le HTML) et les polices Anton / Orbitron (fichiers `.woff2` en local) au lieu de dépendre d'internet. Nécessite de récupérer les fichiers officiels.
- [ ] **Vérifier l'affichage sur mobile / petits écrans** — tester la frise, les onglets, la barre de filtres et les cartes sur un écran étroit ; ajuster le responsive si besoin (retours à la ligne des badges, taille des logos, barre collante).

## Nouvelles fonctionnalités

- [ ] **Ajouter un nouvel univers** _(tâche récurrente)_ — enrichir régulièrement le tracker avec de nouvelles sagas (DC, Harry Potter, Jurassic Park, Alien, James Bond, Le Trône de Fer…). Une entrée dans le tableau `UNIVERSES` (nom, couleur, URL du logo, sagas/films, date du prochain film) suffit : l'onglet, le thème et le compte à rebours apparaissent automatiquement. _Déjà ajoutés : Marvel, Star Wars, Le Seigneur des Anneaux, MonsterVerse._
- [ ] **Export / import de l'avancement** — bouton pour sauvegarder sa progression dans un fichier `.json` et la recharger. Utile car le stockage local est lié à un seul navigateur : sans ça, on perd son avancement en changeant d'appareil ou de navigateur.
- [ ] **Liens « où regarder » par titre** — ajouter, sur chaque film/série, un lien vers la plateforme de streaming (Disney+…) pour lancer le visionnage directement depuis la frise.
- [ ] **Bouton « cocher toute une saga »** — permettre de marquer d'un coup tous les titres d'une section (ex. toute la Saga de l'Infini, toute la Prélogie) comme vus, plutôt qu'un par un.

## En attente

_(rien en attente)_

## Terminé

- [x] **Recommandation d'ordre de visionnage du MCU + réponse sur les X-Men** — ordre complet (Saga de l'Infini puis Saga du Multivers) en vue d'*Avengers: Doomsday* (18 déc. 2026), et explication du pourquoi il est cette fois pertinent de regarder les films X-Men (retour du casting Fox dans Doomsday).
- [x] **Frise Marvel chronologique interactive** — première version : timeline verticale par sagas, dates in-universe, cases à cocher, barre de progression et compte à rebours vers Doomsday.
- [x] **Séries Disney+ ajoutées à la frise Marvel** — WandaVision, Loki, Ms. Marvel, Hawkeye, Moon Knight, Secret Invasion, Agatha, Daredevil: Born Again… intégrées à leur place chronologique, avec badges SÉRIE/SPÉCIAL et filtres Films / Séries.
- [x] **Logo Marvel intégré** — bandeau logo en en-tête (boîte rouge + « MARVEL »).
- [x] **Frise Star Wars chronologique** — tous les films + séries live-action et animées, en ordre interne, avec dates en av. / ap. bataille de Yavin, badges SAGA / SÉRIE / ANIMÉ et compte à rebours vers *Starfighter* (28 mai 2027).
- [x] **Fusion en un hub unique à onglets** — Marvel et Star Wars réunis dans une seule page, chacun avec son thème (couleurs, fond), son logo, son avancement séparé et sauvegardé, ses filtres et son compte à rebours. Structure extensible à d'autres univers.
- [x] **Correction de l'alignement du badge SAGA** — bug d'alignement dû à une collision de noms de classes CSS (`.saga` de section vs `badge saga`) ; badge renommé, tous les badges désormais alignés avec le titre.
- [x] **Centrage du texte des boutons** — onglets et filtres passés en flex centré, en capitales, texte correctement centré.
- [x] **Point de l'onglet actif rendu visible** — il se confondait avec la couleur du bouton sélectionné ; passé en couleur contrastée (blanc sur Marvel, sombre sur Star Wars).
- [x] **Vrais logos officiels via URL** — logos Marvel et Star Wars chargés depuis Wikimedia Commons, avec repli automatique sur des SVG intégrés si internet est indisponible.
- [x] **Correction du bug du logo Star Wars** — le filtre « forcer en jaune » coloriait tout un bloc jaune sur un fichier à fond opaque ; remplacé par la version officielle jaune sur fond transparent.
- [x] **Polices thématiques** — *Anton* (bold cinématographique) pour Marvel et *Orbitron* (sci-fi géométrique) pour Star Wars, appliquées aux titres, onglets, dates et chiffres, avec repli sur une police système hors ligne.
- [x] **Sauvegarde du projet sur le disque** — dossier `C:\Claude-Workspace\univers-tracker` créé avec `univers-tracker.html`, `README.md` et `.gitignore`.
- [x] **Dépôt git local initialisé** — `git init` + premier commit sur la branche `main`.
- [x] **Artefact Cowork persistant** — « mes-frises-cinema » enregistré dans la galerie pour rouvrir la frise sans repasser par la conversation.
- [x] **Fichier `.gitattributes`** — normalise les fins de ligne (LF dans le dépôt, `* text=auto eol=lf`) pour un rendu cohérent multiplateforme et pour faire disparaître l'avertissement « LF will be replaced by CRLF » sous Windows.
- [x] **Mise en ligne sur GitHub** — dépôt distant `origin` configuré (`github.com/ZarAki2330/univers-tracker`) et code poussé sur la branche `main`.
- [x] **Peaufinage de la page GitHub** — README d'accueil enrichi (badges, captures d'écran Marvel & Star Wars, fonctionnalités, utilisation, tableau des prochaines sorties, lien vers la feuille de route) + description et topics proposés pour le dépôt.
- [x] **Ajout d'un 3ᵉ univers : Le Seigneur des Anneaux** — Terre du Milieu en ordre chronologique (Les Anneaux de Pouvoir → La Guerre des Rohirrim → trilogie Le Hobbit → Le Chasseur de Gollum → trilogie Le Seigneur des Anneaux), dates en 2ᵉ Âge / T.A., thème vert & or, police Cinzel, logo dédié et compte à rebours vers *Le Chasseur de Gollum* (déc. 2027).
- [x] **Ajout d'un 4ᵉ univers : MonsterVerse** — Godzilla × Kong en ordre chronologique (Kong: Skull Island → Skull Island → Godzilla → Monarch: Legacy of Monsters → King of the Monsters → Godzilla vs. Kong → The New Empire), thème cyan atomique & orange, police Teko, logo dégradé et compte à rebours vers *Godzilla x Kong: Supernova* (mars 2027).
