/* ============================================================
   Univers Tracker — Données
   URLs et SVG de repli des logos, puis le tableau UNIVERSES
   (chaque univers : nom, couleur, thème, sagas, films/séries,
   compte à rebours). Chargé AVANT app.js.
   Pour ajouter un univers : ajouter une entrée dans UNIVERSES.
   ============================================================ */

/* ============ LOGOS ============ */
/* Vrais logos officiels chargés depuis Wikimedia Commons (nécessite internet).
   Repli automatique vers un SVG intégré si le lien ne charge pas. */
const LOGO_URLS = {
  marvel:"https://commons.wikimedia.org/wiki/Special:FilePath/Marvel_Logo.svg",
  starwars:"https://commons.wikimedia.org/wiki/Special:FilePath/Star_Wars_Yellow_One_Line_Logo.svg",
  lotr:"https://fr.wikipedia.org/wiki/Special:FilePath/Le_Seigneur_des_Anneaux_logo.png",
  jurassic:"https://upload.wikimedia.org/wikipedia/fr/4/46/Jurassic_Park_Logo.png",
  jamesbond:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/James_Bond_Logo_%28cropped%29.svg/3840px-James_Bond_Logo_%28cropped%29.svg.png",
  harrypotter:"https://static.wikia.nocookie.net/harrypotter/images/b/be/Logo_Wizarding_World_-_2.png/revision/latest?cb=20200617070716&path-prefix=fr",
  dc:"https://upload.wikimedia.org/wikipedia/commons/3/36/DC_Studios_logo.svg",
  conjuring:"https://mir-s3-cdn-cf.behance.net/projects/404/5253f8234016693.Y3JvcCwxMDEzLDc5Myw0NTQsMA.png",
};
const FALLBACK_LOGOS = {
  marvel:`<svg viewBox="0 0 1000 400" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <rect width="1000" height="400" fill="#EC1D24"/>
    <text x="500" y="300" text-anchor="middle" fill="#ffffff" textLength="900" lengthAdjust="spacingAndGlyphs"
      font-family="'Arial Black',Arial,Helvetica,sans-serif" font-weight="900" font-size="300" dominant-baseline="middle">MARVEL</text>
  </svg>`,
  starwars:`<svg viewBox="0 0 1000 520" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="235" text-anchor="middle" textLength="940" lengthAdjust="spacingAndGlyphs" fill="none" stroke="#FFE81F" stroke-width="6" stroke-linejoin="round"
      font-family="'Arial Black',Arial,Helvetica,sans-serif" font-weight="900" font-size="250">STAR</text>
    <text x="500" y="470" text-anchor="middle" textLength="940" lengthAdjust="spacingAndGlyphs" fill="none" stroke="#FFE81F" stroke-width="6" stroke-linejoin="round"
      font-family="'Arial Black',Arial,Helvetica,sans-serif" font-weight="900" font-size="250">WARS</text>
  </svg>`,
  lotr:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="130" text-anchor="middle" fill="#d4af37" textLength="900" lengthAdjust="spacingAndGlyphs"
      font-family="'Cinzel','Times New Roman',serif" font-weight="700" font-size="130">THE LORD OF</text>
    <text x="500" y="270" text-anchor="middle" fill="#d4af37" textLength="720" lengthAdjust="spacingAndGlyphs"
      font-family="'Cinzel','Times New Roman',serif" font-weight="700" font-size="130">THE RINGS</text>
  </svg>`,
  monsterverse:`<svg viewBox="0 0 1000 200" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="mvgrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#34c9e6"/><stop offset="1" stop-color="#ff7a3c"/></linearGradient></defs>
    <text x="500" y="150" text-anchor="middle" fill="url(#mvgrad)" textLength="970" lengthAdjust="spacingAndGlyphs"
      font-family="'Teko','Arial Narrow',sans-serif" font-weight="700" font-size="175" letter-spacing="2">MONSTERVERSE</text>
  </svg>`,
  jurassic:`<svg viewBox="0 0 1000 340" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="jpgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6a838"/><stop offset="1" stop-color="#c62d20"/></linearGradient></defs>
    <text x="500" y="150" text-anchor="middle" fill="url(#jpgrad)" textLength="880" lengthAdjust="spacingAndGlyphs"
      font-family="'Bungee','Arial Black',sans-serif" font-weight="700" font-size="150">JURASSIC</text>
    <text x="500" y="300" text-anchor="middle" fill="url(#jpgrad)" textLength="440" lengthAdjust="spacingAndGlyphs"
      font-family="'Bungee','Arial Black',sans-serif" font-weight="700" font-size="140">PARK</text>
  </svg>`,
  jamesbond:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="jbgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f5"/><stop offset="1" stop-color="#a7adb8"/></linearGradient></defs>
    <text x="500" y="185" text-anchor="middle" fill="url(#jbgrad)" font-family="'Playfair Display',Georgia,serif" font-weight="900" font-size="215" letter-spacing="4">007</text>
    <text x="500" y="272" text-anchor="middle" fill="url(#jbgrad)" textLength="600" lengthAdjust="spacingAndGlyphs" font-family="'Playfair Display',Georgia,serif" font-weight="700" font-size="68" letter-spacing="6">JAMES BOND</text>
  </svg>`,
  harrypotter:`<svg viewBox="0 0 1000 320" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="hpgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2e2a0"/><stop offset="1" stop-color="#c49a25"/></linearGradient></defs>
    <text x="500" y="140" text-anchor="middle" fill="url(#hpgrad)" textLength="900" lengthAdjust="spacingAndGlyphs"
      font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="140" letter-spacing="4">WIZARDING</text>
    <text x="500" y="290" text-anchor="middle" fill="url(#hpgrad)" textLength="520" lengthAdjust="spacingAndGlyphs"
      font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="140" letter-spacing="10">WORLD</text>
  </svg>`,
  dc:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="dcgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#1f6fd0"/></linearGradient></defs>
    <text x="500" y="220" text-anchor="middle" fill="url(#dcgrad)" font-family="'Archivo Black',Arial,sans-serif" font-weight="900" font-size="235" letter-spacing="6">DC</text>
    <text x="500" y="282" text-anchor="middle" fill="url(#dcgrad)" textLength="560" lengthAdjust="spacingAndGlyphs" font-family="'Archivo Black',Arial,sans-serif" font-weight="900" font-size="54" letter-spacing="8">UNIVERSE</text>
  </svg>`,
  conjuring:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="cjgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d86a6a"/><stop offset="1" stop-color="#8a2020"/></linearGradient></defs>
    <text x="500" y="92" text-anchor="middle" fill="url(#cjgrad)" font-family="'IM Fell English',Georgia,serif" font-weight="700" font-size="74" letter-spacing="18">THE</text>
    <text x="500" y="255" text-anchor="middle" fill="url(#cjgrad)" textLength="900" lengthAdjust="spacingAndGlyphs" font-family="'IM Fell English',Georgia,serif" font-weight="700" font-size="160">CONJURING</text>
  </svg>`,
};
function logoMarkup(uid){
  if(!LOGO_URLS[uid]) return FALLBACK_LOGOS[uid]||"";
  return `<img class="logo-img" src="${LOGO_URLS[uid]}" alt="${uid}" `+
    `onerror="this.onerror=null;this.parentNode.innerHTML=FALLBACK_LOGOS['${uid}'];">`;
}

