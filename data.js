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
  fastfurious:"https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/c72e2f68-1a1c-48a2-aa5f-edf7eaaf3548/d70dh0q-99c3ea15-aba3-41c9-97c0-fe939f5e9f10.png/v1/fill/w_800,h_310/fast_and_furious_logo_png_by_alicegirl77_d70dh0q-fullview.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MzEwIiwicGF0aCI6Ii9mL2M3MmUyZjY4LTFhMWMtNDhhMi1hYTVmLWVkZjdlYWFmMzU0OC9kNzBkaDBxLTk5YzNlYTE1LWFiYTMtNDFjOS05N2MwLWZlOTM5ZjVlOWYxMC5wbmciLCJ3aWR0aCI6Ijw9ODAwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLm9wZXJhdGlvbnMiXX0.eTOYsp8QtRUD0XR4HhGZMBvKU4nq5vjC3s9tXG5fk54",
  mission:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Mission_Impossible_-_film_logo.svg/3840px-Mission_Impossible_-_film_logo.svg.png",
  terminator:"https://upload.wikimedia.org/wikipedia/fr/c/cf/Terminator_Logo.png",
  apes:"https://upload.wikimedia.org/wikipedia/fr/f/f4/La_Plan%C3%A8te_des_singes_%28film%2C_2001%29_Logo.png",
  transformers:"https://www.transparentpng.com/download/transformers-logo/GImFNF-transformers-text-logo-clipart-png-file.png",
  dune:"https://upload.wikimedia.org/wikipedia/commons/4/44/Dune_2021_transparent_logo.png",
  indiana:"https://upload.wikimedia.org/wikipedia/fr/b/b8/Indiana_Jones_logo.png",
  hungergames:"https://freepngimg.com/save/17857-the-hunger-games-png/650x318",
  twilight:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI6heWetLImhPlmtcJ37YpF5SswFfqWRZ0PwvoGuAGvwbTNW1J5fCE9kix&s=10",
  saw:"https://upload.wikimedia.org/wikipedia/commons/d/d7/Saw_movie_logo.png",
  matrix:"https://multiversus.wiki.gg/images/The_Matrix_Logo.png?31e5cf",
  startrek:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Star_Trek_movie_logo.svg/1280px-Star_Trek_movie_logo.svg.png",
  americanpie:"https://image.tmdb.org/t/p/original/A305pCg18aRnLhaR0RyRoDZf9fr.png",
  asterix:"https://upload.wikimedia.org/wikipedia/commons/9/92/Asterix_%26_Obelix.png",
  taxi:"https://upload.wikimedia.org/wikipedia/commons/2/21/Taxi-1998.png",
  pirates:"pirates-logo.png",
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
  fastfurious:`<svg viewBox="0 0 1000 270" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="ffgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f5fa"/><stop offset="0.5" stop-color="#aeb4c0"/><stop offset="1" stop-color="#767c88"/></linearGradient></defs>
    <text x="500" y="120" text-anchor="middle" fill="url(#ffgrad)" textLength="720" lengthAdjust="spacingAndGlyphs" font-family="'Racing Sans One','Arial Black',sans-serif" font-size="130" font-style="italic">FAST &amp;</text>
    <text x="500" y="245" text-anchor="middle" fill="url(#ffgrad)" textLength="920" lengthAdjust="spacingAndGlyphs" font-family="'Racing Sans One','Arial Black',sans-serif" font-size="130" font-style="italic">FURIOUS</text>
  </svg>`,
  mission:`<svg viewBox="0 0 1000 270" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="120" text-anchor="middle" fill="#e4322b" textLength="640" lengthAdjust="spacingAndGlyphs" font-family="'Saira Condensed','Arial Narrow',sans-serif" font-weight="700" font-size="130" letter-spacing="2">MISSION:</text>
    <text x="500" y="245" text-anchor="middle" fill="#eef1f6" textLength="900" lengthAdjust="spacingAndGlyphs" font-family="'Saira Condensed','Arial Narrow',sans-serif" font-weight="700" font-size="130" letter-spacing="2">IMPOSSIBLE</text>
  </svg>`,
  alien:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="150" text-anchor="middle" fill="#5bbf3a" textLength="780" lengthAdjust="spacingAndGlyphs" font-family="'Michroma','Arial Narrow',sans-serif" font-size="140" letter-spacing="8">ALIEN</text>
    <text x="500" y="255" text-anchor="middle" fill="#c0392b" textLength="720" lengthAdjust="spacingAndGlyphs" font-family="'Michroma','Arial Narrow',sans-serif" font-size="66" letter-spacing="6">/ PREDATOR</text>
  </svg>`,
  scream:`<svg viewBox="0 0 1000 240" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="180" text-anchor="middle" fill="#f2f4f8" textLength="900" lengthAdjust="spacingAndGlyphs" font-family="'Metal Mania',cursive" font-size="200">SCREAM</text>
    <path d="M652 150 q-15 42 0 64 q15 -22 0 -64 Z" fill="#cc2027"/>
  </svg>`,
  rocky:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="160" text-anchor="middle" fill="#f2f4f8" textLength="720" lengthAdjust="spacingAndGlyphs" font-family="'Oswald','Arial Narrow',sans-serif" font-weight="700" font-size="180" font-style="italic">ROCKY</text>
    <text x="500" y="255" text-anchor="middle" fill="#9aa0ab" textLength="620" lengthAdjust="spacingAndGlyphs" font-family="'Oswald','Arial Narrow',sans-serif" font-weight="700" font-size="92" letter-spacing="6">&amp; CREED</text>
  </svg>`,
  pirates:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="pcgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6cf8a"/><stop offset="1" stop-color="#a67c2e"/></linearGradient></defs>
    <text x="500" y="150" text-anchor="middle" fill="url(#pcgrad)" textLength="760" lengthAdjust="spacingAndGlyphs" font-family="'Pirata One','Georgia',cursive" font-size="150">PIRATES</text>
    <text x="500" y="255" text-anchor="middle" fill="url(#pcgrad)" textLength="900" lengthAdjust="spacingAndGlyphs" font-family="'Pirata One','Georgia',cursive" font-size="82">OF THE CARIBBEAN</text>
  </svg>`,
  terminator:`<svg viewBox="0 0 1000 240" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="tmgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6e9ee"/><stop offset="0.5" stop-color="#aab0bb"/><stop offset="1" stop-color="#6f7682"/></linearGradient></defs>
    <text x="500" y="150" text-anchor="middle" fill="url(#tmgrad)" textLength="940" lengthAdjust="spacingAndGlyphs" font-family="'Black Ops One','Arial Black',sans-serif" font-size="128">TERMINATOR</text>
    <rect x="60" y="180" width="880" height="9" fill="#c1272d"/>
  </svg>`,
  apes:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="apgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3a24e"/><stop offset="1" stop-color="#5b8c46"/></linearGradient></defs>
    <text x="500" y="150" text-anchor="middle" fill="url(#apgrad)" textLength="760" lengthAdjust="spacingAndGlyphs" font-family="'Fjalla One','Arial Narrow',sans-serif" font-size="140">PLANET OF</text>
    <text x="500" y="275" text-anchor="middle" fill="url(#apgrad)" textLength="620" lengthAdjust="spacingAndGlyphs" font-family="'Fjalla One','Arial Narrow',sans-serif" font-size="140">THE APES</text>
  </svg>`,
  transformers:`<svg viewBox="0 0 1000 210" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="tfgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe4ec"/><stop offset="1" stop-color="#828b9b"/></linearGradient></defs>
    <text x="500" y="145" text-anchor="middle" fill="url(#tfgrad)" textLength="950" lengthAdjust="spacingAndGlyphs" font-family="'Chakra Petch','Arial Narrow',sans-serif" font-weight="700" font-size="120" letter-spacing="3">TRANSFORMERS</text>
  </svg>`,
  dune:`<svg viewBox="0 0 1000 220" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="dngrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a24e"/><stop offset="1" stop-color="#b5661f"/></linearGradient></defs>
    <text x="500" y="160" text-anchor="middle" fill="url(#dngrad)" textLength="680" lengthAdjust="spacingAndGlyphs" font-family="'Julius Sans One','Georgia',sans-serif" font-size="170" letter-spacing="26">DUNE</text>
  </svg>`,
  indiana:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="ijgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0bd6e"/><stop offset="1" stop-color="#9c6b25"/></linearGradient></defs>
    <text x="500" y="150" text-anchor="middle" fill="url(#ijgrad)" textLength="820" lengthAdjust="spacingAndGlyphs" font-family="'Bevan','Georgia',serif" font-size="128">INDIANA</text>
    <text x="500" y="272" text-anchor="middle" fill="url(#ijgrad)" textLength="500" lengthAdjust="spacingAndGlyphs" font-family="'Bevan','Georgia',serif" font-size="128">JONES</text>
  </svg>`,
  hungergames:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="hggrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d472"/><stop offset="1" stop-color="#c9962a"/></linearGradient></defs>
    <text x="500" y="140" text-anchor="middle" fill="url(#hggrad)" textLength="840" lengthAdjust="spacingAndGlyphs" font-family="'Barlow Condensed','Arial Narrow',sans-serif" font-weight="700" font-size="120" letter-spacing="4">THE HUNGER</text>
    <text x="500" y="272" text-anchor="middle" fill="url(#hggrad)" textLength="540" lengthAdjust="spacingAndGlyphs" font-family="'Barlow Condensed','Arial Narrow',sans-serif" font-weight="700" font-size="120" letter-spacing="6">GAMES</text>
  </svg>`,
  twilight:`<svg viewBox="0 0 1000 240" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="twgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdd9e8"/><stop offset="1" stop-color="#8496ad"/></linearGradient></defs>
    <text x="500" y="90" text-anchor="middle" fill="#9aa6b5" font-family="'Spectral','Georgia',serif" font-size="42" letter-spacing="8">THE TWILIGHT SAGA</text>
    <text x="500" y="205" text-anchor="middle" fill="url(#twgrad)" textLength="740" lengthAdjust="spacingAndGlyphs" font-family="'Spectral','Georgia',serif" font-weight="700" font-size="130">TWILIGHT</text>
  </svg>`,
  saw:`<svg viewBox="0 0 1000 240" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="180" text-anchor="middle" fill="#b0201a" textLength="620" lengthAdjust="spacingAndGlyphs" font-family="'Nosifer','Georgia',cursive" font-size="170">SAW</text>
  </svg>`,
  matrix:`<svg viewBox="0 0 1000 220" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="150" text-anchor="middle" fill="#21c04a" textLength="920" lengthAdjust="spacingAndGlyphs" font-family="'Share Tech Mono',monospace" font-size="140" letter-spacing="4">THE MATRIX</text>
  </svg>`,
  startrek:`<svg viewBox="0 0 1000 220" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="stgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9bbcff"/><stop offset="1" stop-color="#2f5fd0"/></linearGradient></defs>
    <text x="500" y="150" text-anchor="middle" fill="url(#stgrad)" textLength="920" lengthAdjust="spacingAndGlyphs" font-family="'Nova Square','Arial Narrow',sans-serif" font-size="130" letter-spacing="4">STAR TREK</text>
  </svg>`,
  americanpie:`<svg viewBox="0 0 1000 300" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <defs><linearGradient id="apiegrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efd8a2"/><stop offset="1" stop-color="#c69a4e"/></linearGradient></defs>
    <text x="500" y="140" text-anchor="middle" fill="url(#apiegrad)" textLength="780" lengthAdjust="spacingAndGlyphs" font-family="'Lilita One','Arial Black',cursive" font-size="128">AMERICAN</text>
    <text x="500" y="278" text-anchor="middle" fill="#c8402e" textLength="360" lengthAdjust="spacingAndGlyphs" font-family="'Lilita One','Arial Black',cursive" font-size="150">PIE</text>
  </svg>`,
  asterix:`<svg viewBox="0 0 1000 260" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="120" text-anchor="middle" fill="#d42a2a" textLength="880" lengthAdjust="spacingAndGlyphs" font-family="'Bangers','Arial Black',cursive" font-size="120" letter-spacing="2">ASTÉRIX</text>
    <text x="500" y="230" text-anchor="middle" fill="#2f6fd0" textLength="820" lengthAdjust="spacingAndGlyphs" font-family="'Bangers','Arial Black',cursive" font-size="100" letter-spacing="2">&amp; OBÉLIX</text>
  </svg>`,
  taxi:`<svg viewBox="0 0 1000 240" role="img" xmlns="http://www.w3.org/2000/svg" class="fbsvg">
    <text x="500" y="175" text-anchor="middle" fill="#e8b91e" textLength="600" lengthAdjust="spacingAndGlyphs" font-family="'Bebas Neue','Arial Narrow',sans-serif" font-size="200" letter-spacing="12">TAXI</text>
  </svg>`,
};
function logoMarkup(uid){
  if(!LOGO_URLS[uid]) return FALLBACK_LOGOS[uid]||"";
  return `<img class="logo-img" src="${LOGO_URLS[uid]}" alt="${uid}" `+
    `onerror="this.onerror=null;var p=this.parentNode;if(p)p.innerHTML=FALLBACK_LOGOS['${uid}'];">`;
}

/* ============ NOTES DES FILMS ============ */
/* Notes indicatives (échelle /10, style IMDb), intégrées en local — aucune
   connexion requise. Clé = titre, ou « titre|era » pour distinguer deux films
   de même nom (les deux Scream, les deux Dune…). Les titres sans note ne
   montrent simplement pas de badge. Modifiable librement. */
