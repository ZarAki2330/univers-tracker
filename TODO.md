# Univers Tracker — Feuille de route

Liste des fonctionnalités à faire et des améliorations.

**Progression : 66 / 73 — 90 %**

`██████████████████░░`

## Estimation du temps de travail

_Estimations approximatives, en heures de travail équivalent développeur (pas le temps réel de nos échanges). À réévaluer à chaque mise à jour de la feuille de route._

- **Réalisé** (66 tâches) : **~56,5 h** — l'essentiel : les vingt-huit frises chronologiques (Marvel, Star Wars, Le Seigneur des Anneaux, MonsterVerse, Jurassic Park, James Bond, Wizarding World, DC, Conjuring, Fast & Furious, Mission: Impossible, Alien / Predator, Scream, Rocky / Creed, Pirates des Caraïbes, Terminator, La Planète des Singes, Transformers, Dune, Indiana Jones, Hunger Games, Twilight, Saw, Matrix, Star Trek, American Pie, Astérix et Obélix et Taxi, films + séries), leur hub unique thémé, la refonte de l'interface (navbar horizontale), le logo + favicon du site, une police par univers dans la navbar, les notes des films et les liens « où regarder », l'export / import de l'avancement, la sauvegarde d'avancement, les logos, les polices, le dépôt git et sa mise en ligne sur GitHub.
- **Restant** (7 tâches) : **~6,5 h** (hors la tâche récurrente « ajouter un nouvel univers », au temps variable).
- **Total projet** : **~57 h**.

Détail des tâches restantes :

| Tâche | Est. |
|---|---|
| Notes & commentaires personnels | ~1,5 h |
| Liste « à voir » / favoris | ~1,5 h |
| Bouton « Surprends-moi » (au hasard) | ~0,5 h |
| App installable (PWA, hors ligne) | ~1,5 h |
| Intégrer logos + polices en local | ~1 h |
| Vérifier le rendu des vrais logos | ~0,5 h |
| Ajouter un nouvel univers (récurrent) | variable |

## Bugs à corriger

_Aucun bug en attente. 🎉_

## Priorité haute

- [ ] **Vérifier le rendu des vrais logos chez toi** — confirmer que les logos officiels Marvel et Star Wars (chargés depuis Wikimedia) s'affichent bien avec internet. Si un lien casse ou s'affiche mal, basculer sur l'intégration locale (voir « Qualité »).

## Qualité du projet

- [ ] **Intégrer les logos et les polices en local** — pour un rendu 100 % fidèle et hors ligne, embarquer les vrais logos (data URI dans le HTML) et les polices (fichiers `.woff2` en local) au lieu de dépendre d'internet. Nécessite de récupérer les fichiers officiels.
- [ ] **En faire une app installable (PWA)** — ajouter un manifeste et un service worker pour pouvoir « installer » le tracker sur le téléphone/bureau (icône sur l'écran d'accueil, ouverture plein écran) et le faire fonctionner hors ligne.

## Nouvelles fonctionnalités