/* ============ UNIVERSES ============ */
const UNIVERSES = [
  {
    id:"marvel", name:"Marvel", color:"#e23636",
    subtitle:'Ordre chronologique (chronologie interne de l\'univers) · Objectif : <b>Avengers : Doomsday</b> (déc. 2026)',
    countdown:{label:"Sortie Doomsday", date:"2026-12-18"},
    footer:'« Frise chronologique » = ordre des événements dans l\'histoire, pas l\'ordre de sortie au cinéma.',
    data:[
      {saga:"SAGA DE L'INFINI — Origines", desc:"Le début de tout. Indispensable.", items:[
        {t:"Captain America: First Avenger", s:"Steve Rogers pendant la 2ᵈᵉ Guerre mondiale", era:"1943-45", key:true},
        {t:"Captain Marvel", s:"Carol Danvers, avant les Avengers", era:"1995", key:true},
        {t:"Iron Man", s:"La naissance du MCU", era:"2010", key:true},
        {t:"Iron Man 2", era:"2011"},
        {t:"L'Incroyable Hulk", s:"Le film le plus optionnel de la Phase 1", era:"2011"},
        {t:"Thor", era:"2011", key:true},
        {t:"Avengers", s:"La première réunion", era:"2012", key:true},
      ]},
      {saga:"SAGA DE L'INFINI — Phase 2 & 3", desc:"Montée en puissance vers Thanos.", items:[
        {t:"Iron Man 3", era:"2012"},
        {t:"Thor: Le Monde des ténèbres", s:"Optionnel, mais utile pour les Pierres", era:"2013"},
        {t:"Captain America: Le Soldat de l'hiver", s:"Un sommet du MCU", era:"2014", key:true},
        {t:"Les Gardiens de la Galaxie", era:"2014", key:true},
        {t:"Les Gardiens de la Galaxie Vol. 2", era:"2014"},
        {t:"Avengers: L'Ère d'Ultron", era:"2015", key:true},
        {t:"Ant-Man", era:"2015"},
        {t:"Captain America: Civil War", s:"La rupture des Avengers", era:"2016", key:true},
        {t:"Black Widow", s:"Se déroule juste après Civil War", era:"2016"},
        {t:"Black Panther", era:"2016", key:true},
        {t:"Spider-Man: Homecoming", era:"2016", key:true},
        {t:"Doctor Strange", era:"2016-17", key:true},
        {t:"Thor: Ragnarok", era:"2017", key:true},
        {t:"Avengers: Infinity War", s:"Thanos passe à l'action", era:"2018", key:true},
        {t:"Ant-Man et la Guêpe", era:"2018"},
        {t:"Avengers: Endgame", s:"Le grand final — et le « Blip »", era:"2018 / 2023", key:true},
        {t:"Spider-Man: Far From Home", s:"Épilogue de la Saga de l'Infini", era:"2024", key:true},
      ]},
      {saga:"SAGA DU MULTIVERS — La route vers Doomsday", desc:"Films et séries Disney+ mêlés dans l'ordre de l'histoire. Le plus important pour préparer les nouveaux films.", items:[
        {t:"WandaVision", s:"quelques semaines après Endgame", era:"2023", type:"serie", key:true},
        {t:"Falcon et le Soldat de l'Hiver", s:"le nouveau Captain America", era:"2024", type:"serie"},
        {t:"Loki — Saison 1", s:"ouvre le multivers et présente Kang", era:"∞ TVA", type:"serie", doom:true},
        {t:"What If…? — Saison 1", s:"série animée · réalités alternatives", era:"multivers", type:"serie"},
        {t:"Shang-Chi et la Légende des Dix Anneaux", era:"2024"},
        {t:"Les Éternels", era:"2024"},
        {t:"Hawkeye", s:"Noël · présente Kate Bishop & Kingpin", era:"2024", type:"serie"},
        {t:"Spider-Man: No Way Home", s:"Le multivers s'ouvre pour de bon", era:"2024", doom:true},
        {t:"Moon Knight", s:"Marc Spector", era:"2025", type:"serie"},
        {t:"Ms. Marvel", s:"présente Kamala Khan", era:"2025", type:"serie", key:true},
        {t:"Doctor Strange in the Multiverse of Madness", era:"2025", doom:true},
        {t:"Thor: Love and Thunder", era:"2025"},
        {t:"She-Hulk: Avocate", s:"brise le 4ᵉ mur", era:"2025", type:"serie"},
        {t:"Werewolf by Night", s:"spécial Halloween", era:"2025", type:"special"},
        {t:"Les Gardiens — Spécial Fêtes", s:"court spécial de Noël", era:"2025", type:"special"},
        {t:"Black Panther: Wakanda Forever", era:"2025"},
        {t:"Ant-Man et la Guêpe: Quantumania", s:"présente Kang le Conquérant", era:"2026", doom:true},
        {t:"Secret Invasion", s:"Nick Fury et les Skrulls", era:"2026", type:"serie"},
        {t:"Loki — Saison 2", s:"l'avenir du multivers se joue", era:"∞ TVA", type:"serie", doom:true},
        {t:"Les Gardiens de la Galaxie Vol. 3", era:"2026"},
        {t:"The Marvels", era:"2026"},
        {t:"Echo", s:"Maya Lopez", era:"2026", type:"serie"},
        {t:"Agatha All Along", s:"suite de WandaVision", era:"2026", type:"serie"},
        {t:"Daredevil: Born Again", s:"le retour de Matt Murdock", era:"2026", type:"serie"},
        {t:"Deadpool & Wolverine", s:"L'arrivée des mutants dans le MCU", era:"2026", doom:true},
        {t:"Ironheart", s:"Riri Williams", era:"2026", type:"serie"},
        {t:"Captain America: Brave New World", era:"2027"},
        {t:"Thunderbolts*", era:"2027", doom:true},
        {t:"Les Quatre Fantastiques: Premiers Pas", s:"Univers parallèle — clé pour Doomsday", era:"—", doom:true},
      ]},
      {saga:"BONUS — Les X-Men (films Fox, hors MCU)", desc:"Le casting historique revient dans Doomsday : Patrick Stewart, Ian McKellen, James Marsden… Utile mais pas obligatoire.", items:[
        {t:"X-Men", s:"Xavier, Magneto, Mystique, Cyclope", era:"2000"},
        {t:"X2: X-Men United", s:"introduit Diablo (Nightcrawler)", era:"2003"},
        {t:"X-Men: Le Commencement", s:"l'amitié Xavier / Magneto", era:"2011"},
        {t:"X-Men: Days of Future Past", s:"voyage temporel — thème proche du MCU", era:"2014"},
        {t:"Logan", s:"la fin d'une ère, essentiel thématiquement", era:"2017"},
      ]},
      {saga:"SPIDER-MAN — La trilogie de Sam Raimi (hors MCU)", desc:"Le Spider-Man de Tobey Maguire.", items:[
        {t:"Spider-Man", s:"Le film fondateur (2002)", era:"2002", type:"film"},
        {t:"Spider-Man 2", era:"2004", type:"film"},
        {t:"Spider-Man 3", era:"2007", type:"film"},
      ]},
      {saga:"THE AMAZING SPIDER-MAN (hors MCU)", desc:"Le Spider-Man d'Andrew Garfield.", items:[
        {t:"The Amazing Spider-Man", era:"2012", type:"film"},
        {t:"The Amazing Spider-Man : Le Destin d'un héros", era:"2014", type:"film"},
      ]},
      {saga:"SPIDER-VERSE (animation)", desc:"Le multivers animé de Miles Morales.", items:[
        {t:"Spider-Man : New Generation", s:"Into the Spider-Verse", era:"2018", type:"anime"},
        {t:"Spider-Man : Across the Spider-Verse", era:"2023", type:"anime"},
        {t:"Spider-Man : Beyond the Spider-Verse", s:"À venir au cinéma", era:"à venir", type:"anime"},
      ]},
    ],
  },
  {
    id:"starwars", name:"Star Wars", color:"#FFE81F",
    subtitle:'Ordre chronologique (chronologie interne) · Prochain film : <b>Starfighter</b> (mai 2027)',
    countdown:{label:"Sortie Starfighter", date:"2027-05-28"},
    footer:'Dates en <b>av.</b> / <b>ap.</b> = avant / après la bataille de Yavin (Épisode IV), le point zéro de la chronologie Star Wars.',
    data:[
      {saga:"L'ÈRE DE LA HAUTE RÉPUBLIQUE", desc:"Des siècles avant Luke Skywalker, à l'apogée des Jedi.", items:[
        {t:"Young Jedi Adventures", s:"série animée jeunesse", era:"~232 av.", type:"anime"},
        {t:"The Acolyte", s:"les origines des Sith modernes", era:"132 av.", type:"serie"},
        {t:"Tales of the Jedi", s:"anthologie animée (Dooku, Ahsoka)", era:"anthologie", type:"anime"},
      ]},
      {saga:"LA CHUTE DES JEDI — La Prélogie", desc:"La République vacille, Anakin devient Vador.", items:[
        {t:"Épisode I — La Menace fantôme", era:"32 av.", saga:true, key:true},
        {t:"Épisode II — L'Attaque des clones", era:"22 av.", saga:true, key:true},
        {t:"The Clone Wars (film + série)", s:"série animée essentielle", era:"22-19 av.", type:"anime", key:true},
        {t:"Épisode III — La Revanche des Sith", s:"L'avènement de l'Empire", era:"19 av.", saga:true, key:true},
        {t:"Tales of the Empire", s:"anthologie animée", era:"~19-3 av.", type:"anime"},
        {t:"The Bad Batch", s:"l'escouade clone 99", era:"19 av.", type:"anime"},
      ]},
      {saga:"L'ÈRE DE L'EMPIRE & LA RÉBELLION", desc:"L'ombre de l'Empire et la naissance de la Rébellion.", items:[
        {t:"Solo: A Star Wars Story", s:"la jeunesse de Han Solo", era:"~10 av.", type:"film"},
        {t:"Obi-Wan Kenobi", s:"retrouvailles Obi-Wan / Vador", era:"9 av.", type:"serie", key:true},
        {t:"Star Wars Rebels", s:"l'équipage du Ghost", era:"5-1 av.", type:"anime", key:true},
        {t:"Andor", s:"l'étincelle de la Rébellion (chef-d'œuvre)", era:"5-1 av.", type:"serie", key:true},
        {t:"Rogue One", s:"juste avant l'Épisode IV", era:"0", type:"film", key:true},
        {t:"Épisode IV — Un nouvel espoir", s:"le film d'origine (1977)", era:"0", saga:true, key:true},
        {t:"Épisode V — L'Empire contre-attaque", s:"« Je suis ton père »", era:"3 ap.", saga:true, key:true},
        {t:"Épisode VI — Le Retour du Jedi", era:"4 ap.", saga:true, key:true},
      ]},
      {saga:"LA NOUVELLE RÉPUBLIQUE — L'ère du Mandalorien", desc:"Après la chute de l'Empire, entre les deux trilogies.", items:[
        {t:"The Mandalorian (Saisons 1-3)", s:"Din Djarin et Grogu", era:"9 ap.", type:"serie", key:true},
        {t:"The Book of Boba Fett", s:"le trône de Tatooine", era:"9 ap.", type:"serie"},
        {t:"Ahsoka", s:"la menace de Thrawn", era:"9 ap.", type:"serie"},
        {t:"Skeleton Crew", s:"quatre enfants perdus dans la galaxie", era:"~9 ap.", type:"serie"},
        {t:"The Mandalorian & Grogu", s:"film · sorti en mai 2026", era:"~9 ap.", type:"film", key:true},
      ]},
      {saga:"L'ASCENSION DU PREMIER ORDRE — La Postlogie", desc:"La nouvelle génération : Rey, Finn, Poe, Kylo Ren.", items:[
        {t:"Star Wars Resistance", s:"série animée", era:"34-35 ap.", type:"anime"},
        {t:"Épisode VII — Le Réveil de la Force", era:"34 ap.", saga:true, key:true},
        {t:"Épisode VIII — Les Derniers Jedi", era:"34 ap.", saga:true, key:true},
        {t:"Épisode IX — L'Ascension de Skywalker", s:"fin de la saga Skywalker", era:"35 ap.", saga:true, key:true},
      ]},
      {saga:"L'AVENIR — Au cinéma", desc:"La nouvelle ère post-Skywalker.", items:[
        {t:"Star Wars: Starfighter", s:"nouveau film (Ryan Gosling) · ~5 ans après l'Épisode IX", era:"~40 ap.", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"lotr", name:"Le Seigneur des Anneaux", color:"#d4af37",
    subtitle:'Ordre chronologique (Terre du Milieu) · Prochain film : <b>Le Chasseur de Gollum</b> (déc. 2027)',
    countdown:{label:"Sortie Le Chasseur de Gollum", date:"2027-12-17"},
    footer:'Dates : <b>2ᵉ Âge</b> puis <b>T.A.</b> (Troisième Âge), les grandes ères de la Terre du Milieu. Le point culminant est la Guerre de l\'Anneau (T.A. 3018-3019).',
    data:[
      {saga:"LE DEUXIÈME ÂGE — La forge des Anneaux", desc:"Des millénaires avant Frodon, à l'âge des Elfes et de la montée de Sauron.", items:[
        {t:"Les Anneaux de Pouvoir", s:"Série · la forge des Anneaux et l'ascension de Sauron", era:"2ᵉ Âge", type:"serie", key:true},
      ]},
      {saga:"LE TROISIÈME ÂGE — Avant la quête", desc:"La Terre du Milieu bascule peu à peu vers l'ombre.", items:[
        {t:"La Guerre des Rohirrim", s:"Film d'animation · ~183 ans avant Le Hobbit", era:"T.A. 2758", type:"anime"},
        {t:"Le Hobbit : Un voyage inattendu", s:"Bilbon et la quête d'Erebor", era:"T.A. 2941", type:"film", key:true},
        {t:"Le Hobbit : La Désolation de Smaug", era:"T.A. 2941", type:"film"},
        {t:"Le Hobbit : La Bataille des Cinq Armées", era:"T.A. 2942", type:"film"},
        {t:"Le Chasseur de Gollum", s:"Au cinéma en décembre 2027 · entre Le Hobbit et Le Seigneur des Anneaux", era:"~T.A. 3009", type:"film"},
      ]},
      {saga:"LE TROISIÈME ÂGE — La Guerre de l'Anneau", desc:"La quête pour détruire l'Anneau Unique.", items:[
        {t:"Le Seigneur des Anneaux : La Communauté de l'Anneau", era:"T.A. 3018", type:"film", saga:true, key:true},
        {t:"Le Seigneur des Anneaux : Les Deux Tours", era:"T.A. 3019", type:"film", saga:true, key:true},
        {t:"Le Seigneur des Anneaux : Le Retour du Roi", s:"L'aboutissement de la saga", era:"T.A. 3019", type:"film", saga:true, key:true},
      ]},
    ],
  },
  {
    id:"monsterverse", name:"MonsterVerse", color:"#34c9e6",
    subtitle:'Ordre chronologique · Prochain film : <b>Godzilla x Kong: Supernova</b> (mars 2027)',
    countdown:{label:"Sortie Supernova", date:"2027-03-26"},
    footer:'Chronologie complexe : la série <b>Monarch: Legacy of Monsters</b> s\'étend sur plusieurs décennies (années 1950 à 2015) et se regarde entre <i>Godzilla</i> (2014) et <i>King of the Monsters</i>.',
    data:[
      {saga:"LES ORIGINES DE MONARCH", desc:"L'organisation secrète Monarch traque les Titans, longtemps avant leur retour.", items:[
        {t:"Kong: Skull Island", s:"Expédition sur l'île du Crâne", era:"1973", type:"film", key:true},
        {t:"Skull Island", s:"Série animée · des naufragés sur l'île", era:"années 90", type:"anime"},
      ]},
      {saga:"L'ÉVEIL DES TITANS", desc:"Godzilla resurgit et le monde découvre les Titans.", items:[
        {t:"Godzilla", s:"Le réveil du roi des monstres (prologue en 1954)", era:"2014", type:"film", key:true},
        {t:"Monarch: Legacy of Monsters", s:"Série · l'histoire de Monarch, des années 1950 à 2015", era:"1952 · 2015", type:"serie", key:true},
        {t:"Godzilla: King of the Monsters", s:"Le réveil de Ghidorah, Mothra et Rodan", era:"2019", type:"film", key:true},
      ]},
      {saga:"L'ÈRE GODZILLA × KONG", desc:"Les deux titans alpha s'affrontent, puis s'allient.", items:[
        {t:"Godzilla vs. Kong", s:"Le grand duel", era:"2024", type:"film", key:true},
        {t:"Godzilla x Kong: The New Empire", s:"Une menace venue de la Terre creuse", era:"2024", type:"film"},
      ]},
      {saga:"À VENIR — Au cinéma", desc:"La suite de la saga sur grand écran.", items:[
        {t:"Godzilla x Kong: Supernova", s:"Au cinéma en mars 2027", era:"2027", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"jurassic", name:"Jurassic Park", color:"#e0a53a",
    subtitle:'Ordre chronologique · Dernier film : <b>Jurassic World : Renaissance</b> (2025)',
    countdown:{label:"Statut de la saga", date:null, note:"Renaissance (2025) — à jour 🦕"},
    footer:'Les deux séries animées (<i>La Colo du Crétacé</i>, <i>La Théorie du chaos</i>) se déroulent en parallèle puis après la trilogie Jurassic World.',
    data:[
      {saga:"L'ÈRE JURASSIC PARK", desc:"Le rêve d'InGen tourne au cauchemar sur les îles d'Isla Nublar et Isla Sorna.", items:[
        {t:"Jurassic Park", s:"Le parc de tous les dangers (1993)", era:"1993", type:"film", key:true},
        {t:"Le Monde perdu : Jurassic Park", s:"Retour sur Isla Sorna", era:"1997", type:"film"},
        {t:"Jurassic Park III", era:"2001", type:"film"},
      ]},
      {saga:"L'ÈRE JURASSIC WORLD", desc:"Le parc rouvre… puis les dinosaures gagnent le monde.", items:[
        {t:"Jurassic World", s:"22 ans après le premier parc", era:"2015", type:"film", key:true},
        {t:"Jurassic World : La Colo du Crétacé", s:"Série animée · en parallèle de Jurassic World", era:"2015-16", type:"anime"},
        {t:"Jurassic World : Fallen Kingdom", s:"L'éruption d'Isla Nublar", era:"2018", type:"film"},
        {t:"Jurassic World : Le Monde d'après", s:"Dinosaures et humains cohabitent", era:"2022", type:"film", key:true},
        {t:"Jurassic World : La Théorie du chaos", s:"Série animée · les ados devenus adultes, après Le Monde d'après", era:"après 2022", type:"anime"},
      ]},
      {saga:"LE MONDE D'APRÈS", desc:"Une nouvelle ère de la saga.", items:[
        {t:"Jurassic World : Renaissance", s:"Le dernier film en date (2025)", era:"2025", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"jamesbond", name:"James Bond", color:"#c9a94a",
    subtitle:'Ordre chronologique (par ère / acteur) · Dernier film : <b>Mourir peut attendre</b> (2021)',
    countdown:{label:"Statut de la saga", date:null, note:"Bond 26 en développement 🕴️"},
    footer:'Les James Bond sont surtout des aventures indépendantes : l\'ordre chronologique suit l\'ordre de sortie, regroupé par acteur ayant incarné 007. Seule l\'ère Daniel Craig (2006-2021) forme un récit continu.',
    data:[
      {saga:"L'ÈRE SEAN CONNERY", desc:"Les débuts de 007 au cinéma, avec le plus iconique des Bond.", items:[
        {t:"James Bond 007 contre Dr No", s:"Le tout premier film", era:"1962", type:"film", key:true},
        {t:"Bons baisers de Russie", era:"1963", type:"film"},
        {t:"Goldfinger", s:"Le Bond de référence", era:"1964", type:"film", key:true},
        {t:"Opération Tonnerre", era:"1965", type:"film"},
        {t:"On ne vit que deux fois", era:"1967", type:"film"},
      ]},
      {saga:"L'INTERMÈDE GEORGE LAZENBY", desc:"Un seul film, mais l'un des plus appréciés de la saga.", items:[
        {t:"Au service secret de Sa Majesté", s:"Bond tombe amoureux", era:"1969", type:"film", key:true},
      ]},
      {saga:"LE RETOUR DE SEAN CONNERY", desc:"Connery reprend le rôle une dernière fois dans la série officielle.", items:[
        {t:"Les diamants sont éternels", era:"1971", type:"film"},
      ]},
      {saga:"L'ÈRE ROGER MOORE", desc:"Le Bond le plus léger et le plus fantaisiste.", items:[
        {t:"Vivre et laisser mourir", era:"1973", type:"film"},
        {t:"L'Homme au pistolet d'or", era:"1974", type:"film"},
        {t:"L'Espion qui m'aimait", era:"1977", type:"film", key:true},
        {t:"Moonraker", s:"Bond dans l'espace", era:"1979", type:"film"},
        {t:"Rien que pour vos yeux", era:"1981", type:"film"},
        {t:"Octopussy", era:"1983", type:"film"},
        {t:"Dangereusement vôtre", era:"1985", type:"film"},
      ]},
      {saga:"L'ÈRE TIMOTHY DALTON", desc:"Un Bond plus sombre et réaliste.", items:[
        {t:"Tuer n'est pas jouer", era:"1987", type:"film"},
        {t:"Permis de tuer", era:"1989", type:"film"},
      ]},
      {saga:"L'ÈRE PIERCE BROSNAN", desc:"Le retour de 007 après six ans d'absence.", items:[
        {t:"GoldenEye", s:"Le grand retour de Bond", era:"1995", type:"film", key:true},
        {t:"Demain ne meurt jamais", era:"1997", type:"film"},
        {t:"Le monde ne suffit pas", era:"1999", type:"film"},
        {t:"Meurs un autre jour", era:"2002", type:"film"},
      ]},
      {saga:"L'ÈRE DANIEL CRAIG", desc:"Un reboot en un récit continu, de la première mission de Bond à sa conclusion.", items:[
        {t:"Casino Royale", s:"Bond gagne son matricule 00", era:"2006", type:"film", key:true},
        {t:"Quantum of Solace", era:"2008", type:"film"},
        {t:"Skyfall", s:"Un sommet de la saga", era:"2012", type:"film", key:true},
        {t:"Spectre", era:"2015", type:"film"},
        {t:"Mourir peut attendre", s:"La fin de l'ère Craig", era:"2021", type:"film", key:true},
      ]},
      {saga:"À VENIR — Au cinéma", desc:"Le prochain chapitre de 007.", items:[
        {t:"James Bond 26", s:"En développement · Denis Villeneuve à la réalisation", era:"à venir", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"harrypotter", name:"Wizarding World", color:"#d9b64a",
    subtitle:'Ordre chronologique (monde des sorciers) · Prochainement : <b>la série HBO Harry Potter</b> (2027)',
    countdown:{label:"Prochainement", date:null, note:"Série HBO — 2027 ⚡"},
    footer:'La saga se regarde des <i>Animaux Fantastiques</i> (années 1920-30) aux <i>Harry Potter</i> (années 1990). La série HBO à venir reboote entièrement l\'histoire des sept livres.',
    data:[
      {saga:"L'ÈRE DES ANIMAUX FANTASTIQUES", desc:"Les aventures de Norbert Dragonneau et la montée de Grindelwald, des décennies avant Harry.", items:[
        {t:"Les Animaux fantastiques", s:"Norbert Dragonneau à New York", era:"1926", type:"film", key:true},
        {t:"Les Animaux fantastiques : Les Crimes de Grindelwald", era:"1927", type:"film"},
        {t:"Les Animaux fantastiques : Les Secrets de Dumbledore", era:"1932", type:"film"},
      ]},
      {saga:"HARRY POTTER À POUDLARD", desc:"Les sept années de Harry à l'école de sorcellerie, face à Voldemort.", items:[
        {t:"Harry Potter à l'école des sorciers", s:"La découverte de Poudlard", era:"1991", type:"film", key:true},
        {t:"Harry Potter et la Chambre des secrets", era:"1992", type:"film"},
        {t:"Harry Potter et le Prisonnier d'Azkaban", era:"1993", type:"film", key:true},
        {t:"Harry Potter et la Coupe de feu", era:"1994", type:"film"},
        {t:"Harry Potter et l'Ordre du Phénix", era:"1995", type:"film"},
        {t:"Harry Potter et le Prince de sang-mêlé", era:"1996", type:"film"},
        {t:"Harry Potter et les Reliques de la Mort — 1ʳᵉ partie", era:"1997", type:"film", key:true},
        {t:"Harry Potter et les Reliques de la Mort — 2ᵉ partie", s:"La bataille finale de Poudlard", era:"1998", type:"film", key:true},
      ]},
      {saga:"À VENIR — La série", desc:"Le monde des sorciers renaît sur petit écran.", items:[
        {t:"Harry Potter (série HBO)", s:"Reboot des 7 livres · une saison par tome, dès 2027", era:"2027", type:"serie", key:true},
      ]},
    ],
  },
  {
    id:"dc", name:"DC", color:"#2b82e6",
    subtitle:'Par continuité (DC n\'est pas une seule chronologie) · Prochain film : <b>Clayface</b> (sept. 2026)',
    countdown:{label:"Sortie Clayface", date:"2026-09-11"},
    footer:'DC regroupe plusieurs continuités séparées : le nouveau <b>DCU</b> de James Gunn (depuis 2024, en ordre de sortie), l\'ancien univers partagé <b>DCEU</b> (2013-2023), et des films <b>indépendants</b> comme <i>Joker</i> et <i>The Batman</i>.',
    data:[
      {saga:"LE DCU — CHAPITRE 1 : GODS AND MONSTERS", desc:"Le nouvel univers DC de James Gunn (depuis 2024), à regarder en ordre de sortie.", items:[
        {t:"Creature Commandos", s:"Série animée · la première pièce du DCU", era:"2024", type:"anime"},
        {t:"Superman", s:"Le film fondateur du nouveau DCU", era:"2025", type:"film", key:true},
        {t:"Peacemaker (Saison 2)", s:"Série · désormais canon DCU", era:"2025", type:"serie"},
        {t:"Supergirl", era:"2026", type:"film"},
        {t:"Clayface", s:"Au cinéma en septembre 2026", era:"2026", type:"film", key:true},
        {t:"Lanterns", s:"Série · les Green Lanterns", era:"2026", type:"serie"},
        {t:"Superman: Man of Tomorrow", s:"Suite de Superman, à venir", era:"2027", type:"film"},
      ]},
      {saga:"L'ANCIEN UNIVERS DC (DCEU, 2013-2023)", desc:"L'univers partagé précédent, de Man of Steel à Aquaman 2.", items:[
        {t:"Man of Steel", era:"2013", type:"film", key:true},
        {t:"Batman v Superman : L'Aube de la Justice", era:"2016", type:"film"},
        {t:"Suicide Squad", era:"2016", type:"film"},
        {t:"Wonder Woman", era:"2017", type:"film", key:true},
        {t:"Justice League", era:"2017", type:"film"},
        {t:"Aquaman", era:"2018", type:"film"},
        {t:"Shazam!", era:"2019", type:"film"},
        {t:"Birds of Prey", era:"2020", type:"film"},
        {t:"Wonder Woman 1984", era:"2020", type:"film"},
        {t:"The Suicide Squad", era:"2021", type:"film"},
        {t:"Black Adam", era:"2022", type:"film"},
        {t:"Shazam! La Rage des Dieux", era:"2023", type:"film"},
        {t:"The Flash", era:"2023", type:"film"},
        {t:"Blue Beetle", era:"2023", type:"film"},
        {t:"Aquaman et le Royaume perdu", era:"2023", type:"film"},
      ]},
      {saga:"ELSEWORLDS & FILMS INDÉPENDANTS", desc:"Des continuités séparées, hors univers partagé.", items:[
        {t:"Joker", s:"L'origine du clown, par Todd Phillips", era:"2019", type:"film", key:true},
        {t:"The Batman", s:"Le Batman de Matt Reeves", era:"2022", type:"film", key:true},
        {t:"Joker: Folie à Deux", era:"2024", type:"film"},
        {t:"The Batman – Part II", s:"Au cinéma en 2027", era:"2027", type:"film"},
      ]},
    ],
  },
  {
    id:"conjuring", name:"Conjuring", color:"#9e2f2f",
    subtitle:'Ordre chronologique (Univers Conjuring) · Dernier film : <b>Conjuring : Les Derniers Rites</b> (2025)',
    countdown:{label:"Statut de la saga", date:null, note:"Les Derniers Rites (2025) — fin de la saga des Warren 🕯️"},
    footer:'Les films de l\'univers Conjuring sortent dans le désordre : ils se regardent dans l\'ordre des années où ils se déroulent. Une série HBO Max est en développement (date et place dans la chronologie encore inconnues).',
    data:[
      {saga:"LES ORIGINES DU MAL (1952-1967)", desc:"Les entités démoniaques (la Nonne, Annabelle) bien avant les grandes affaires des Warren.", items:[
        {t:"La Nonne", s:"L'origine du démon Valak", era:"1952", type:"film"},
        {t:"Annabelle : La Création du mal", s:"La naissance de la poupée maudite", era:"1943-55", type:"film"},
        {t:"La Nonne 2", era:"1956", type:"film"},
        {t:"Annabelle", era:"1967", type:"film"},
      ]},
      {saga:"LES DOSSIERS WARREN (1971-1986)", desc:"Les enquêtes paranormales d'Ed et Lorraine Warren.", items:[
        {t:"Conjuring : Les Dossiers Warren", s:"La première affaire au cinéma", era:"1971", type:"film", key:true},
        {t:"Annabelle : La Maison du mal", era:"1972", type:"film"},
        {t:"La Malédiction de la Dame blanche", s:"Rattachement à l'univers plus lâche", era:"1973", type:"film"},
        {t:"Conjuring 2 : Le Cas Enfield", era:"1977", type:"film", key:true},
        {t:"Conjuring : Sous l'emprise du Diable", era:"1981", type:"film"},
        {t:"Conjuring : Les Derniers Rites", s:"Le dernier film de la saga des Warren (2025)", era:"1986", type:"film", key:true},
      ]},
    ],
  },
];