const RATINGS = {
  /* Marvel */
  "Captain America: First Avenger":"6.9","Captain Marvel":"6.8","Iron Man":"7.9","Iron Man 2":"6.9",
  "L'Incroyable Hulk":"6.6","Thor":"7.0","Avengers":"8.0","Iron Man 3":"7.1","Thor: Le Monde des ténèbres":"6.8",
  "Captain America: Le Soldat de l'hiver":"7.8","Les Gardiens de la Galaxie":"8.0","Les Gardiens de la Galaxie Vol. 2":"7.6",
  "Avengers: L'Ère d'Ultron":"7.3","Ant-Man":"7.3","Captain America: Civil War":"7.8","Black Widow":"6.7",
  "Black Panther":"7.3","Spider-Man: Homecoming":"7.4","Doctor Strange":"7.5","Thor: Ragnarok":"7.9",
  "Avengers: Infinity War":"8.4","Ant-Man et la Guêpe":"7.0","Avengers: Endgame":"8.4","Spider-Man: Far From Home":"7.4",
  "WandaVision":"7.9","Falcon et le Soldat de l'Hiver":"7.2","Loki — Saison 1":"8.2","What If…? — Saison 1":"7.4",
  "Shang-Chi et la Légende des Dix Anneaux":"7.4","Les Éternels":"6.3","Hawkeye":"7.5","Spider-Man: No Way Home":"8.2",
  "Moon Knight":"7.3","Ms. Marvel":"6.2","Doctor Strange in the Multiverse of Madness":"6.9","Thor: Love and Thunder":"6.2",
  "She-Hulk: Avocate":"5.3","Werewolf by Night":"7.1","Black Panther: Wakanda Forever":"6.7",
  "Ant-Man et la Guêpe: Quantumania":"6.1","Secret Invasion":"5.9","Loki — Saison 2":"8.2",
  "Les Gardiens de la Galaxie Vol. 3":"7.9","The Marvels":"5.6","Echo":"5.4","Agatha All Along":"6.8",
  "Deadpool & Wolverine":"7.6","Captain America: Brave New World":"5.9",
  "X-Men":"7.3","X2: X-Men United":"7.4","X-Men: Le Commencement":"7.7","X-Men: Days of Future Past":"7.9","Logan":"8.1",
  "Spider-Man 2":"7.5","Spider-Man 3":"6.3","The Amazing Spider-Man":"6.9","The Amazing Spider-Man : Le Destin d'un héros":"6.5",
  "Spider-Man : New Generation":"8.4","Spider-Man : Across the Spider-Verse":"8.5",
  "Spider-Man|2002":"7.4",
  "X-Men Origins: Wolverine":"6.6","Wolverine : Le Combat de l'immortel":"6.7","Les Nouveaux Mutants":"5.3",
  "X-Men : L'Affrontement final":"6.7","X-Men: Apocalypse":"6.9","X-Men: Dark Phoenix":"5.7",
  "Deadpool":"8.0","Deadpool 2":"7.6",
  "Daredevil (Netflix)":"8.6","Jessica Jones":"7.9","Luke Cage":"8.0","Iron Fist":"6.5","The Defenders":"7.3","The Punisher":"8.5",
  "Venom":"6.6","Venom: Let There Be Carnage":"5.9","Venom: The Last Dance":"6.0",
  "Morbius":"5.2","Madame Web":"3.8","Kraven the Hunter":"5.5",
  /* Star Wars */
  "Épisode I — La Menace fantôme":"6.5","Épisode II — L'Attaque des clones":"6.6","Épisode III — La Revanche des Sith":"7.6",
  "Solo: A Star Wars Story":"6.9","Obi-Wan Kenobi":"7.1","Star Wars Rebels":"8.0","Andor":"8.4","Rogue One":"7.8",
  "Épisode IV — Un nouvel espoir":"8.6","Épisode V — L'Empire contre-attaque":"8.7","Épisode VI — Le Retour du Jedi":"8.3",
  "The Mandalorian (Saisons 1-3)":"8.6","The Book of Boba Fett":"7.2","Ahsoka":"7.5",
  "Épisode VII — Le Réveil de la Force":"7.8","Épisode VIII — Les Derniers Jedi":"6.9","Épisode IX — L'Ascension de Skywalker":"6.4",
  /* LOTR */
  "Les Anneaux de Pouvoir":"6.9","La Guerre des Rohirrim":"6.4","Le Hobbit : Un voyage inattendu":"7.8",
  "Le Hobbit : La Désolation de Smaug":"7.8","Le Hobbit : La Bataille des Cinq Armées":"7.4",
  "Le Seigneur des Anneaux : La Communauté de l'Anneau":"8.9","Le Seigneur des Anneaux : Les Deux Tours":"8.8",
  "Le Seigneur des Anneaux : Le Retour du Roi":"9.0",
  /* MonsterVerse */
  "Kong: Skull Island":"6.6","Godzilla":"6.4","Monarch: Legacy of Monsters":"7.4","Godzilla: King of the Monsters":"6.0",
  "Godzilla vs. Kong":"6.3","Godzilla x Kong: The New Empire":"6.4",
  /* Jurassic */
  "Jurassic Park":"8.2","Le Monde perdu : Jurassic Park":"6.5","Jurassic Park III":"5.9","Jurassic World":"6.9",
  "Jurassic World : La Colo du Crétacé":"7.4","Jurassic World : Fallen Kingdom":"6.1","Jurassic World : Le Monde d'après":"5.6",
  "Jurassic World : La Théorie du chaos":"7.4","Jurassic World : Renaissance":"6.4",
  /* James Bond */
  "James Bond 007 contre Dr No":"7.2","Bons baisers de Russie":"7.3","Goldfinger":"7.7","Opération Tonnerre":"6.9",
  "On ne vit que deux fois":"6.8","Au service secret de Sa Majesté":"6.8","Les diamants sont éternels":"6.6",
  "Vivre et laisser mourir":"6.8","L'Homme au pistolet d'or":"6.7","L'Espion qui m'aimait":"7.1","Moonraker":"6.3",
  "Rien que pour vos yeux":"6.8","Octopussy":"6.6","Dangereusement vôtre":"6.3","Tuer n'est pas jouer":"6.7",
  "Permis de tuer":"6.6","GoldenEye":"7.2","Demain ne meurt jamais":"6.5","Le monde ne suffit pas":"6.4",
  "Meurs un autre jour":"6.1","Casino Royale":"8.0","Quantum of Solace":"6.6","Skyfall":"7.8","Spectre":"6.8","Mourir peut attendre":"7.3",
  /* Wizarding World */
  "Les Animaux fantastiques":"7.2","Les Animaux fantastiques : Les Crimes de Grindelwald":"6.5",
  "Les Animaux fantastiques : Les Secrets de Dumbledore":"6.2","Harry Potter à l'école des sorciers":"7.7",
  "Harry Potter et la Chambre des secrets":"7.4","Harry Potter et le Prisonnier d'Azkaban":"7.9",
  "Harry Potter et la Coupe de feu":"7.7","Harry Potter et l'Ordre du Phénix":"7.5",
  "Harry Potter et le Prince de sang-mêlé":"7.6","Harry Potter et les Reliques de la Mort — 1ʳᵉ partie":"7.7",
  "Harry Potter et les Reliques de la Mort — 2ᵉ partie":"8.1",
  /* DC */
  "Creature Commandos":"7.9","Man of Steel":"7.1","Batman v Superman : L'Aube de la Justice":"6.4","Suicide Squad":"5.9",
  "Wonder Woman":"7.3","Justice League":"6.1","Aquaman":"6.8","Shazam!":"7.0","Birds of Prey":"6.1","Wonder Woman 1984":"5.4",
  "The Suicide Squad":"7.2","Black Adam":"6.3","Shazam! La Rage des Dieux":"5.9","The Flash":"6.7","Blue Beetle":"5.7",
  "Aquaman et le Royaume perdu":"5.6","Joker":"8.3","The Batman":"7.8","Joker: Folie à Deux":"5.1",
  /* Conjuring */
  "La Nonne":"5.3","Annabelle : La Création du mal":"6.5","La Nonne 2":"5.7","Annabelle":"5.4",
  "Conjuring : Les Dossiers Warren":"7.5","Annabelle : La Maison du mal":"6.3","La Malédiction de la Dame blanche":"5.3",
  "Conjuring 2 : Le Cas Enfield":"7.3","Conjuring : Sous l'emprise du Diable":"6.3",
  /* Fast & Furious */
  "Fast and Furious 1":"6.8","Fast and Furious 2":"5.9","Fast and Furious 3":"6.0","Fast and Furious 4":"6.6","Fast and Furious 5":"7.3",
  "Fast and Furious 6":"7.0","Fast and Furious 7":"7.1","Fast and Furious 8":"6.6","Fast and Furious 9":"5.2","Fast and Furious 10":"5.8","Hobbs & Shaw":"6.4",
  /* Mission: Impossible */
  "Mission: Impossible":"7.1","Mission: Impossible 2":"6.1","Mission: Impossible III":"6.9",
  "Mission: Impossible – Protocole fantôme":"7.4","Mission: Impossible – Rogue Nation":"7.4","Mission: Impossible – Fallout":"7.7",
  "Mission: Impossible – Dead Reckoning":"7.7","Mission: Impossible – The Final Reckoning":"7.2",
  /* Alien / Predator */
  "Prey":"7.1","Predator":"7.8","Predator 2":"6.3","Predators":"6.4","The Predator":"5.3",
  "Alien vs. Predator":"5.7","Aliens vs. Predator: Requiem":"4.7","Prometheus":"7.0","Alien: Covenant":"6.4",
  "Alien|2122":"8.5","Alien: Romulus":"7.1","Aliens":"8.4","Alien 3":"6.4","Alien Resurrection":"6.2",
  /* Scream (deux films « Scream ») */
  "Scream|1996":"7.4","Scream 2":"6.2","Scream 3":"5.6","Scream 4":"6.2","Scream|2022":"6.3","Scream VI":"6.5",
  /* Rocky / Creed */
  "Rocky":"8.1","Rocky II":"7.3","Rocky III":"6.8","Rocky IV":"6.9","Rocky V":"5.4","Rocky Balboa":"7.1",
  "Creed":"7.6","Creed II":"7.1","Creed III":"6.7",
  /* Pirates */
  "La Malédiction du Black Pearl":"8.1","Le Secret du coffre maudit":"7.3","Jusqu'au bout du monde":"7.1",
  "La Fontaine de Jouvence":"6.6","La Vengeance de Salazar":"6.5",
  /* Terminator */
  "Terminator":"8.1","Terminator 2 : Le Jugement dernier":"8.6","Terminator 3 : Le Soulèvement des machines":"6.3",
  "Terminator Renaissance":"6.5","Terminator Genisys":"6.2","Terminator : Dark Fate":"6.2","Terminator Zero":"7.4",
  /* La Planète des Singes (série originale + reboot) */
  "La Planète des singes|1968":"8.0","Le Secret de la planète des singes":"6.0","Les Évadés de la planète des singes":"6.3",
  "La Conquête de la planète des singes":"6.3","La Bataille de la planète des singes":"5.4","La Planète des singes|2001":"5.7",
  "Les Origines":"7.6","L'Affrontement":"7.6","Suprématie":"7.4","Le Nouveau Royaume":"7.0",
  /* Transformers */
  "Transformers":"7.0","Transformers 2 : La Revanche":"6.0","Transformers 3 : La Face cachée de la Lune":"6.2",
  "Transformers : L'Âge de l'extinction":"5.6","Transformers : The Last Knight":"5.2","Bumblebee":"6.7",
  "Transformers : Rise of the Beasts":"6.0","Transformers One":"7.5",
  /* Dune (Villeneuve + Lynch) */
  "Dune|2021":"8.0","Dune : Deuxième Partie":"8.5","Dune: Prophecy":"7.0","Dune|1984":"6.3",
  /* Indiana Jones */
  "Indiana Jones et le Temple maudit":"7.5","Les Aventuriers de l'arche perdue":"8.4",
  "Indiana Jones et la Dernière Croisade":"8.2","Indiana Jones et le Royaume du crâne de cristal":"6.2",
  "Indiana Jones et le Cadran de la destinée":"6.5",
  /* Hunger Games */
  "La Ballade du serpent et de l'oiseau chanteur":"6.7","Hunger Games":"7.2","Hunger Games : L'Embrasement":"7.5",
  "Hunger Games : La Révolte, partie 1":"6.6","Hunger Games : La Révolte, partie 2":"6.5",
  /* Twilight */
  "Twilight, chapitre 1 : Fascination":"5.3","Twilight, chapitre 2 : Tentation":"4.7","Twilight, chapitre 3 : Hésitation":"5.0",
  "Twilight, chapitre 4 : Révélation, partie 1":"4.9","Twilight, chapitre 4 : Révélation, partie 2":"5.5",
  /* Saw */
  "Saw":"7.6","Saw 2":"6.6","Saw 3":"6.2","Saw 4":"5.9","Saw 5":"5.8","Saw 6":"6.0","Saw 3D : Chapitre final":"5.6",
  "Jigsaw":"5.7","Spiral : L'Héritage de Saw":"5.2","Saw X":"6.9",
  /* Matrix */
  "Matrix":"8.7","Matrix Reloaded":"7.2","Matrix Revolutions":"6.7","Animatrix":"7.2","Matrix Resurrections":"5.7",
  /* Star Trek */
  "Star Trek, le film":"6.4","Star Trek II : La Colère de Khan":"7.7","Star Trek III : À la recherche de Spock":"6.7",
  "Star Trek IV : Retour sur Terre":"7.3","Star Trek V : L'Ultime Frontière":"5.4","Star Trek VI : Terre inconnue":"7.2",
  "Star Trek : Générations":"6.6","Star Trek : Premier Contact":"7.6","Star Trek : Insurrection":"6.4","Star Trek : Nemesis":"6.4",
  "Star Trek":"7.9","Star Trek Into Darkness":"7.7","Star Trek Sans limites":"7.0",
  /* American Pie */
  "American Pie":"7.0","American Pie 2":"6.4","American Pie : Marions-les !":"6.3","American Pie : Les Retrouvailles":"6.7",
  "American Pie présente : No Limit !":"5.5","American Pie présente : Campus en folie":"5.2",
  "American Pie présente : Beta House":"5.2","American Pie présente : Les Sex Commandements":"4.8","American Pie présente : Girls' Rules":"4.5",
  /* Astérix et Obélix */
  "Astérix et Obélix contre César":"5.7","Astérix & Obélix : Mission Cléopâtre":"7.1","Astérix aux Jeux olympiques":"4.6",
  "Astérix et Obélix : Au service de Sa Majesté":"5.2","Astérix et Obélix : L'Empire du Milieu":"5.1",
  "Les Douze Travaux d'Astérix":"7.7","Astérix et Cléopâtre":"7.2","Astérix le Gaulois":"6.8",
  "Astérix : Le Domaine des dieux":"7.3","Astérix : Le Secret de la potion magique":"6.9","Astérix et les Vikings":"6.3",
  /* Taxi */
  "Taxi":"6.8","Taxi 2":"6.3","Taxi 3":"5.5","Taxi 4":"4.7","Taxi 5":"4.6",
};

