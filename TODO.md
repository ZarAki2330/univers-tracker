# Univers Tracker — Feuille de route

Liste des fonctionnalités à faire et des améliorations.

**Progression : 29 / 36 — 81 %**

`███████████████░░░░░`

## Estimation du temps de travail

_Estimations approximatives, en heures de travail équivalent développeur (pas le temps réel de nos échanges). À réévaluer à chaque mise à jour de la feuille de route._

- **Réalisé** (29 tâches) : **~15,5 h** — l'essentiel : les neuf frises chronologiques (Marvel, Star Wars, Le Seigneur des Anneaux, MonsterVerse, Jurassic Park, James Bond, Wizarding World, DC et Conjuring, films + séries), leur hub unique à onglets thémé, la sauvegarde d'avancement, les logos, les polices, le dépôt git et sa mise en ligne sur GitHub.
- **Restant** (7 tâches) : **~6,5 h** (hors la tâche récurrente « ajouter un nouvel univers », au temps variable).
- **Total projet** : **~22 h**.

Détail des tâches restantes :

| Tâche | Est. |
|---|---|
| Vérifier le rendu des vrais logos | ~0,5 h |
| Logos + polices intégrés en local | ~1 h |
| Vérifier l'affichage sur mobile | ~1 h |
| Ajouter un nouvel univers (récurrent) | variable |
| Export / import de l'avancement | ~1 h |
| Liens « où regarder » par titre | ~1,5 h |
| Refonte de l'interface (navbar, filtres…) | ~3 h |

## Bugs à corriger

_Aucun bug en attente. 🎉_

## Priorité haute

- [ ] **Vérifier le rendu des vrais logos chez toi** — confirmer que les logos officiels Marvel et Star Wars (chargés depuis Wikimedia) s'affichent bien avec internet. Si un lien casse ou s'affiche mal, basculer sur l'intégration locale (voir « Qualité »).

## Qualité du projet

- [ ] **Intégrer les logos et les polices en local** — pour un rendu 100 % fidèle et hors ligne, embarquer les vrais logos (data URI dans le HTML) et les polices Anton / Orbitron (fichiers `.woff2` en local) au lieu de dépendre d'internet. Nécessite de récupérer les fichiers officiels.
- [ ] **Vérifier l'affichage sur mobile / petits écrans** — tester la frise, les onglets, la barre de filtres et les cartes sur un écran étroit ; ajuster le responsive si besoin (retours à la ligne des badges, taille des logos, barre collante).
- [ ] **Refonte de l'interface du site** — repenser l'ergonomie et le design : une vraie barre de navigation (navbar), une meilleure présentation des filtres, une mise en page plus soignée pour les onglets et la frise.

## Nouvelles fonctionnalités

- [ ] **Ajouter un nouvel univers** _(tâche récurrente)_ — enrichir régulièrement le tracker avec de nouvelles sagas (Alien, Mission: Impossible, La Planète des singes, Le Trône de Fer…). Une entrée dans le tableau `UNIVERSES` (nom, couleur, URL du logo, sagas/films, date du prochain film) suffit : l'onglet, le thème et le compte à rebours apparaissent automatiquement. _Déjà ajoutés : Marvel, Star Wars, Le Seigneur des Anneaux, MonsterVerse, Jurassic Park, James Bond, Wizarding World, DC, Conjuring._
- [ ] **Export / import de l'avancement** — bouton pour sauvegarder sa progression dans un fichier `.json` et la recharger. Utile car le stockage local est lié à un seul navigateur : sans ça, on perd son avancement en changeant d'appareil ou de navigateur.
- [ ] **Liens « où regarder » par titre** — ajouter, sur chaque film/série, un lien vers la plateforme de streaming (Disney+…) pour lancer le visionnage directement depuis la frise.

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
- [x] **Ajout d'un 5ᵉ univers : Jurassic Park** — la saga des dinosaures en ordre chronologique (Jurassic Park → Le Monde perdu → Jurassic Park III → Jurassic World → La Colo du Crétacé → Fallen Kingdom → Le Monde d'après → La Théorie du chaos → Renaissance), thème ambre & rouge (repris des couleurs du logo du film), police Bungee, logo officiel du film chargé depuis Wikimedia. Pas de film à venir daté : affichage « dernier film sorti » au lieu du compte à rebours (nouvelle gestion des univers sans prochaine sortie).
- [x] **Ajout d'un 6ᵉ univers : James Bond** — les 25 films de 007 regroupés par ère/acteur (Connery → Lazenby → Moore → Dalton → Brosnan → Craig) + Bond 26 à venir, thème argent & rouge (façon « gun barrel », d'après le logo officiel), police Playfair Display, logo officiel 007 chargé depuis Wikimedia (forcé en blanc). Statut « Bond 26 en développement » (Denis Villeneuve à la réalisation, pas encore daté).
- [x] **Ajout d'un 7ᵉ univers : Wizarding World** — le monde des sorciers en ordre chronologique (les 3 Animaux Fantastiques, années 1920-30, puis les 8 Harry Potter, années 1990) + la série HBO à venir (2027). Thème **or lumineux & argent** et police serif (Cormorant Garamond) repris de l'identité officielle Wizarding World (agence Pentagram : l'or complète l'argent du logo Harry Potter), logo officiel Wizarding World chargé depuis le wiki.
- [x] **Retrait du badge ESSENTIEL** — le badge (et son filtre) mélangeait deux logiques incohérentes selon les univers (« indispensable à l'intrigue » vs « les meilleurs films »). Supprimé de tous les univers pour éviter la confusion ; les badges SAGA, SÉRIE et ANIMÉ sont conservés.
- [x] **Ajout d'un 8ᵉ univers : DC** — organisé par continuité (DC n'est pas une seule chronologie) : le nouveau **DCU** de James Gunn en ordre de sortie (Creature Commandos, Superman, Peacemaker S2, Supergirl, Clayface, Lanterns…), l'ancien **DCEU** (2013-2023, de Man of Steel à Aquaman 2) et les films **indépendants** (Joker, The Batman). Thème bleu DC (couleur de marque du logo « DC Bullet »), police Archivo Black, compte à rebours vers *Clayface* (sept. 2026).
- [x] **Ajout d'un 9ᵉ univers : Conjuring** — l'univers des Warren en ordre chronologique (par année où se déroulent les films : La Nonne 1952 → … → Les Derniers Rites 1986), thème horreur noir & rouge sang et police serif ancienne (IM Fell English) d'après la charte des films. Statut « dernier film sorti » (série HBO Max en développement, non datée).
- [x] **Ajout des Spider-Man (hors MCU) à l'onglet Marvel** — la trilogie de Sam Raimi (2002-2007), The Amazing Spider-Man (2012-2014) et le Spider-Verse animé (New Generation, Across, Beyond), en sections bonus (Marvel passe à 66 titres).
- [x] **Bouton « Tout cocher / Tout décocher » par saga** — chaque section a un bouton pour marquer (ou démarquer) tous ses titres d'un coup ; le libellé bascule selon l'état et la progression se met à jour.
- [x] **Séparation du code en fichiers + optimisation** — le `univers-tracker.html` est allégé en une simple structure qui charge trois fichiers dédiés : `styles.css` (le style), `data.js` (les univers, films et logos) et `app.js` (la logique). CSS mort retiré et README mis à jour (structure du projet, ajout d'un univers via `data.js`).