- [ ] **Notes & commentaires personnels** — pouvoir ajouter sa propre note (⭐ perso) et une remarque sur chaque titre, en plus de la note indicative.
- [ ] **Liste « à voir » / favoris** — une watchlist distincte de « vu », pour marquer les titres à regarder en priorité.
- [ ] **Bouton « Surprends-moi »** — pioche un film non vu au hasard quand on ne sait pas quoi regarder.
- [ ] **Vignettes / affiches des films** — afficher une petite affiche sur chaque carte (gros bond visuel ; nécessite une source d'images fiable).
- [ ] **Ajouter un nouvel univers** _(tâche récurrente)_ — enrichir régulièrement le tracker avec de nouvelles sagas (Alien, Mission: Impossible, La Planète des singes, Le Trône de Fer…). Une entrée dans le tableau `UNIVERSES` (nom, couleur, URL du logo, sagas/films, date du prochain film) suffit : l'onglet, le thème et le compte à rebours apparaissent automatiquement. _Déjà ajoutés : Marvel, Star Wars, Le Seigneur des Anneaux, MonsterVerse, Jurassic Park, James Bond, Wizarding World, DC, Conjuring, Fast & Furious, Mission: Impossible, Alien / Predator, Scream, Rocky / Creed, Pirates des Caraïbes, Terminator, La Planète des Singes, Transformers, Dune, Indiana Jones, Hunger Games, Twilight, Saw, Matrix, Star Trek, American Pie, Astérix et Obélix, Taxi._

## En attente

_(rien en attente)_

## Terminé

- [x] **Filtres avancés (décennie, note, statut)** — une barre « Affiner » ajoute trois filtres qui se **combinent** entre eux et avec les filtres de type : par **décennie** (déduite automatiquement des années présentes dans l'univers), par **note minimale** (★ 6+ / 7+ / 8+ / 9+) et par **statut** (Tous / Non vus / Vus, qui remplace l'ancien « À voir »). Accessible (menus déroulants et boutons étiquetés).
- [x] **Accessibilité (objectif du projet)** — vérifiée avec un audit automatisé (axe-core) : **0 violation WCAG A/AA sur les 28 univers**. Navigation et **coche au clavier** des titres (cases `role="checkbox"`, Entrée/Espace, focus visible), balayage **ARIA** complet (cases, onglets/catégories/filtres en `aria-pressed`, barre de progression `role="progressbar"`, libellés de titres, régions live), **lien d'évitement** « aller au contenu », **contrastes** recalculés sur les 28 thèmes (accent-texte, boutons, pastilles de date — tous ≥ 4,5), et respect de **`prefers-reduced-motion`** (animations et défilements réduits). Le lien ▶ « où regarder » a été sorti de la case à cocher pour éviter l'imbrication de contrôles.
- [x] **Vignettes / affiches des films (tous les univers)** — chaque carte affiche une petite affiche à gauche de la date. Les affiches réelles sont servies par le CDN public **metahub** (par identifiant IMDb, sans clé API), avec une **tuile de secours** automatique (dégradé aux couleurs de l'univers + titre) si l'image manque, est indisponible ou hors ligne. Table `POSTERS` dédiée. Couverture : **Marvel (84) + les 27 autres univers (287 titres, identifiants IMDb vérifiés par recherche)** ; seuls les films à venir (sans page IMDb) gardent la tuile de secours. Doublons (Dune, Scream, La Planète des singes) gérés par clé « titre|année ».
- [x] **Pastilles de plateformes de streaming (SVOD)** — chaque titre déjà sorti affiche une petite pastille de la plateforme d'abonnement où le voir (Disney+, Netflix…), hors location / VOD. Indicatif pour la France ; la plateforme est déduite de l'univers (Disney+ pour le contenu Disney/MCU/Fox/séries Netflix rapatriées, Netflix pour Sony et Spider-Man hors-MCU), avec possibilité d'exceptions par titre (table `WATCH`). Le bouton ▶ (JustWatch) reste la source exacte. Pas de pastille sur les titres pas encore sortis.
- [x] **Séries Netflix Marvel ajoutées** — la Saga des Defenders : *Daredevil*, *Jessica Jones*, *Luke Cage*, *Iron Fist*, *The Defenders* et *The Punisher*, avec notes, dates de 1re diffusion et leur propre groupe en mode « ordre de sortie ». Marvel passe à 84 titres.
- [x] **Deux modes d'affichage pour Marvel (histoire / date de sortie)** — un sélecteur « Affichage » propose l'**ordre de l'histoire** (chronologie interne, par sagas) ou l'**ordre de sortie** (tous les titres triés par date de sortie cinéma / diffusion, regroupés par année). L'avancement est **partagé** entre les deux modes (même identifiant par titre), le choix est mémorisé, et le sélecteur n'apparaît que pour les univers qui le déclarent (`releaseOrder`). Dates stockées dans une table `RELEASE` dédiée (comme les notes).
- [x] **Enrichissement de Marvel — films Fox & Sony** — ajout des films **X-Men / Wolverine / Deadpool** (Fox) regroupés en une section classée dans l'ordre de l'histoire, et d'une section **univers Sony** (Venom ×3, Morbius, Madame Web, Kraven). Marvel passe de 66 à 78 titres, avec notes et liens « où regarder ».
- [x] **Bouton « Reprendre » (prochain à voir)** — un bouton accentué « ▶ Reprendre » dans la barre d'actions (thémé selon l'univers) qui saute au **premier titre non coché** de l'univers courant : il retire le filtre si le titre est masqué, fait défiler jusqu'à lui, le met en surbrillance et y place le **focus clavier**. Annonce pour lecteurs d'écran (région `aria-live`) du prochain titre, ou message « tous les titres sont vus » quand l'univers est terminé. Accessibilité : focus visible sur les boutons de filtres et respect de `prefers-reduced-motion`.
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
- [x] **Refonte de l'interface du site** — une **vraie barre de navigation (navbar)** horizontale collée en haut : la marque « Univers Tracker », les univers en pastilles défilables (l'onglet actif se centre automatiquement, utile sur mobile). La barre de filtres est repensée en groupe segmenté avec un libellé « FILTRER », le contenu (logo, frise) est centré et plus aéré, et la mise en page reste lisible sur mobile. _(Le thème clair, testé un temps, a été retiré : il rendait moins bien — le site reste en thème sombre.)_
- [x] **Logo + favicon du site** — création d'un logo « Univers Tracker » : un mark « multivers » (deux orbites croisées, un triangle *play* au centre et une planète en orbite) évoquant à la fois les univers multiples et le visionnage. Il figure dans la navbar (recoloré selon l'univers actif), dans l'onglet du navigateur (`favicon.svg`) et dans un fichier autonome `univers-tracker-logo.svg` avec le nom, réutilisable sur le GitHub.
- [x] **Une police par univers dans la navbar** — chaque onglet d'univers s'affiche dans la police officielle de sa saga (Anton pour Marvel, Orbitron pour Star Wars, Cinzel pour Le Seigneur des Anneaux, Teko pour MonsterVerse, Bungee pour Jurassic Park, Playfair pour James Bond, Cormorant pour Wizarding World, Archivo Black pour DC, IM Fell English pour Conjuring), pour un repère visuel immédiat.
- [x] **Ajout d'un 10ᵉ univers : Fast & Furious** — la saga de la famille Toretto en ordre chronologique interne (courses de rue → braquages → l'arc de Han avec *Tokyo Drift* replacé après *Fast 6* → la saga mondiale), + le spin-off *Hobbs & Shaw* et le film final *Fast Forever* (mars 2028). Thème chrome & orange, police Racing Sans One.
- [x] **Ajout d'un 11ᵉ univers : Mission: Impossible** — les 8 films d'Ethan Hunt en ordre de sortie, jusqu'à *The Final Reckoning* (2025, la mission finale). Thème rouge « mèche qui brûle » & noir, police Saira Condensed.
- [x] **Ajout d'un 12ᵉ univers : Alien / Predator** — deux chronologies internes distinctes (la timeline Predator des Yautja, de *Prey* en 1719 à *Badlands* ; la timeline Alien du Xénomorphe, de *Prometheus* 2093 à *Resurrection* 2381) + les crossovers *Alien vs. Predator*. Thème vert acide & rouge thermique, police Michroma.
- [x] **Ajout d'un 13ᵉ univers : Scream** — les 6 films Ghostface + *Scream 7* (2026) en ordre de sortie, groupés en trilogie de Wes Craven puis le renouveau. Thème rouge sang & noir, police d'horreur Metal Mania.
- [x] **Ajout d'un 14ᵉ univers : Rocky / Creed** — les six *Rocky* puis les *Creed* en ordre de sortie, + *Creed IV* en développement. Thème rouge & or (champion), police Oswald. Logos SVG maison créés pour les cinq nouveaux univers.
- [x] **Ajout d'un 15ᵉ univers : Pirates des Caraïbes** — les cinq films autour de Jack Sparrow (de *La Malédiction du Black Pearl* à *La Vengeance de Salazar*) + reboot à venir. Thème or & turquoise, police Pirata One.
- [x] **Ajout d'un 16ᵉ univers : Terminator** — chronologie éclatée par timelines (les classiques de Cameron, les suites alternatives, *Dark Fate* comme suite directe de T2) + *Terminator Zero* en animation. Thème acier & rouge (l'œil du T-800), police Black Ops One.
- [x] **Ajout d'un 17ᵉ univers : La Planète des Singes** — deux continuités : la série originale (1968-1973) et la saga reboot de César (2011-2024), + le remake de Tim Burton. Thème vert & ambre, police Fjalla One.
- [x] **Ajout d'un 18ᵉ univers : Transformers** — la pentalogie de Michael Bay, le nouveau départ (*Bumblebee*, *Rise of the Beasts*) et l'animation (*Transformers One*). Thème acier & bleu énergon, police Chakra Petch.
- [x] **Ajout d'un 19ᵉ univers : Dune** — la saga de Denis Villeneuve (Parties 1-3, *Messiah* en déc. 2026), la série *Prophecy* et le film de David Lynch. Thème orange épice & sable, police Julius Sans One. Compte à rebours vers *Dune : Troisième Partie*.
- [x] **Ajout d'un 20ᵉ univers : Indiana Jones** — les cinq films en ordre chronologique interne (*Le Temple maudit* est un préquel de *L'Arche perdue*), jusqu'au *Cadran de la destinée*. Thème bronze & rouge aventure, police Rye.
- [x] **Ajout d'un 21ᵉ univers : Hunger Games** — les préquels (*La Ballade du serpent…*, *Sunrise on the Reaping*) puis la saga Katniss. Thème or & feu, police Cinzel Decorative. Compte à rebours vers *Sunrise on the Reaping* (nov. 2026).
- [x] **Ajout d'un 22ᵉ univers : Twilight** — les cinq films de la saga Bella & Edward (2008-2012). Thème bleu clair de lune & rouge, police Spectral.
- [x] **Ajout d'un 23ᵉ univers : Saw** — le run Jigsaw (2004-2010) puis le renouveau (*Jigsaw*, *Spiral*, *Saw X*). Thème rouge sang & vert glauque, police d'horreur Nosifer.
- [x] **Ajout d'un 24ᵉ univers : Matrix** — la trilogie, *Animatrix*, *Resurrections* + *Matrix 5* à venir. Thème vert code sur noir, police Share Tech Mono.
- [x] **Ajout d'un 25ᵉ univers : Star Trek** — les 13 films par ère (équipage original, Nouvelle Génération, timeline Kelvin) + nouveau film en développement. Thème bleu Starfleet & or, police Nova Square.
- [x] **Ajout d'un 26ᵉ univers : American Pie** — la saga principale (les 4 films au cinéma) et les 5 spin-offs « American Pie Presents » sortis en vidéo. Thème rouge & crème, police Lilita One.
- [x] **Ajout d'un 27ᵉ univers : Astérix et Obélix** — les 5 films live-action + les 10 films d'animation (d'*Astérix le Gaulois* au *Secret de la potion magique*) + la série Netflix *Le Combat des chefs*. Thème rouge & or, police Bangers (BD).
- [x] **Ajout d'un 28ᵉ univers : Taxi** — les 5 films de la saga marseillaise de Luc Besson (1998-2018). Thème jaune taxi & noir, police Bebas Neue.
- [x] **Afficher les notes des films** — une note (★, échelle /10) sur chaque titre, **intégrée en local** dans le tracker (table `RATINGS` dans `data.js`) : aucune connexion ni clé API, les notes s'affichent instantanément et hors ligne. Les films homonymes (les deux *Scream*, les deux *Dune*, les deux *Planète des singes*) sont distingués par leur date. Facilement modifiable.
- [x] **Liens « où regarder » par titre** — un bouton ▶ sur chaque titre ouvre **JustWatch** (France) pour ce film/série, qui liste toutes les plateformes où le voir (Disney+, Netflix, Prime Video…), toujours à jour. Le clic sur le lien n'affecte pas la case « vu ».
- [x] **Export / import de l'avancement** — dans le bloc « Sauvegarde », un bouton **Exporter** télécharge toute la progression (tous les univers) dans un fichier `.json`, et **Importer** la recharge depuis ce fichier. Idéal pour transférer son avancement sur un autre navigateur ou appareil. (Le repli des logos a aussi été sécurisé au passage.)
- [x] **Navbar à catégories + footer** — la navbar est passée en deux niveaux : une rangée de **catégories** (Super-héros, Science-fiction, Fantastique & Aventure, Action, Horreur, Comédie, ou Tous) qui filtre la liste des univers en dessous — bien plus lisible avec 28 univers. Ajout d'un **footer** avec la marque, le copyright (année automatique) et une mention indiquant que films, logos et marques appartiennent à leurs ayants droit.
- [x] **Barre de recherche globale** — un champ 🔍 dans la navbar cherche un titre dans **tous les univers** à la fois (insensible aux accents et à la casse), affiche les résultats avec leur univers et leur époque, et au clic bascule sur le bon univers puis fait défiler jusqu'au titre en le mettant brièvement en surbrillance. Navigation aussi au clavier (flèches + Entrée).
- [x] **Page d'accueil / vue d'ensemble** — un écran « Ma collection » affiché à l'ouverture : l'**avancement global** (titres vus / total, %, nombre d'univers), les **prochaines sorties** triées par date avec un compte à rebours J-XX, et une **grille de cartes** (une par univers) montrant sa progression. Clic sur une carte = ouvrir l'univers ; clic sur la marque « Univers Tracker » = revenir à l'accueil. Le dernier écran consulté est mémorisé.
- [x] **Vérification de l'affichage sur mobile** — testé de 320 à 1440 px, en paysage et avec un zoom à 200 % : plus aucun débordement ni chevauchement. Sur téléphone, la marque et la recherche partagent une ligne, le tableau de bord ne colle plus en haut (il masquait les deux tiers de l'écran) et chaque carte passe sur deux lignes (titre en haut, plateformes et actions en dessous). En paysage, rien ne colle. Les liens de plateformes font au moins 24 px de haut (WCAG 2.2).