/* ============ DATES DE SORTIE (pour le mode « Ordre de sortie ») ============ */
/* Date de sortie au cinéma (films) ou de 1re diffusion (séries / spéciaux),
   au format AAAA-MM-JJ. Sert à réordonner un univers par date de sortie.
   Clé = titre exact (comme dans UNIVERSES). Les titres sans date connue
   (encore à venir) sont regroupés en fin de liste. */
const RELEASE = {
  /* Marvel — MCU */
  "Iron Man":"2008-05-02","L'Incroyable Hulk":"2008-06-13","Iron Man 2":"2010-05-07",
  "Thor":"2011-05-06","Captain America: First Avenger":"2011-07-22","Avengers":"2012-05-04",
  "Iron Man 3":"2013-05-03","Thor: Le Monde des ténèbres":"2013-11-08","Captain America: Le Soldat de l'hiver":"2014-04-04",
  "Les Gardiens de la Galaxie":"2014-08-01","Avengers: L'Ère d'Ultron":"2015-05-01","Ant-Man":"2015-07-17",
  "Captain America: Civil War":"2016-05-06","Doctor Strange":"2016-11-04","Les Gardiens de la Galaxie Vol. 2":"2017-05-05",
  "Spider-Man: Homecoming":"2017-07-07","Thor: Ragnarok":"2017-11-03","Black Panther":"2018-02-16",
  "Avengers: Infinity War":"2018-04-27","Ant-Man et la Guêpe":"2018-07-06","Captain Marvel":"2019-03-08",
  "Avengers: Endgame":"2019-04-26","Spider-Man: Far From Home":"2019-07-02",
  "WandaVision":"2021-01-15","Falcon et le Soldat de l'Hiver":"2021-03-19","Loki — Saison 1":"2021-06-09",
  "Black Widow":"2021-07-09","What If…? — Saison 1":"2021-08-11","Shang-Chi et la Légende des Dix Anneaux":"2021-09-03",
  "Les Éternels":"2021-11-05","Hawkeye":"2021-11-24","Spider-Man: No Way Home":"2021-12-17",
  "Moon Knight":"2022-03-30","Doctor Strange in the Multiverse of Madness":"2022-05-06","Ms. Marvel":"2022-06-08",
  "Thor: Love and Thunder":"2022-07-08","She-Hulk: Avocate":"2022-08-18","Werewolf by Night":"2022-10-07",
  "Black Panther: Wakanda Forever":"2022-11-11","Les Gardiens — Spécial Fêtes":"2022-11-25",
  "Ant-Man et la Guêpe: Quantumania":"2023-02-17","Les Gardiens de la Galaxie Vol. 3":"2023-05-05","Secret Invasion":"2023-06-21",
  "Loki — Saison 2":"2023-10-05","The Marvels":"2023-11-10","Echo":"2024-01-09",
  "Deadpool & Wolverine":"2024-07-26","Agatha All Along":"2024-09-18","Captain America: Brave New World":"2025-02-14",
  "Daredevil: Born Again":"2025-03-04","Thunderbolts*":"2025-05-02","Ironheart":"2025-06-24",
  "Les Quatre Fantastiques: Premiers Pas":"2025-07-25","Spider-Man: Brand New Day":"2026-07-31",
  /* Marvel — X-Men (Fox) */
  "X-Men":"2000-07-14","X2: X-Men United":"2003-05-02","X-Men Origins: Wolverine":"2009-05-01",
  "X-Men: Le Commencement":"2011-06-03","Wolverine : Le Combat de l'immortel":"2013-07-26","X-Men: Days of Future Past":"2014-05-23",
  "Deadpool":"2016-02-12","Logan":"2017-03-03","Deadpool 2":"2018-05-18","Les Nouveaux Mutants":"2020-08-28",
  "X-Men : L'Affrontement final":"2006-05-24","X-Men: Apocalypse":"2016-05-18","X-Men: Dark Phoenix":"2019-06-05",
  /* Marvel — Sony */
  "Venom":"2018-10-05","Venom: Let There Be Carnage":"2021-10-01","Morbius":"2022-04-01",
  "Madame Web":"2024-02-14","Venom: The Last Dance":"2024-10-25","Kraven the Hunter":"2024-12-13",
  /* Marvel — Spider-Man (hors MCU) */
  "Spider-Man":"2002-05-03","Spider-Man 2":"2004-06-30","Spider-Man 3":"2007-05-04",
  "The Amazing Spider-Man":"2012-07-03","The Amazing Spider-Man : Le Destin d'un héros":"2014-05-02",
  "Spider-Man : New Generation":"2018-12-14","Spider-Man : Across the Spider-Verse":"2023-06-02",
  /* Marvel — Séries Netflix (1re diffusion) */
  "Daredevil (Netflix)":"2015-04-10","Jessica Jones":"2015-11-20","Luke Cage":"2016-09-30",
  "Iron Fist":"2017-03-17","The Defenders":"2017-08-18","The Punisher":"2017-11-17",
};

/* ============ PLATEFORMES (SVOD — mode d'affichage des pastilles) ============ */
/* Disponibilité par abonnement (hors location / VOD), à titre indicatif pour la
   FRANCE — la source exacte reste le bouton ▶ (JustWatch). Par défaut, la plateforme
   est déduite de l'univers du titre (voir platformsFor dans app.js) ; ce tableau ne
   sert qu'aux exceptions par titre. Clé = titre exact, valeur = liste de plateformes. */
const PLAT_META = {
  disney:{label:"Disney+"}, netflix:{label:"Netflix"}, prime:{label:"Prime Video"},
  canal:{label:"Canal+"}, max:{label:"Max"}, paramount:{label:"Paramount+"}, apple:{label:"Apple TV+"},
};
const WATCH = {
  /* Plateforme(s) SVOD par titre (France, indicatif — la dispo change souvent).
     Valeur = liste de plateformes. Prioritaire sur toute autre logique. */
  /* Star Wars */
  "Young Jedi Adventures":["disney"], "The Acolyte":["disney"],
  "Tales of the Jedi":["disney"], "Épisode I — La Menace fantôme":["disney"],
  "Épisode II — L'Attaque des clones":["disney"], "The Clone Wars (film + série)":["disney"],
  "Épisode III — La Revanche des Sith":["disney"], "Tales of the Empire":["disney"],
  "The Bad Batch":["disney"], "Solo: A Star Wars Story":["disney"],
  "Obi-Wan Kenobi":["disney"], "Star Wars Rebels":["disney"],
  "Andor":["disney"], "Rogue One":["disney"],
  "Épisode IV — Un nouvel espoir":["disney"], "Épisode V — L'Empire contre-attaque":["disney"],
  "Épisode VI — Le Retour du Jedi":["disney"], "The Mandalorian (Saisons 1-3)":["disney"],
  "The Book of Boba Fett":["disney"], "Ahsoka":["disney"],
  "Skeleton Crew":["disney"], "The Mandalorian & Grogu":["disney"],
  "Star Wars Resistance":["disney"], "Épisode VII — Le Réveil de la Force":["disney"],
  "Épisode VIII — Les Derniers Jedi":["disney"], "Épisode IX — L'Ascension de Skywalker":["disney"],
  /* Le Seigneur des Anneaux */
  "Les Anneaux de Pouvoir":["prime"], "La Guerre des Rohirrim":["max"],
  "Le Hobbit : Un voyage inattendu":["max"], "Le Hobbit : La Désolation de Smaug":["max"],
  "Le Hobbit : La Bataille des Cinq Armées":["max"], "Le Seigneur des Anneaux : La Communauté de l'Anneau":["max"],
  "Le Seigneur des Anneaux : Les Deux Tours":["max"], "Le Seigneur des Anneaux : Le Retour du Roi":["max"],
  /* MonsterVerse */
  "Kong: Skull Island":["netflix"], "Skull Island":["netflix"],
  "Godzilla":["netflix"], "Monarch: Legacy of Monsters":["apple"],
  "Godzilla: King of the Monsters":["netflix"], "Godzilla vs. Kong":["netflix"],
  "Godzilla x Kong: The New Empire":["max"],
  /* Jurassic Park */
  "Jurassic Park":["netflix"], "Le Monde perdu : Jurassic Park":["netflix"],
  "Jurassic Park III":["netflix"], "Jurassic World":["netflix"],
  "Jurassic World : La Colo du Crétacé":["netflix"], "Jurassic World : Fallen Kingdom":["netflix"],
  "Jurassic World : Le Monde d'après":["netflix"], "Jurassic World : La Théorie du chaos":["netflix"],
  "Jurassic World : Renaissance":["canal"],
  /* James Bond */
  "James Bond 007 contre Dr No":["prime"], "Bons baisers de Russie":["prime"],
  "Goldfinger":["prime"], "Opération Tonnerre":["prime"],
  "On ne vit que deux fois":["prime"], "Au service secret de Sa Majesté":["prime"],
  "Les diamants sont éternels":["prime"], "Vivre et laisser mourir":["prime"],
  "L'Homme au pistolet d'or":["prime"], "L'Espion qui m'aimait":["prime"],
  "Moonraker":["prime"], "Rien que pour vos yeux":["prime"],
  "Octopussy":["prime"], "Dangereusement vôtre":["prime"],
  "Tuer n'est pas jouer":["prime"], "Permis de tuer":["prime"],
  "GoldenEye":["prime"], "Demain ne meurt jamais":["prime"],
  "Le monde ne suffit pas":["prime"], "Meurs un autre jour":["prime"],
  "Casino Royale":["prime"], "Quantum of Solace":["prime"],
  "Skyfall":["prime"], "Spectre":["prime"],
  "Mourir peut attendre":["prime"],
  /* Wizarding World */
  "Les Animaux fantastiques":["max"], "Les Animaux fantastiques : Les Crimes de Grindelwald":["max"],
  "Les Animaux fantastiques : Les Secrets de Dumbledore":["max"], "Harry Potter à l'école des sorciers":["max"],
  "Harry Potter et la Chambre des secrets":["max"], "Harry Potter et le Prisonnier d'Azkaban":["max"],
  "Harry Potter et la Coupe de feu":["max"], "Harry Potter et l'Ordre du Phénix":["max"],
  "Harry Potter et le Prince de sang-mêlé":["max"], "Harry Potter et les Reliques de la Mort — 1ʳᵉ partie":["max"],
  "Harry Potter et les Reliques de la Mort — 2ᵉ partie":["max"],
  /* DC */
  "Creature Commandos":["max"], "Superman":["max"],
  "Peacemaker (Saison 2)":["max"], "Lanterns":["max"],
  "Man of Steel":["netflix","prime","canal","max"], "Batman v Superman : L'Aube de la Justice":["netflix","max","prime"],
  "Suicide Squad":["max","prime"], "Wonder Woman":["prime","max"],
  "Justice League":["max","prime"], "Aquaman":["prime","max"],
  "Shazam!":["max","prime"], "Birds of Prey":["max","prime"],
  "Wonder Woman 1984":["max","prime"], "The Suicide Squad":["max"],
  "Black Adam":["max"], "Shazam! La Rage des Dieux":["max"],
  "The Flash":["max"], "Blue Beetle":["max"],
  "Aquaman et le Royaume perdu":["max"], "Joker":["max","prime"],
  "The Batman":["max"], "Joker: Folie à Deux":["max"],
  /* Conjuring */
  "La Nonne":["max"], "Annabelle : La Création du mal":["max"],
  "La Nonne 2":["max"], "Annabelle":["max"],
  "Conjuring : Les Dossiers Warren":["max"], "Annabelle : La Maison du mal":["max"],
  "La Malédiction de la Dame blanche":["max"], "Conjuring 2 : Le Cas Enfield":["max"],
  "Conjuring : Sous l'emprise du Diable":["max"], "Conjuring : Les Derniers Rites":["max"],
  /* Fast & Furious */
  "Fast and Furious 1":["netflix"], "Fast and Furious 2":["netflix"],
  "Fast and Furious 4":["netflix"], "Fast and Furious 5":["netflix"],
  "Fast and Furious 6":["netflix"], "Fast and Furious 3":["netflix"],
  "Fast and Furious 7":["netflix"], "Fast and Furious 8":["netflix"],
  "Fast and Furious 9":["netflix"], "Fast and Furious 10":["netflix"],
  "Hobbs & Shaw":["netflix"],
  /* Mission: Impossible */
  "Mission: Impossible":["paramount"], "Mission: Impossible 2":["paramount"],
  "Mission: Impossible III":["paramount"], "Mission: Impossible – Protocole fantôme":["paramount"],
  "Mission: Impossible – Rogue Nation":["paramount"], "Mission: Impossible – Fallout":["paramount"],
  "Mission: Impossible – Dead Reckoning":["paramount"], "Mission: Impossible – The Final Reckoning":["paramount"],
  /* Alien / Predator */
  "Prey":["disney"], "Predator: Killer of Killers":["disney"],
  "Predator":["disney"], "Predator 2":["disney"],
  "Predators":["disney"], "The Predator":["disney"],
  "Predator: Badlands":["disney"], "Alien vs. Predator":["disney"],
  "Aliens vs. Predator: Requiem":["disney"], "Prometheus":["disney"],
  "Alien: Covenant":["disney"], "Alien: Earth":["disney"],
  "Alien":["disney"], "Alien: Romulus":["disney"],
  "Aliens":["disney"], "Alien 3":["disney"],
  "Alien Resurrection":["disney"],
  /* Scream */
  "Scream":["paramount"], "Scream 2":["paramount"],
  "Scream 3":["paramount"], "Scream 4":["paramount"],
  "Scream VI":["paramount"], "Scream 7":["paramount"],
  /* Rocky / Creed */
  "Rocky":["netflix"], "Rocky II":["netflix"],
  "Rocky III":["netflix"], "Rocky IV":["netflix"],
  "Rocky V":["netflix"], "Rocky Balboa":["netflix"],
  "Creed":["netflix"], "Creed II":["netflix"],
  "Creed III":["netflix"], "Creed IV":["netflix"],
  /* Pirates des Caraïbes */
  "La Malédiction du Black Pearl":["disney"], "Le Secret du coffre maudit":["disney"],
  "Jusqu'au bout du monde":["disney"], "La Fontaine de Jouvence":["disney"],
  "La Vengeance de Salazar":["disney"],
  /* Terminator */
  "Terminator":["max"], "Terminator 2 : Le Jugement dernier":["max"],
  "Terminator Renaissance":["netflix"], "Terminator Genisys":["paramount"],
  "Terminator : Dark Fate":["disney"], "Terminator Zero":["netflix"],
  /* La Planète des Singes */
  "La Planète des singes":["disney"], "Le Secret de la planète des singes":["disney"],
  "Les Évadés de la planète des singes":["disney"], "La Conquête de la planète des singes":["disney"],
  "La Bataille de la planète des singes":["disney"], "Les Origines":["disney"],
  "L'Affrontement":["disney"], "Suprématie":["disney"],
  "Le Nouveau Royaume":["disney"],
  /* Transformers */
  "Transformers":["paramount"], "Transformers 2 : La Revanche":["paramount"],
  "Transformers 3 : La Face cachée de la Lune":["paramount"], "Transformers : L'Âge de l'extinction":["paramount"],
  "Transformers : The Last Knight":["paramount"], "Bumblebee":["paramount"],
  "Transformers : Rise of the Beasts":["paramount"], "Transformers One":["paramount"],
  /* Dune */
  "Dune":["max"], "Dune : Deuxième Partie":["max"],
  "Dune : Troisième Partie":["max"], "Dune: Prophecy":["max"],
  /* Indiana Jones */
  "Indiana Jones et le Temple maudit":["paramount"], "Les Aventuriers de l'arche perdue":["paramount"],
  "Indiana Jones et la Dernière Croisade":["paramount"], "Indiana Jones et le Royaume du crâne de cristal":["paramount"],
  "Indiana Jones et le Cadran de la destinée":["disney"],
  /* Hunger Games */
  "La Ballade du serpent et de l'oiseau chanteur":["netflix"], "Sunrise on the Reaping":["netflix"],
  "Hunger Games":["netflix"], "Hunger Games : L'Embrasement":["netflix"],
  "Hunger Games : La Révolte, partie 1":["netflix"], "Hunger Games : La Révolte, partie 2":["netflix"],
  /* Twilight */
  "Twilight, chapitre 1 : Fascination":["netflix","prime"], "Twilight, chapitre 2 : Tentation":["netflix","prime"],
  "Twilight, chapitre 3 : Hésitation":["netflix","prime"], "Twilight, chapitre 4 : Révélation, partie 1":["netflix","prime"],
  "Twilight, chapitre 4 : Révélation, partie 2":["netflix","prime"],
  /* Saw */
  "Saw":["prime"], "Saw 2":["prime"],
  "Saw 3":["prime"], "Saw 4":["prime"],
  "Saw 5":["prime"], "Saw 6":["prime"],
  "Saw 3D : Chapitre final":["prime"], "Jigsaw":["prime"],
  "Spiral : L'Héritage de Saw":["prime"], "Saw X":["prime"],
  /* Matrix */
  "Matrix":["max"], "Matrix Reloaded":["max"],
  "Matrix Revolutions":["max"], "Animatrix":["max"],
  "Matrix Resurrections":["max"],
  /* Star Trek */
  "Star Trek, le film":["paramount"], "Star Trek II : La Colère de Khan":["paramount"],
  "Star Trek III : À la recherche de Spock":["paramount"], "Star Trek IV : Retour sur Terre":["paramount"],
  "Star Trek V : L'Ultime Frontière":["paramount"], "Star Trek VI : Terre inconnue":["paramount"],
  "Star Trek : Générations":["paramount"], "Star Trek : Premier Contact":["paramount"],
  "Star Trek : Insurrection":["paramount"], "Star Trek : Nemesis":["paramount"],
  "Star Trek":["paramount"], "Star Trek Into Darkness":["paramount"],
  "Star Trek Sans limites":["paramount"],
  /* American Pie */
  "American Pie":["prime"], "American Pie 2":["prime"],
  "American Pie : Marions-les !":["prime"], "American Pie : Les Retrouvailles":["prime"],
  "American Pie présente : No Limit !":["prime"], "American Pie présente : Campus en folie":["prime"],
  "American Pie présente : Beta House":["prime"], "American Pie présente : Les Sex Commandements":["prime"],
  "American Pie présente : Girls' Rules":["prime"],
  /* Astérix et Obélix */
  "Astérix et Obélix contre César":["prime"], "Astérix & Obélix : Mission Cléopâtre":["prime"],
  "Astérix aux Jeux olympiques":["prime"], "Astérix et Obélix : Au service de Sa Majesté":["prime"],
  "Astérix et Obélix : L'Empire du Milieu":["prime"], "Astérix le Gaulois":["prime"],
  "Astérix et Cléopâtre":["prime"], "Les Douze Travaux d'Astérix":["prime"],
  "Astérix et la Surprise de César":["prime"], "Astérix chez les Bretons":["prime"],
  "Astérix et le Coup du menhir":["prime"], "Astérix et les Indiens":["prime"],
  "Astérix et les Vikings":["prime"], "Astérix : Le Domaine des dieux":["prime"],
  "Astérix : Le Secret de la potion magique":["prime"], "Astérix et Obélix : Le Combat des chefs":["netflix"],
  /* Taxi */
  "Taxi":["prime"], "Taxi 2":["prime"],
  "Taxi 3":["prime"], "Taxi 4":["prime"],
  "Taxi 5":["prime"],
};

/* ============ AFFICHES / VIGNETTES ============ */
/* Affiche par titre. Valeur = identifiant IMDb (ex. "tt0371746") : l'affiche est
   servie par le CDN public metahub (sans clé). On peut aussi mettre une URL d'image
   directe. Si l'image manque / est indisponible / hors ligne, une tuile de secours
   (dégradé aux couleurs de l'univers + titre) s'affiche automatiquement.
   Clé = titre exact (ou "titre|era" pour lever une ambiguïté). */
const POSTERS = {
  /* MCU — films */
  "Iron Man":"tt0371746","L'Incroyable Hulk":"tt0800080","Iron Man 2":"tt1228705",
  "Thor":"tt0800369","Captain America: First Avenger":"tt0458339","Avengers":"tt0848228",
  "Iron Man 3":"tt1300854","Thor: Le Monde des ténèbres":"tt1981115","Captain America: Le Soldat de l'hiver":"tt1843866",
  "Les Gardiens de la Galaxie":"tt2015381","Les Gardiens de la Galaxie Vol. 2":"tt3896198","Avengers: L'Ère d'Ultron":"tt2395427",
  "Ant-Man":"tt0478970","Captain America: Civil War":"tt3498820","Black Widow":"tt3480822",
  "Black Panther":"tt1825683","Spider-Man: Homecoming":"tt2250912","Doctor Strange":"tt1211837",
  "Thor: Ragnarok":"tt3501632","Avengers: Infinity War":"tt4154756","Ant-Man et la Guêpe":"tt5095030",
  "Captain Marvel":"tt4154664","Avengers: Endgame":"tt4154796","Spider-Man: Far From Home":"tt6320628",
  "Shang-Chi et la Légende des Dix Anneaux":"tt9376612","Les Éternels":"tt9032400","Spider-Man: No Way Home":"tt10872600",
  "Doctor Strange in the Multiverse of Madness":"tt9419884","Thor: Love and Thunder":"tt10648342","Black Panther: Wakanda Forever":"tt9114286",
  "Ant-Man et la Guêpe: Quantumania":"tt10954600","Les Gardiens de la Galaxie Vol. 3":"tt6791350","The Marvels":"tt10676048",
  "Deadpool & Wolverine":"tt6263850","Captain America: Brave New World":"tt14513804","Thunderbolts*":"tt20969586",
  "Les Quatre Fantastiques: Premiers Pas":"tt10676052","Spider-Man: Brand New Day":"tt22084616",
  /* MCU — séries & spéciaux */
  "WandaVision":"tt9140554","Falcon et le Soldat de l'Hiver":"tt9208876","Loki — Saison 1":"tt9140560","Loki — Saison 2":"tt9140560",
  "What If…? — Saison 1":"tt10168312","Hawkeye":"tt10160804","Moon Knight":"tt10234724","Ms. Marvel":"tt10857160",
  "She-Hulk: Avocate":"tt10857164","Werewolf by Night":"tt19893542","Secret Invasion":"tt13157618",
  "Echo":"tt13966962","Agatha All Along":"tt15571732","Daredevil: Born Again":"tt18923754","Ironheart":"tt13623126",
  /* X-Men (Fox) */
  "X-Men":"tt0120903","X2: X-Men United":"tt0290334","X-Men Origins: Wolverine":"tt0458525",
  "X-Men: Le Commencement":"tt1270798","Wolverine : Le Combat de l'immortel":"tt1430132","X-Men: Days of Future Past":"tt1877832",
  "Deadpool":"tt1431045","Logan":"tt3315342","Deadpool 2":"tt5463162","Les Nouveaux Mutants":"tt4682266",
  "X-Men : L'Affrontement final":"tt0376994","X-Men: Apocalypse":"tt3385516","X-Men: Dark Phoenix":"tt6565702",
  /* Sony */
  "Venom":"tt1270797","Venom: Let There Be Carnage":"tt7097896","Morbius":"tt5108870",
  "Madame Web":"tt11057302","Venom: The Last Dance":"tt16366836","Kraven the Hunter":"tt8790086",
  /* Spider-Man (hors MCU) */
  "Spider-Man":"tt0145487","Spider-Man 2":"tt0316654","Spider-Man 3":"tt0413300",
  "The Amazing Spider-Man":"tt0948470","The Amazing Spider-Man : Le Destin d'un héros":"tt1872181",
  "Spider-Man : New Generation":"tt4633694","Spider-Man : Across the Spider-Verse":"tt9362722",
  /* Séries Netflix (Defenders) */
  "Daredevil (Netflix)":"tt3322312","Jessica Jones":"tt2357547","Luke Cage":"tt3322314",
  "Iron Fist":"tt3322310","The Defenders":"tt4508902","The Punisher":"tt5675620",
  /* ===== Autres univers (affiches vérifiées via IMDb) ===== */
  /* Star Wars */
  "Young Jedi Adventures":"tt20674124","The Acolyte":"tt12262202","Tales of the Jedi":"tt20723374",
  "Épisode I — La Menace fantôme":"tt0120915","Épisode II — L'Attaque des clones":"tt0121765","The Clone Wars (film + série)":"tt0458290",
  "Épisode III — La Revanche des Sith":"tt0121766","Tales of the Empire":"tt32019314","The Bad Batch":"tt12708542",
  "Solo: A Star Wars Story":"tt3778644","Obi-Wan Kenobi":"tt8466564","Star Wars Rebels":"tt2930604",
  "Andor":"tt9253284","Rogue One":"tt3748528","Épisode IV — Un nouvel espoir":"tt0076759",
  "Épisode V — L'Empire contre-attaque":"tt0080684","Épisode VI — Le Retour du Jedi":"tt0086190","The Mandalorian (Saisons 1-3)":"tt8111088",
  "The Book of Boba Fett":"tt13668894","Ahsoka":"tt13622776","Skeleton Crew":"tt20600980",
  "The Mandalorian & Grogu":"tt30825738","Star Wars Resistance":"tt8336340","Épisode VII — Le Réveil de la Force":"tt2488496",
  "Épisode VIII — Les Derniers Jedi":"tt2527336","Épisode IX — L'Ascension de Skywalker":"tt2527338","Star Wars: Starfighter":"tt28069611",
  /* Le Seigneur des Anneaux */
  "Les Anneaux de Pouvoir":"tt7631058","La Guerre des Rohirrim":"tt14824600","Le Hobbit : Un voyage inattendu":"tt0903624",
  "Le Hobbit : La Désolation de Smaug":"tt1170358","Le Hobbit : La Bataille des Cinq Armées":"tt2310332","Le Chasseur de Gollum":"tt32328070",
  "Le Seigneur des Anneaux : La Communauté de l'Anneau":"tt0120737","Le Seigneur des Anneaux : Les Deux Tours":"tt0167261","Le Seigneur des Anneaux : Le Retour du Roi":"tt0167260",
  /* MonsterVerse */
  "Kong: Skull Island":"tt3731562","Skull Island":"tt13929756","Godzilla":"tt0831387",
  "Monarch: Legacy of Monsters":"tt17220216","Godzilla: King of the Monsters":"tt3741700","Godzilla vs. Kong":"tt5034838",
  "Godzilla x Kong: The New Empire":"tt14539740",
  /* Jurassic Park */
  "Jurassic Park":"tt0107290","Le Monde perdu : Jurassic Park":"tt0119567","Jurassic Park III":"tt0163025",
  "Jurassic World":"tt0369610","Jurassic World : La Colo du Crétacé":"tt10436228","Jurassic World : Fallen Kingdom":"tt4881806",
  "Jurassic World : Le Monde d'après":"tt8041270","Jurassic World : La Théorie du chaos":"tt29899148","Jurassic World : Renaissance":"tt31036941",
  /* James Bond */
  "James Bond 007 contre Dr No":"tt0055928","Bons baisers de Russie":"tt0057076","Goldfinger":"tt0058150",
  "Opération Tonnerre":"tt0059800","On ne vit que deux fois":"tt0062512","Au service secret de Sa Majesté":"tt0064757",
  "Les diamants sont éternels":"tt0066995","Vivre et laisser mourir":"tt0070328","L'Homme au pistolet d'or":"tt0071807",
  "L'Espion qui m'aimait":"tt0076752","Moonraker":"tt0079574","Rien que pour vos yeux":"tt0082398",
  "Octopussy":"tt0086034","Dangereusement vôtre":"tt0090264","Tuer n'est pas jouer":"tt0093428",
  "Permis de tuer":"tt0097742","GoldenEye":"tt0113189","Demain ne meurt jamais":"tt0120347",
  "Le monde ne suffit pas":"tt0143145","Meurs un autre jour":"tt0246460","Casino Royale":"tt0381061",
  "Quantum of Solace":"tt0830515","Skyfall":"tt1074638","Spectre":"tt2379713",
  "Mourir peut attendre":"tt2382320",
  /* Wizarding World */
  "Les Animaux fantastiques":"tt3183660","Les Animaux fantastiques : Les Crimes de Grindelwald":"tt4123430","Les Animaux fantastiques : Les Secrets de Dumbledore":"tt4123432",
  "Harry Potter à l'école des sorciers":"tt0241527","Harry Potter et la Chambre des secrets":"tt0295297","Harry Potter et le Prisonnier d'Azkaban":"tt0304141",
  "Harry Potter et la Coupe de feu":"tt0330373","Harry Potter et l'Ordre du Phénix":"tt0373889","Harry Potter et le Prince de sang-mêlé":"tt0417741",
  "Harry Potter et les Reliques de la Mort — 1ʳᵉ partie":"tt0926084","Harry Potter et les Reliques de la Mort — 2ᵉ partie":"tt1201607","Harry Potter (série HBO)":"tt13918446",
  /* DC */
  "Creature Commandos":"tt26545355","Superman":"tt5950044","Peacemaker (Saison 2)":"tt13146488",
  "Supergirl":"tt8814476","Clayface":"tt34890576","Lanterns":"tt26545992",
  "Superman: Man of Tomorrow":"tt37833661","Man of Steel":"tt0770828","Batman v Superman : L'Aube de la Justice":"tt2975590",
  "Suicide Squad":"tt1386697","Wonder Woman":"tt0451279","Justice League":"tt0974015",
  "Aquaman":"tt1477834","Shazam!":"tt0448115","Birds of Prey":"tt7713068",
  "Wonder Woman 1984":"tt7126948","The Suicide Squad":"tt6334354","Black Adam":"tt6443346",
  "Shazam! La Rage des Dieux":"tt10151854","The Flash":"tt0439572","Blue Beetle":"tt9362930",
  "Aquaman et le Royaume perdu":"tt9663764","Joker":"tt7286456","The Batman":"tt1877830",
  "Joker: Folie à Deux":"tt11315808","The Batman – Part II":"tt19850008",
  /* Conjuring */
  "La Nonne":"tt5814060","Annabelle : La Création du mal":"tt5140878","La Nonne 2":"tt10160976",
  "Annabelle":"tt3322940","Conjuring : Les Dossiers Warren":"tt1457767","Annabelle : La Maison du mal":"tt8350360",
  "La Malédiction de la Dame blanche":"tt4913966","Conjuring 2 : Le Cas Enfield":"tt3065204","Conjuring : Sous l'emprise du Diable":"tt7069210",
  "Conjuring : Les Derniers Rites":"tt22898462",
  /* Fast & Furious */
  "Fast and Furious 1":"tt0232500","Fast and Furious 2":"tt0322259","Fast and Furious 4":"tt1013752",
  "Fast and Furious 5":"tt1596343","Fast and Furious 6":"tt1905041","Fast and Furious 3":"tt0463985",
  "Fast and Furious 7":"tt2820852","Fast and Furious 8":"tt4630562","Fast and Furious 9":"tt5433138",
  "Fast and Furious 10":"tt5433140","Hobbs & Shaw":"tt6806448",
  /* Mission: Impossible */
  "Mission: Impossible":"tt0117060","Mission: Impossible 2":"tt0120755","Mission: Impossible III":"tt0317919",
  "Mission: Impossible – Protocole fantôme":"tt1229238","Mission: Impossible – Rogue Nation":"tt2381249","Mission: Impossible – Fallout":"tt4912910",
  "Mission: Impossible – Dead Reckoning":"tt9603212","Mission: Impossible – The Final Reckoning":"tt9603208",
  /* Alien / Predator */
  "Prey":"tt11866324","Predator: Killer of Killers":"tt36463894","Predator":"tt0093773",
  "Predator 2":"tt0100403","Predators":"tt1424381","The Predator":"tt3829266",
  "Predator: Badlands":"tt31227572","Alien vs. Predator":"tt0370263","Aliens vs. Predator: Requiem":"tt0758730",
  "Prometheus":"tt1446714","Alien: Covenant":"tt2316204","Alien: Earth":"tt13623632",
  "Alien":"tt0078748","Alien: Romulus":"tt18412256","Aliens":"tt0090605",
  "Alien 3":"tt0103644","Alien Resurrection":"tt0118583",
  /* Scream */
  "Scream|1996":"tt0117571","Scream 2":"tt0120082","Scream 3":"tt0134084",
  "Scream 4":"tt1262416","Scream|2022":"tt11245972","Scream VI":"tt17663992",
  "Scream 7":"tt27047903",
  /* Rocky / Creed */
  "Rocky":"tt0075148","Rocky II":"tt0079817","Rocky III":"tt0084602",
  "Rocky IV":"tt0089927","Rocky V":"tt0100507","Rocky Balboa":"tt0479143",
  "Creed":"tt3076658","Creed II":"tt6343314","Creed III":"tt11145118",
  "Creed IV":"tt30060782",
  /* Pirates des Caraïbes */
  "La Malédiction du Black Pearl":"tt0325980","Le Secret du coffre maudit":"tt0383574","Jusqu'au bout du monde":"tt0449088",
  "La Fontaine de Jouvence":"tt1298650","La Vengeance de Salazar":"tt1790809",
  /* Terminator */
  "Terminator":"tt0088247","Terminator 2 : Le Jugement dernier":"tt0103064","Terminator 3 : Le Soulèvement des machines":"tt0181852",
  "Terminator Renaissance":"tt0438488","Terminator Genisys":"tt1340138","Terminator : Dark Fate":"tt6450804",
  "Terminator Zero":"tt14153236",
  /* La Planète des Singes */
  "La Planète des singes|1968":"tt0063442","Le Secret de la planète des singes":"tt0065462","Les Évadés de la planète des singes":"tt0067065",
  "La Conquête de la planète des singes":"tt0068408","La Bataille de la planète des singes":"tt0069768","La Planète des singes|2001":"tt0133152",
  "Les Origines":"tt1318514","L'Affrontement":"tt2103281","Suprématie":"tt3450958",
  "Le Nouveau Royaume":"tt11389872",
  /* Transformers */
  "Transformers":"tt0418279","Transformers 2 : La Revanche":"tt1055369","Transformers 3 : La Face cachée de la Lune":"tt1399103",
  "Transformers : L'Âge de l'extinction":"tt2109248","Transformers : The Last Knight":"tt3371366","Bumblebee":"tt4701182",
  "Transformers : Rise of the Beasts":"tt5090568","Transformers One":"tt8864596",
  /* Dune */
  "Dune|2021":"tt1160419","Dune : Deuxième Partie":"tt15239678","Dune : Troisième Partie":"tt31378509",
  "Dune: Prophecy":"tt10466872","Dune|1984":"tt0087182",
  /* Indiana Jones */
  "Indiana Jones et le Temple maudit":"tt0087469","Les Aventuriers de l'arche perdue":"tt0082971","Indiana Jones et la Dernière Croisade":"tt0097576",
  "Indiana Jones et le Royaume du crâne de cristal":"tt0367882","Indiana Jones et le Cadran de la destinée":"tt1462764",
  /* Hunger Games */
  "La Ballade du serpent et de l'oiseau chanteur":"tt10545296","Sunrise on the Reaping":"tt32558705","Hunger Games":"tt1392170",
  "Hunger Games : L'Embrasement":"tt1951264","Hunger Games : La Révolte, partie 1":"tt1951265","Hunger Games : La Révolte, partie 2":"tt1951266",
  /* Twilight */
  "Twilight, chapitre 1 : Fascination":"tt1099212","Twilight, chapitre 2 : Tentation":"tt1259571","Twilight, chapitre 3 : Hésitation":"tt1325004",
  "Twilight, chapitre 4 : Révélation, partie 1":"tt1324999","Twilight, chapitre 4 : Révélation, partie 2":"tt1673434",
  /* Saw */
  "Saw":"tt0387564","Saw 2":"tt0432348","Saw 3":"tt0489270",
  "Saw 4":"tt0890870","Saw 5":"tt1132626","Saw 6":"tt1233227",
  "Saw 3D : Chapitre final":"tt1477076","Jigsaw":"tt3348730","Spiral : L'Héritage de Saw":"tt10342730",
  "Saw X":"tt21807222",
  /* Matrix */
  "Matrix":"tt0133093","Matrix Reloaded":"tt0234215","Matrix Revolutions":"tt0242653",
  "Animatrix":"tt0328832","Matrix Resurrections":"tt10838180",
  /* Star Trek */
  "Star Trek, le film":"tt0079945","Star Trek II : La Colère de Khan":"tt0084726","Star Trek III : À la recherche de Spock":"tt0088170",
  "Star Trek IV : Retour sur Terre":"tt0092007","Star Trek V : L'Ultime Frontière":"tt0098382","Star Trek VI : Terre inconnue":"tt0102975",
  "Star Trek : Générations":"tt0111280","Star Trek : Premier Contact":"tt0117731","Star Trek : Insurrection":"tt0120844",
  "Star Trek : Nemesis":"tt0253754","Star Trek":"tt0796366","Star Trek Into Darkness":"tt1408101",
  "Star Trek Sans limites":"tt2660888",
  /* American Pie */
  "American Pie":"tt0163651","American Pie 2":"tt0252866","American Pie : Marions-les !":"tt0328828",
  "American Pie : Les Retrouvailles":"tt1605630","American Pie présente : No Limit !":"tt0436058","American Pie présente : Campus en folie":"tt0808146",
  "American Pie présente : Beta House":"tt0974959","American Pie présente : Les Sex Commandements":"tt1407050","American Pie présente : Girls' Rules":"tt11771594",
  /* Astérix et Obélix */
  "Astérix et Obélix contre César":"tt0133385","Astérix & Obélix : Mission Cléopâtre":"tt0250223","Astérix aux Jeux olympiques":"tt0463872",
  "Astérix et Obélix : Au service de Sa Majesté":"tt1597522","Astérix et Obélix : L'Empire du Milieu":"tt11210390","Astérix le Gaulois":"tt0061369",
  "Astérix et Cléopâtre":"tt0062687","Les Douze Travaux d'Astérix":"tt0072901","Astérix et la Surprise de César":"tt0088748",
  "Astérix chez les Bretons":"tt0090667","Astérix et le Coup du menhir":"tt0096842","Astérix et les Indiens":"tt0109162",
  "Astérix et les Vikings":"tt0371552","Astérix : Le Domaine des dieux":"tt3759416","Astérix : Le Secret de la potion magique":"tt8001346",
  "Astérix et Obélix : Le Combat des chefs":"tt14164922",
  /* Taxi */
  "Taxi":"tt0152930","Taxi 2":"tt0183869","Taxi 3":"tt0295721",
  "Taxi 4":"tt0804540","Taxi 5":"tt7238392",
};

/* ============ CATÉGORIES ============ */
/* Regroupe les univers par genre pour filtrer la navbar. « all » = tout afficher. */
const CATEGORIES = [
  {id:"all", name:"Tous"},
  {id:"heros", name:"Super-héros", ids:["marvel","dc"]},
  {id:"scifi", name:"Science-fiction", ids:["starwars","startrek","matrix","terminator","alien","dune","apes","transformers"]},
  {id:"aventure", name:"Fantastique & Aventure", ids:["lotr","harrypotter","pirates","indiana","jurassic","monsterverse","hungergames","twilight"]},
  {id:"action", name:"Action", ids:["jamesbond","mission","fastfurious","rocky","taxi"]},
  {id:"horreur", name:"Horreur", ids:["conjuring","scream","saw"]},
  {id:"comedie", name:"Comédie", ids:["americanpie","asterix"]},
];

/* ============ UNIVERSES ============ */
const UNIVERSES = [
  {
    id:"marvel", name:"Marvel", color:"#e23636", releaseOrder:true,
    subtitle:'Le MCU dans l\'ordre de l\'histoire, puis les sagas bonus (X-Men, Sony, Spider-Man, Defenders) · Objectif : <b>Avengers : Doomsday</b> (déc. 2026)',
    countdown:{label:"Sortie Doomsday", date:"2026-12-18"},
    footer:'« Frise chronologique » = ordre des événements dans l\'histoire, pas l\'ordre de sortie au cinéma.',
    data:[
      {saga:"SAGA DE L'INFINI — Origines", group:"MCU", desc:"Le début de tout. Indispensable.", items:[
        {t:"Captain America: First Avenger", s:"Steve Rogers pendant la 2ᵈᵉ Guerre mondiale", era:"1943-45", key:true},
        {t:"Captain Marvel", s:"Carol Danvers, avant les Avengers", era:"1995", key:true},
        {t:"Iron Man", s:"La naissance du MCU", era:"2010", key:true},
        {t:"Iron Man 2", era:"2011"},
        {t:"L'Incroyable Hulk", s:"Le film le plus optionnel de la Phase 1", era:"2011"},
        {t:"Thor", era:"2011", key:true},
        {t:"Avengers", s:"La première réunion", era:"2012", key:true},
      ]},
      {saga:"SAGA DE L'INFINI — Phase 2 & 3", group:"MCU", desc:"Montée en puissance vers Thanos.", items:[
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
      {saga:"SAGA DU MULTIVERS — La route vers Doomsday", group:"MCU", desc:"Films et séries Disney+ mêlés dans l'ordre de l'histoire. Le plus important pour préparer les nouveaux films.", items:[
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
        {t:"Spider-Man: Brand New Day", s:"après No Way Home · au cinéma en juillet 2026", era:"2027", key:true, doom:true},
      ]},
      {saga:"BONUS — Les X-Men (films Fox, hors MCU)", group:"X-Men (Fox)", desc:"La saga Fox des mutants (films X-Men, Wolverine et Deadpool), classée dans l'ordre de l'histoire — l'année où se déroule chaque film. La chronologie Fox est célèbre pour ses paradoxes (Days of Future Past réécrit la suite). Le casting historique revient dans Doomsday (Patrick Stewart, Ian McKellen, Hugh Jackman…).", items:[
        {t:"X-Men: Le Commencement", s:"First Class — la crise de Cuba, l'amitié Xavier / Magneto", era:"1962", type:"film"},
        {t:"X-Men: Days of Future Past", s:"1973 (et un futur dévasté en 2023) : le point de bascule de la saga", era:"1973", type:"film"},
        {t:"X-Men Origins: Wolverine", s:"les origines de Logan et de Weapon X", era:"1979", type:"film"},
        {t:"X-Men: Apocalypse", s:"En Sabah Nur, le premier mutant", era:"1983", type:"film"},
        {t:"X-Men: Dark Phoenix", s:"Jean Grey et la Force du Phénix", era:"1992", type:"film"},
        {t:"X-Men", s:"Xavier, Magneto, Mystique, Cyclope", era:"2000", type:"film"},
        {t:"X2: X-Men United", s:"introduit Diablo (Nightcrawler)", era:"2003", type:"film"},
        {t:"X-Men : L'Affrontement final", s:"The Last Stand — le remède anti-mutant", era:"2006", type:"film"},
        {t:"Wolverine : Le Combat de l'immortel", s:"The Wolverine — au Japon, après la trilogie", era:"2013", type:"film"},
        {t:"Deadpool", s:"le mercenaire déjanté — R", era:"2016", type:"film"},
        {t:"Deadpool 2", s:"avec Cable et la X-Force — R", era:"2018", type:"film"},
        {t:"Les Nouveaux Mutants", s:"les jeunes mutants façon film d'horreur", era:"présent", type:"film"},
        {t:"Logan", s:"la fin d'une ère, un adieu bouleversant", era:"2029", type:"film"},
      ]},
      {saga:"BONUS — L'univers Sony (hors MCU)", group:"Sony", desc:"Les films Sony autour des personnages Spider-Man, sans lien direct avec le MCU. Ordre de sortie.", items:[
        {t:"Venom", s:"Eddie Brock et le symbiote", era:"2018", type:"film"},
        {t:"Venom: Let There Be Carnage", s:"face à Carnage", era:"2021", type:"film"},
        {t:"Morbius", s:"le vampire vivant", era:"2022", type:"film"},
        {t:"Madame Web", s:"la voyante du Spider-univers", era:"2024", type:"film"},
        {t:"Venom: The Last Dance", s:"le dernier acte d'Eddie & Venom", era:"2024", type:"film"},
        {t:"Kraven the Hunter", s:"le chasseur, en R-rated", era:"2024", type:"film"},
      ]},
      {saga:"SPIDER-MAN — La trilogie de Sam Raimi (hors MCU)", group:"Spider-Man (hors MCU)", desc:"Le Spider-Man de Tobey Maguire.", items:[
        {t:"Spider-Man", s:"Le film fondateur (2002)", era:"2002", type:"film"},
        {t:"Spider-Man 2", era:"2004", type:"film"},
        {t:"Spider-Man 3", era:"2007", type:"film"},
      ]},
      {saga:"THE AMAZING SPIDER-MAN (hors MCU)", group:"Spider-Man (hors MCU)", desc:"Le Spider-Man d'Andrew Garfield.", items:[
        {t:"The Amazing Spider-Man", era:"2012", type:"film"},
        {t:"The Amazing Spider-Man : Le Destin d'un héros", era:"2014", type:"film"},
      ]},
      {saga:"SPIDER-VERSE (animation)", group:"Spider-Man (hors MCU)", desc:"Le multivers animé de Miles Morales.", items:[
        {t:"Spider-Man : New Generation", s:"Into the Spider-Verse", era:"2018", type:"anime"},
        {t:"Spider-Man : Across the Spider-Verse", era:"2023", type:"anime"},
        {t:"Spider-Man : Beyond the Spider-Verse", s:"À venir au cinéma", era:"à venir", type:"anime"},
      ]},
      {saga:"LA SAGA DES DEFENDERS — séries Netflix (canon MCU)", group:"Netflix — Defenders", desc:"Les séries Marvel « street-level » de Netflix (2015-2019). D'abord à part, elles sont désormais officiellement intégrées à la chronologie du MCU (confirmé par Marvel Studios) : Daredevil se poursuit dans Daredevil: Born Again. Aujourd'hui sur Disney+.", items:[
        {t:"Daredevil (Netflix)", s:"Matt Murdock, l'homme sans peur — 3 saisons", era:"2015-2018", type:"serie"},
        {t:"Jessica Jones", s:"détective privée aux super-pouvoirs — 3 saisons", era:"2015-2019", type:"serie"},
        {t:"Luke Cage", s:"le héros incassable de Harlem — 2 saisons", era:"2016-2018", type:"serie"},
        {t:"Iron Fist", s:"Danny Rand, le poing de fer — 2 saisons", era:"2017-2018", type:"serie"},
        {t:"The Defenders", s:"les quatre héros réunis — mini-série", era:"2017", type:"serie"},
        {t:"The Punisher", s:"Frank Castle — 2 saisons", era:"2017-2019", type:"serie"},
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
    id:"jurassic", name:"Jurassic Park", color:"#c4161c",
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
  {
    id:"fastfurious", name:"Fast & Furious", color:"#cbd1da",
    subtitle:'Ordre chronologique interne (Tokyo Drift se replace tard) · Dernier chapitre : <b>Fast Forever</b> (mars 2028)',
    countdown:{label:"Sortie Fast Forever", date:"2028-03-17"},
    footer:'La saga se regarde presque dans l\'ordre de sortie, à une exception près : <i>Tokyo Drift</i> (2006) se déroule en réalité bien plus tard, après <i>Fast & Furious 6</i>, à cause de l\'arc de Han. Le spin-off <i>Hobbs & Shaw</i> se déroule en parallèle.',
    data:[
      {saga:"LES ORIGINES — Courses de rue", desc:"Los Angeles, Miami : l'asphalte et les quarts de mile.", items:[
        {t:"Fast and Furious 1", s:"The Fast and the Furious (2001)", era:"2001", type:"film", key:true},
        {t:"Fast and Furious 2", s:"2 Fast 2 Furious (2003) · Brian à Miami", era:"2003", type:"film"},
      ]},
      {saga:"LA FAMILLE TORETTO — Les braquages", desc:"Dom, Brian et l'équipe passent au grand banditisme.", items:[
        {t:"Fast and Furious 4", s:"Fast & Furious (2009) · réunion de l'équipe d'origine", era:"2009", type:"film", key:true},
        {t:"Fast and Furious 5", s:"Fast Five (2011) · le braquage de Rio", era:"2011", type:"film", key:true},
        {t:"Fast and Furious 6", s:"face à Owen Shaw (2013)", era:"2013", type:"film", key:true},
      ]},
      {saga:"L'ARC DE HAN — Tokyo & au-delà", desc:"Tokyo Drift se replace ici dans la chronologie interne.", items:[
        {t:"Fast and Furious 3", s:"Tokyo Drift (2006) · se déroule après le 6 (arc de Han)", era:"après 2013", type:"film"},
        {t:"Fast and Furious 7", s:"Furious 7 (2015) · l'adieu à Brian", era:"2015", type:"film", key:true},
      ]},
      {saga:"LA SAGA MONDIALE", desc:"Menaces planétaires et cyberterrorisme.", items:[
        {t:"Fast and Furious 8", s:"The Fate of the Furious (2017)", era:"2017", type:"film"},
        {t:"Fast and Furious 9", s:"F9 (2021)", era:"2021", type:"film"},
        {t:"Fast and Furious 10", s:"Fast X (2023) · l'arrivée de Dante Reyes", era:"2023", type:"film", key:true},
      ]},
      {saga:"SPIN-OFF", desc:"Une aventure parallèle, hors de la saga principale.", items:[
        {t:"Hobbs & Shaw", s:"Luke Hobbs & Deckard Shaw (2019)", era:"2019", type:"film"},
      ]},
      {saga:"À VENIR — Au cinéma", desc:"La conclusion de la saga.", items:[
        {t:"Fast and Furious 11", s:"Fast Forever · le film final (mars 2028)", era:"2028", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"mission", name:"Mission: Impossible", color:"#e4322b",
    subtitle:'Ordre chronologique (proche de l\'ordre de sortie) · Conclusion : <b>The Final Reckoning</b> (2025)',
    countdown:{label:"Statut de la saga", date:null, note:"The Final Reckoning (2025) — la mission finale 💥"},
    footer:'Les <i>Mission: Impossible</i> se suivent dans l\'ordre de sortie. Les deux derniers volets (<i>Dead Reckoning</i> et <i>The Final Reckoning</i>) forment un seul grand récit en deux parties.',
    data:[
      {saga:"LES PREMIÈRES MISSIONS", desc:"Ethan Hunt et l'IMF, du thriller d'espionnage à l'action pure.", items:[
        {t:"Mission: Impossible", s:"le film d'origine (Brian De Palma)", era:"1996", type:"film", key:true},
        {t:"Mission: Impossible 2", s:"réalisé par John Woo", era:"2000", type:"film"},
        {t:"Mission: Impossible III", s:"première réalisation de J.J. Abrams", era:"2006", type:"film", key:true},
      ]},
      {saga:"L'ÈRE DES CASCADES RÉELLES", desc:"L'IMF moderne et les cascades légendaires de Tom Cruise.", items:[
        {t:"Mission: Impossible – Protocole fantôme", s:"la tour Burj Khalifa", era:"2011", type:"film", key:true},
        {t:"Mission: Impossible – Rogue Nation", s:"le Syndicat", era:"2015", type:"film"},
        {t:"Mission: Impossible – Fallout", s:"un sommet de la saga", era:"2018", type:"film", key:true},
      ]},
      {saga:"LE DERNIER ARC — L'Entité", desc:"Un récit final en deux parties face à une IA hostile.", items:[
        {t:"Mission: Impossible – Dead Reckoning", s:"Partie 1", era:"2023", type:"film", key:true},
        {t:"Mission: Impossible – The Final Reckoning", s:"la mission finale d'Ethan Hunt", era:"2025", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"alien", name:"Alien / Predator", color:"#5bbf3a",
    subtitle:'Deux chronologies internes distinctes (Predator & Alien) + les crossovers · Saga en expansion',
    countdown:{label:"Statut de la saga", date:null, note:"Predator: Badlands (2025) & série Alien: Earth 👽"},
    footer:'Trois continuités : la timeline <b>Predator</b> (les Yautja) et la timeline <b>Alien</b> (le Xénomorphe) se lisent chacune dans l\'ordre interne, tandis que les <i>Alien vs. Predator</i> forment une continuité de crossover à part.',
    data:[
      {saga:"LA TIMELINE PREDATOR (Yautja)", desc:"Les chasseurs Yautja à travers les siècles, par année où se déroulent les films.", items:[
        {t:"Prey", s:"une Comanche face au Predator, en 1719", era:"1719", type:"film", key:true},
        {t:"Predator: Killer of Killers", s:"anthologie animée (Vikings, samouraïs, WWII)", era:"anthologie", type:"anime"},
        {t:"Predator", s:"la jungle, Dutch face au chasseur (1987)", era:"1987", type:"film", key:true},
        {t:"Predator 2", s:"Los Angeles", era:"1997", type:"film"},
        {t:"Predators", s:"une planète-réserve de chasse", era:"~2010", type:"film"},
        {t:"The Predator", era:"2018", type:"film"},
        {t:"Predator: Badlands", s:"un jeune Yautja sur une planète lointaine (2025)", era:"futur", type:"film", key:true},
      ]},
      {saga:"LES CROSSOVERS ALIEN VS. PREDATOR", desc:"Une continuité de crossover séparée, sur Terre au début des années 2000.", items:[
        {t:"Alien vs. Predator", era:"2004", type:"film"},
        {t:"Aliens vs. Predator: Requiem", era:"2004", type:"film"},
      ]},
      {saga:"LA TIMELINE ALIEN (Xénomorphe)", desc:"L'ère des Ingénieurs, de Weyland-Yutani et du Xénomorphe, dans l'ordre interne.", items:[
        {t:"Prometheus", s:"aux origines de la vie et des Ingénieurs", era:"2093", type:"film", key:true},
        {t:"Alien: Covenant", s:"David et la création du Xénomorphe", era:"2104", type:"film"},
        {t:"Alien: Earth", s:"série · les Xénomorphes arrivent sur Terre", era:"2120", type:"serie", key:true},
        {t:"Alien", s:"le film d'origine (Ridley Scott, 1979)", era:"2122", type:"film", key:true},
        {t:"Alien: Romulus", s:"entre Alien et Aliens", era:"2142", type:"film", key:true},
        {t:"Aliens", s:"James Cameron passe à l'action", era:"2179", type:"film", key:true},
        {t:"Alien 3", era:"2179", type:"film"},
        {t:"Alien Resurrection", era:"2381", type:"film"},
      ]},
    ],
  },
  {
    id:"scream", name:"Scream", color:"#cc2027",
    subtitle:'Ordre chronologique (= ordre de sortie) · Dernier film : <b>Scream 7</b> (2026)',
    countdown:{label:"Statut de la saga", date:null, note:"Scream 7 (2026) — dernier film sorti 🔪"},
    footer:'Les <i>Scream</i> forment un récit continu : ils se regardent dans l\'ordre de sortie. Chaque film démasque un nouveau tueur derrière le masque de Ghostface.',
    data:[
      {saga:"LA TRILOGIE DE WES CRAVEN", desc:"Woodsboro et Sidney Prescott, sous l'œil du maître de l'horreur.", items:[
        {t:"Scream", s:"le classique méta de 1996", era:"1996", type:"film", key:true},
        {t:"Scream 2", era:"1997", type:"film"},
        {t:"Scream 3", era:"2000", type:"film"},
      ]},
      {saga:"LE RENOUVEAU", desc:"Le retour de la saga, entre legacy et nouvelle génération.", items:[
        {t:"Scream 4", s:"le dernier film de Wes Craven", era:"2011", type:"film"},
        {t:"Scream", s:"le « requel » de 2022", era:"2022", type:"film", key:true},
        {t:"Scream VI", s:"Ghostface à New York", era:"2023", type:"film"},
      ]},
      {saga:"LE DERNIER FILM", desc:"Le chapitre le plus récent du masque.", items:[
        {t:"Scream 7", s:"le retour de Sidney Prescott · sorti en fév. 2026", era:"2026", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"rocky", name:"Rocky / Creed", color:"#e8eaef",
    subtitle:'Ordre chronologique (= ordre de sortie) · À venir : <b>Creed IV</b>',
    countdown:{label:"Statut de la saga", date:null, note:"Creed IV en développement 🥊"},
    footer:'La saga se déroule dans l\'ordre de sortie : les six <i>Rocky</i> suivent Rocky Balboa, puis les <i>Creed</i> passent le relais à Adonis Creed, fils d\'Apollo.',
    data:[
      {saga:"LA SAGA ROCKY BALBOA", desc:"L'ascension de l'Étalon italien, de Philadelphie aux sommets.", items:[
        {t:"Rocky", s:"l'Oscar du meilleur film (1976)", era:"1976", type:"film", key:true},
        {t:"Rocky II", era:"1979", type:"film"},
        {t:"Rocky III", s:"face à Clubber Lang", era:"1982", type:"film"},
        {t:"Rocky IV", s:"Rocky contre Ivan Drago", era:"1985", type:"film", key:true},
        {t:"Rocky V", era:"1990", type:"film"},
        {t:"Rocky Balboa", s:"le dernier combat de Rocky", era:"2006", type:"film"},
      ]},
      {saga:"LA SAGA CREED", desc:"Adonis Creed, fils d'Apollo, entraîné par Rocky.", items:[
        {t:"Creed", s:"l'héritage de Rocky Balboa", era:"2015", type:"film", key:true},
        {t:"Creed II", s:"le fils de Drago", era:"2018", type:"film", key:true},
        {t:"Creed III", s:"Michael B. Jordan réalise", era:"2023", type:"film"},
      ]},
      {saga:"À VENIR", desc:"La suite de l'univers.", items:[
        {t:"Creed IV", s:"en développement", era:"à venir", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"pirates", name:"Pirates des Caraïbes", color:"#c8a24a",
    subtitle:'Ordre chronologique (= ordre de sortie) · Reboot en développement',
    countdown:{label:"Statut de la saga", date:null, note:"La Vengeance de Salazar (2017) · reboot en développement 🏴‍☠️"},
    footer:'Les cinq films se suivent dans l\'ordre de sortie, autour du capitaine Jack Sparrow. Un sixième film (reboot) est en développement.',
    data:[
      {saga:"LA TRILOGIE ORIGINALE", desc:"Jack Sparrow, Will Turner et Elizabeth Swann face à la malédiction.", items:[
        {t:"La Malédiction du Black Pearl", s:"le film fondateur (2003)", era:"2003", type:"film", key:true},
        {t:"Le Secret du coffre maudit", s:"Davy Jones", era:"2006", type:"film", key:true},
        {t:"Jusqu'au bout du monde", s:"la guerre des pirates", era:"2007", type:"film"},
      ]},
      {saga:"L'ÈRE DE LA FONTAINE DE JOUVENCE", desc:"Un nouveau départ avec Barbe Noire.", items:[
        {t:"La Fontaine de Jouvence", s:"On Stranger Tides", era:"2011", type:"film"},
      ]},
      {saga:"LE DERNIER CHAPITRE", desc:"Le retour d'un vieil ennemi.", items:[
        {t:"La Vengeance de Salazar", s:"Dead Men Tell No Tales (2017)", era:"2017", type:"film", key:true},
      ]},
      {saga:"À VENIR", desc:"L'avenir de la saga.", items:[
        {t:"Pirates des Caraïbes 6", s:"reboot en développement", era:"à venir", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"terminator", name:"Terminator", color:"#c1272d",
    subtitle:'Chronologie éclatée (voyages temporels) · Dernier film : <b>Dark Fate</b> (2019)',
    countdown:{label:"Statut de la saga", date:null, note:"Terminator Zero (2024) — la saga continue en animation 🤖"},
    footer:'À cause des voyages dans le temps, la saga se divise en <b>plusieurs timelines</b> : <i>Dark Fate</i> est une suite directe de <i>T2</i> qui ignore les épisodes 3, Renaissance et Genisys. On les regarde généralement dans l\'ordre de sortie.',
    data:[
      {saga:"LA TIMELINE ORIGINALE", desc:"Les deux classiques de James Cameron, le cœur de la saga.", items:[
        {t:"Terminator", s:"The Terminator (1984)", era:"1984", type:"film", key:true},
        {t:"Terminator 2 : Le Jugement dernier", s:"un sommet du cinéma d'action", era:"1991", type:"film", key:true},
      ]},
      {saga:"LES SUITES ALTERNATIVES", desc:"Trois suites explorant des futurs différents.", items:[
        {t:"Terminator 3 : Le Soulèvement des machines", era:"2003", type:"film"},
        {t:"Terminator Renaissance", s:"Salvation · la guerre future", era:"2009", type:"film"},
        {t:"Terminator Genisys", s:"réécrit la timeline d'origine", era:"2015", type:"film"},
      ]},
      {saga:"LA SUITE DIRECTE DE T2", desc:"Un reboot qui repart juste après Le Jugement dernier.", items:[
        {t:"Terminator : Dark Fate", s:"Sarah Connor de retour", era:"2019", type:"film", key:true},
      ]},
      {saga:"EN ANIMATION", desc:"La saga se prolonge sur petit écran.", items:[
        {t:"Terminator Zero", s:"série animée Netflix", era:"2024", type:"anime", key:true},
      ]},
    ],
  },
  {
    id:"apes", name:"La Planète des Singes", color:"#5b8c46",
    subtitle:'Deux continuités distinctes · Dernier film : <b>Le Nouveau Royaume</b> (2024)',
    countdown:{label:"Statut de la saga", date:null, note:"Le Nouveau Royaume (2024) — suite en développement 🦍"},
    footer:'Deux continuités séparées : la <b>série originale</b> (1968-1973, avec sa fameuse boucle temporelle) et la <b>saga reboot</b> (depuis 2011) centrée sur le singe César puis son héritage. Le remake de Tim Burton (2001) est indépendant.',
    data:[
      {saga:"LA SÉRIE ORIGINALE (1968-1973)", desc:"Les classiques, de la découverte de la planète à la boucle temporelle.", items:[
        {t:"La Planète des singes", s:"le classique de 1968", era:"1968", type:"film", key:true},
        {t:"Le Secret de la planète des singes", era:"1970", type:"film"},
        {t:"Les Évadés de la planète des singes", era:"1971", type:"film"},
        {t:"La Conquête de la planète des singes", era:"1972", type:"film"},
        {t:"La Bataille de la planète des singes", era:"1973", type:"film"},
      ]},
      {saga:"LE REMAKE INDÉPENDANT", desc:"Une relecture à part, par Tim Burton.", items:[
        {t:"La Planète des singes", s:"remake de Tim Burton", era:"2001", type:"film"},
      ]},
      {saga:"LA SAGA REBOOT (César)", desc:"Les origines de l'intelligence des singes et la chute des humains.", items:[
        {t:"Les Origines", s:"Rise of the Planet of the Apes", era:"2011", type:"film", key:true},
        {t:"L'Affrontement", s:"Dawn of the Planet of the Apes", era:"2014", type:"film", key:true},
        {t:"Suprématie", s:"War for the Planet of the Apes", era:"2017", type:"film", key:true},
        {t:"Le Nouveau Royaume", s:"Kingdom · des générations après César", era:"2024", type:"film", key:true},
      ]},
      {saga:"À VENIR", desc:"La suite de la nouvelle saga.", items:[
        {t:"La Planète des singes (suite)", s:"suite du Nouveau Royaume, en développement", era:"à venir", type:"film"},
      ]},
    ],
  },
  {
    id:"transformers", name:"Transformers", color:"#aeb6c2",
    subtitle:'Films live-action + animation · Dernier film : <b>Rise of the Beasts</b> (2023)',
    countdown:{label:"Statut de la saga", date:null, note:"Transformers One (2024) · suites en développement 🤖"},
    footer:'La pentalogie de Michael Bay forme le cœur live-action. Côté chronologie interne, <i>Bumblebee</i> (1987) et <i>Rise of the Beasts</i> (1994) sont des préquels, et <i>Transformers One</i> raconte les origines d\'Optimus Prime et Megatron sur Cybertron.',
    data:[
      {saga:"LA SAGA DE MICHAEL BAY", desc:"Autobots et Decepticons débarquent sur Terre.", items:[
        {t:"Transformers", s:"le film d'origine (2007)", era:"2007", type:"film", key:true},
        {t:"Transformers 2 : La Revanche", era:"2009", type:"film"},
        {t:"Transformers 3 : La Face cachée de la Lune", era:"2011", type:"film"},
        {t:"Transformers : L'Âge de l'extinction", era:"2014", type:"film"},
        {t:"Transformers : The Last Knight", era:"2017", type:"film"},
      ]},
      {saga:"LE NOUVEAU DÉPART", desc:"Un ton plus léger et des préquels.", items:[
        {t:"Bumblebee", s:"préquel · se déroule en 1987", era:"1987", type:"film", key:true},
        {t:"Transformers : Rise of the Beasts", s:"se déroule en 1994 · les Maximals", era:"1994", type:"film", key:true},
      ]},
      {saga:"EN ANIMATION (Cybertron)", desc:"Aux origines, sur la planète des robots.", items:[
        {t:"Transformers One", s:"animé · Optimus & Megatron avant la guerre", era:"2024", type:"anime", key:true},
      ]},
    ],
  },
  {
    id:"dune", name:"Dune", color:"#cf7f33",
    subtitle:'La saga d\'Arrakis · Prochain film : <b>Dune : Troisième Partie</b> (déc. 2026)',
    countdown:{label:"Sortie Dune 3", date:"2026-12-18"},
    footer:'La saga de Denis Villeneuve adapte le roman de Frank Herbert en trois parties. La série <i>Prophecy</i> se déroule ~10 000 ans avant Paul Atréides, et le film de David Lynch (1984) est une adaptation indépendante.',
    data:[
      {saga:"LA SAGA DENIS VILLENEUVE", desc:"L'ascension de Paul Atréides sur la planète des sables.", items:[
        {t:"Dune", s:"Première Partie (2021)", era:"2021", type:"film", key:true},
        {t:"Dune : Deuxième Partie", s:"la guerre pour Arrakis", era:"2024", type:"film", key:true},
        {t:"Dune : Troisième Partie", s:"Messiah · au cinéma en décembre 2026", era:"2026", type:"film", key:true},
      ]},
      {saga:"LA SÉRIE — Le Bene Gesserit", desc:"Bien avant Paul, les origines de la sororité.", items:[
        {t:"Dune: Prophecy", s:"série · ~10 000 ans avant Dune", era:"série", type:"serie", key:true},
      ]},
      {saga:"L'ADAPTATION CLASSIQUE", desc:"La version culte des années 80.", items:[
        {t:"Dune", s:"le film de David Lynch (1984)", era:"1984", type:"film"},
      ]},
    ],
  },
  {
    id:"indiana", name:"Indiana Jones", color:"#d9a02e",
    subtitle:'Ordre chronologique interne (Le Temple maudit est un préquel) · Dernier film : <b>Le Cadran de la destinée</b> (2023)',
    countdown:{label:"Statut de la saga", date:null, note:"Le Cadran de la destinée (2023) — dernière aventure 🎩"},
    footer:'Petite subtilité : <i>Le Temple maudit</i> (1935) se déroule <b>avant</b> <i>Les Aventuriers de l\'arche perdue</i> (1936) — c\'est un préquel. L\'ordre chronologique diffère donc de l\'ordre de sortie.',
    data:[
      {saga:"LES AVENTURES CLASSIQUES (années 1930)", desc:"Indy à son apogée, entre reliques et nazis.", items:[
        {t:"Indiana Jones et le Temple maudit", s:"préquel · se déroule en 1935", era:"1935", type:"film", key:true},
        {t:"Les Aventuriers de l'arche perdue", s:"le film d'origine (1981)", era:"1936", type:"film", key:true},
        {t:"Indiana Jones et la Dernière Croisade", s:"avec Sean Connery en père d'Indy", era:"1938", type:"film", key:true},
      ]},
      {saga:"L'ÈRE TARDIVE", desc:"Un Indiana Jones vieillissant, des années 50 aux années 60.", items:[
        {t:"Indiana Jones et le Royaume du crâne de cristal", era:"1957", type:"film"},
        {t:"Indiana Jones et le Cadran de la destinée", s:"la dernière aventure (2023)", era:"1969", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"hungergames", name:"Hunger Games", color:"#d4af37",
    subtitle:'Ordre chronologique (les préquels d\'abord) · Prochain film : <b>Sunrise on the Reaping</b> (nov. 2026)',
    countdown:{label:"Sortie Sunrise on the Reaping", date:"2026-11-20"},
    footer:'Les préquels se déroulent des décennies avant Katniss : <i>La Ballade du serpent et de l\'oiseau chanteur</i> (jeune Snow) puis <i>Sunrise on the Reaping</i> (les Jeux d\'Haymitch), avant la saga originale.',
    data:[
      {saga:"LES PRÉQUELS (avant Katniss)", desc:"Panem des générations avant la révolte.", items:[
        {t:"La Ballade du serpent et de l'oiseau chanteur", s:"la jeunesse de Coriolanus Snow", era:"an 10", type:"film", key:true},
        {t:"Sunrise on the Reaping", s:"les Jeux d'Haymitch · au cinéma nov. 2026", era:"an 50", type:"film", key:true},
      ]},
      {saga:"LA SAGA KATNISS", desc:"Katniss Everdeen, de tribut à symbole de la révolution.", items:[
        {t:"Hunger Games", s:"le film d'origine (2012)", era:"an 74", type:"film", key:true},
        {t:"Hunger Games : L'Embrasement", era:"an 75", type:"film", key:true},
        {t:"Hunger Games : La Révolte, partie 1", era:"an 75", type:"film"},
        {t:"Hunger Games : La Révolte, partie 2", s:"le final de la saga", era:"an 76", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"twilight", name:"Twilight", color:"#7a90ad",
    subtitle:'La saga Bella & Edward, dans l\'ordre · Saga complète (2008-2012)',
    countdown:{label:"Statut de la saga", date:null, note:"Saga complète (2008-2012) 🌙"},
    footer:'Les cinq films suivent Bella Swan, le vampire Edward Cullen et le loup-garou Jacob Black, dans l\'ordre de sortie.',
    data:[
      {saga:"LA SAGA DU CRÉPUSCULE", desc:"L'amour interdit entre une humaine et un vampire.", items:[
        {t:"Twilight, chapitre 1 : Fascination", s:"le film d'origine (2008)", era:"2008", type:"film", key:true},
        {t:"Twilight, chapitre 2 : Tentation", s:"New Moon", era:"2009", type:"film"},
        {t:"Twilight, chapitre 3 : Hésitation", s:"Eclipse", era:"2010", type:"film"},
        {t:"Twilight, chapitre 4 : Révélation, partie 1", era:"2011", type:"film"},
        {t:"Twilight, chapitre 4 : Révélation, partie 2", s:"le final de la saga", era:"2012", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"saw", name:"Saw", color:"#b0201a",
    subtitle:'Ordre de sortie (chronologie à tiroirs) · Dernier film : <b>Saw X</b> (2023)',
    countdown:{label:"Statut de la saga", date:null, note:"Saw X (2023) — le dernier piège en date 🩸"},
    footer:'La saga du tueur Jigsaw est célèbre pour sa chronologie à tiroirs (flashbacks, révélations). On la regarde dans l\'ordre de sortie ; <i>Saw X</i> se déroule en réalité entre <i>Saw</i> et <i>Saw II</i>.',
    data:[
      {saga:"LA SAGA JIGSAW (2004-2010)", desc:"John Kramer et ses pièges mortels, le run original.", items:[
        {t:"Saw", s:"le film d'origine (2004)", era:"2004", type:"film", key:true},
        {t:"Saw 2", era:"2005", type:"film"},
        {t:"Saw 3", era:"2006", type:"film"},
        {t:"Saw 4", era:"2007", type:"film"},
        {t:"Saw 5", era:"2008", type:"film"},
        {t:"Saw 6", era:"2009", type:"film"},
        {t:"Saw 3D : Chapitre final", era:"2010", type:"film"},
      ]},
      {saga:"LE RENOUVEAU", desc:"La saga renaît, entre spin-off et retour aux sources.", items:[
        {t:"Jigsaw", era:"2017", type:"film"},
        {t:"Spiral : L'Héritage de Saw", era:"2021", type:"film"},
        {t:"Saw X", s:"entre Saw et Saw II · le retour de John Kramer (2023)", era:"2023", type:"film", key:true},
      ]},
    ],
  },
  {
    id:"matrix", name:"Matrix", color:"#21c04a",
    subtitle:'La saga des Wachowski · Prochain film : <b>Matrix 5</b> (en développement)',
    countdown:{label:"Statut de la saga", date:null, note:"Matrix 5 en développement 💊"},
    footer:'La trilogie originale des Wachowski, prolongée par l\'anthologie animée <i>Animatrix</i>, puis <i>Resurrections</i>. Un cinquième film est en développement.',
    data:[
      {saga:"LA TRILOGIE ORIGINALE", desc:"Neo, l'Élu, et la guerre contre les machines.", items:[
        {t:"Matrix", s:"le film culte de 1999", era:"1999", type:"film", key:true},
        {t:"Matrix Reloaded", era:"2003", type:"film", key:true},
        {t:"Matrix Revolutions", s:"la conclusion de la trilogie", era:"2003", type:"film", key:true},
      ]},
      {saga:"L'ANTHOLOGIE ANIMÉE", desc:"Neuf courts d'animation qui étendent l'univers.", items:[
        {t:"Animatrix", s:"anthologie animée", era:"2003", type:"anime"},
      ]},
      {saga:"LE RETOUR", desc:"Le réveil de Neo, vingt ans après.", items:[
        {t:"Matrix Resurrections", era:"2021", type:"film", key:true},
      ]},
      {saga:"À VENIR", desc:"Un nouveau chapitre de la Matrice.", items:[
        {t:"Matrix 5", s:"en développement", era:"à venir", type:"film"},
      ]},
    ],
  },
  {
    id:"startrek", name:"Star Trek", color:"#2f5fd0",
    subtitle:'Les films, par ère d\'équipage · Nouveau film en développement',
    countdown:{label:"Statut de la saga", date:null, note:"Nouveau film Star Trek en développement 🖖"},
    footer:'La série de films couvre trois époques : l\'<b>équipage original</b> (Kirk & Spock), la <b>Nouvelle Génération</b> (Picard), et la <b>timeline Kelvin</b> rebootée (depuis 2009).',
    data:[
      {saga:"L'ÉQUIPAGE ORIGINAL (Kirk & Spock)", desc:"L'Enterprise et son équipage historique au cinéma.", items:[
        {t:"Star Trek, le film", era:"1979", type:"film", key:true},
        {t:"Star Trek II : La Colère de Khan", s:"un sommet de la saga", era:"1982", type:"film", key:true},
        {t:"Star Trek III : À la recherche de Spock", era:"1984", type:"film"},
        {t:"Star Trek IV : Retour sur Terre", era:"1986", type:"film"},
        {t:"Star Trek V : L'Ultime Frontière", era:"1989", type:"film"},
        {t:"Star Trek VI : Terre inconnue", era:"1991", type:"film"},
      ]},
      {saga:"LA NOUVELLE GÉNÉRATION (Picard)", desc:"L'équipage du capitaine Jean-Luc Picard.", items:[
        {t:"Star Trek : Générations", era:"1994", type:"film"},
        {t:"Star Trek : Premier Contact", s:"face aux Borgs", era:"1996", type:"film", key:true},
        {t:"Star Trek : Insurrection", era:"1998", type:"film"},
        {t:"Star Trek : Nemesis", era:"2002", type:"film"},
      ]},
      {saga:"LA TIMELINE KELVIN (reboot)", desc:"Le reboot de J.J. Abrams, une réalité alternative.", items:[
        {t:"Star Trek", s:"le reboot (2009)", era:"2009", type:"film", key:true},
        {t:"Star Trek Into Darkness", era:"2013", type:"film"},
        {t:"Star Trek Sans limites", s:"Beyond", era:"2016", type:"film"},
      ]},
      {saga:"À VENIR", desc:"Le prochain voyage de l'Enterprise.", items:[
        {t:"Nouveau film Star Trek", s:"en développement", era:"à venir", type:"film"},
      ]},
    ],
  },
  {
    id:"americanpie", name:"American Pie", color:"#c8402e",
    subtitle:'Ordre de sortie · la saga principale + les spin-offs « Presents »',
    countdown:{label:"Statut de la saga", date:null, note:"American Pie 5 en développement 🥧"},
    footer:'La saga principale suit Jim et sa bande d\'East Great Falls. Les cinq films « <i>American Pie Presents</i> » sont des spin-offs sortis directement en vidéo, centrés sur d\'autres personnages (souvent un cousin Stifler).',
    data:[
      {saga:"LA SAGA PRINCIPALE (Jim & la bande)", desc:"Les quatre films au cinéma, de la terminale aux retrouvailles.", items:[
        {t:"American Pie", s:"le film culte de 1999", era:"1999", type:"film", key:true},
        {t:"American Pie 2", era:"2001", type:"film", key:true},
        {t:"American Pie : Marions-les !", s:"American Wedding", era:"2003", type:"film"},
        {t:"American Pie : Les Retrouvailles", s:"American Reunion", era:"2012", type:"film", key:true},
      ]},
      {saga:"LES SPIN-OFFS « PRESENTS » (sortis en vidéo)", desc:"D'autres personnages d'East Great Falls, souvent un cousin Stifler.", items:[
        {t:"American Pie présente : No Limit !", s:"Band Camp", era:"2005", type:"film"},
        {t:"American Pie présente : Campus en folie", s:"The Naked Mile", era:"2006", type:"film"},
        {t:"American Pie présente : Beta House", era:"2007", type:"film"},
        {t:"American Pie présente : Les Sex Commandements", s:"The Book of Love", era:"2009", type:"film"},
        {t:"American Pie présente : Girls' Rules", era:"2020", type:"film"},
      ]},
      {saga:"À VENIR", desc:"Une possible suite.", items:[
        {t:"American Pie 5", s:"en développement", era:"à venir", type:"film"},
      ]},
    ],
  },
  {
    id:"asterix", name:"Astérix et Obélix", color:"#d42a2a",
    subtitle:'Les films du village gaulois · Ordre de sortie (live-action + animation)',
    countdown:{label:"Statut de la saga", date:null, note:"L'Empire du Milieu (2023) & la série Netflix 🪖"},
    footer:'Les aventures d\'Astérix et Obélix n\'ont pas de chronologie interne : chaque film est indépendant. On les regarde ici dans l\'ordre de sortie, séparés en films <b>live-action</b> et films <b>d\'animation</b>.',
    data:[
      {saga:"LES FILMS LIVE-ACTION", desc:"Les adaptations en prises de vues réelles.", items:[
        {t:"Astérix et Obélix contre César", era:"1999", type:"film", key:true},
        {t:"Astérix & Obélix : Mission Cléopâtre", s:"le plus culte", era:"2002", type:"film", key:true},
        {t:"Astérix aux Jeux olympiques", era:"2008", type:"film"},
        {t:"Astérix et Obélix : Au service de Sa Majesté", era:"2012", type:"film"},
        {t:"Astérix et Obélix : L'Empire du Milieu", era:"2023", type:"film", key:true},
      ]},
      {saga:"LES FILMS D'ANIMATION", desc:"Des dessins animés d'Astérix le Gaulois à aujourd'hui.", items:[
        {t:"Astérix le Gaulois", era:"1967", type:"anime"},
        {t:"Astérix et Cléopâtre", era:"1968", type:"anime"},
        {t:"Les Douze Travaux d'Astérix", s:"le plus célèbre", era:"1976", type:"anime", key:true},
        {t:"Astérix et la Surprise de César", era:"1985", type:"anime"},
        {t:"Astérix chez les Bretons", era:"1986", type:"anime"},
        {t:"Astérix et le Coup du menhir", era:"1989", type:"anime"},
        {t:"Astérix et les Indiens", era:"1994", type:"anime"},
        {t:"Astérix et les Vikings", era:"2006", type:"anime"},
        {t:"Astérix : Le Domaine des dieux", era:"2014", type:"anime", key:true},
        {t:"Astérix : Le Secret de la potion magique", era:"2018", type:"anime"},
      ]},
      {saga:"LA SÉRIE", desc:"Le retour d'Astérix en animation sur petit écran.", items:[
        {t:"Astérix et Obélix : Le Combat des chefs", s:"série animée Netflix (2025)", era:"2025", type:"serie", key:true},
      ]},
    ],
  },
  {
    id:"taxi", name:"Taxi", color:"#e8b91e",
    subtitle:'La saga marseillaise de Luc Besson · Ordre de sortie',
    countdown:{label:"Statut de la saga", date:null, note:"Taxi 5 (2018) — dernier film en date 🚕"},
    footer:'La saga imaginée par Luc Besson suit Daniel, chauffeur de taxi marseillais au volant survitaminé, et le policier Émilien. Les cinq films se suivent dans l\'ordre de sortie. (Un remake américain, indépendant, est sorti en 2004.)',
    data:[
      {saga:"LA SAGA MARSEILLAISE", desc:"Daniel, son taxi blanc et le commissariat de Marseille.", items:[
        {t:"Taxi", s:"le film d'origine (1998)", era:"1998", type:"film", key:true},
        {t:"Taxi 2", era:"2000", type:"film", key:true},
        {t:"Taxi 3", era:"2003", type:"film"},
        {t:"Taxi 4", era:"2007", type:"film"},
        {t:"Taxi 5", s:"le dernier en date (2018)", era:"2018", type:"film", key:true},
      ]},
    ],
  },
];
