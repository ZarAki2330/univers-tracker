/* ============================================================
   Univers Tracker — Contrôle des données (data.js)
   Lancé par la CI à chaque envoi, et à la main avec :
     node scripts/verifier-donnees.mjs
   Aucune dépendance : charge data.js tel que le navigateur le lit.
   ============================================================ */
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const contexte = {};
vm.createContext(contexte);
vm.runInContext(
  source + ";globalThis.D={UNIVERSES,CATEGORIES,POSTERS,RATINGS,RELEASE,WATCH,PLAT_META};",
  contexte,
  { filename: "data.js" }
);
const { UNIVERSES, CATEGORIES, POSTERS, RATINGS, RELEASE, WATCH, PLAT_META } = contexte.D;

const erreurs = [];
const erreur = (msg) => erreurs.push(msg);
const dateValide = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d));
const TYPES = new Set([undefined, "film", "serie", "anime", "special"]);

// Univers : identifiant unique, champs obligatoires, titres complets
const ids = new Set();
const cles = new Set(); // « titre » et « titre|époque », pour les tables annexes
let nbTitres = 0;
for (const u of UNIVERSES) {
  const nom = u.id || "(sans id)";
  if (!u.id) erreur("Un univers n'a pas d'id.");
  if (ids.has(u.id)) erreur(`Id d'univers en double : ${u.id}`);
  ids.add(u.id);
  if (!u.name) erreur(`${nom} : nom manquant.`);
  if (!/^#[0-9a-f]{6}$/i.test(u.color || "")) erreur(`${nom} : couleur invalide (${u.color}).`);
  // date: null = pas de prochain titre annoncé, c'est voulu
  if (u.countdown && u.countdown.date !== null && !dateValide(u.countdown.date)) erreur(`${nom} : date du compte à rebours invalide (${u.countdown.date}).`);
  if (!Array.isArray(u.data) || u.data.length === 0) { erreur(`${nom} : aucune saga.`); continue; }

  const vus = new Set();
  for (const g of u.data) {
    if (!g.saga) erreur(`${nom} : une saga n'a pas de nom.`);
    if (!Array.isArray(g.items) || g.items.length === 0) { erreur(`${nom} / ${g.saga} : saga vide.`); continue; }
    for (const it of g.items) {
      nbTitres++;
      if (!it.t) { erreur(`${nom} / ${g.saga} : un titre est vide.`); continue; }
      if (it.era === undefined || it.era === "") erreur(`${nom} : « ${it.t} » n'a pas d'époque.`);
      if (!TYPES.has(it.type)) erreur(`${nom} : « ${it.t} » a un type inconnu (${it.type}).`);
      const cle = it.t + "|" + it.era;
      if (vus.has(cle)) erreur(`${nom} : « ${it.t} » (${it.era}) est en double.`);
      vus.add(cle);
      cles.add(it.t);
      cles.add(cle);
    }
  }
}

// Catégories : chaque univers dans exactement une catégorie, aucun id inconnu
const rangement = new Map();
for (const c of CATEGORIES) {
  for (const id of c.ids || []) {
    if (!ids.has(id)) erreur(`Catégorie « ${c.name} » : univers inconnu (${id}).`);
    rangement.set(id, (rangement.get(id) || 0) + 1);
  }
}
for (const id of ids) {
  const n = rangement.get(id) || 0;
  if (n !== 1) erreur(`Univers ${id} rangé dans ${n} catégorie(s) au lieu d'une.`);
}

// Tables annexes : chaque clé doit désigner un titre qui existe
for (const [nomTable, table] of Object.entries({ POSTERS, RATINGS, RELEASE, WATCH })) {
  for (const cle of Object.keys(table)) {
    if (!cles.has(cle)) erreur(`${nomTable} : « ${cle} » ne correspond à aucun titre.`);
  }
}
for (const [cle, note] of Object.entries(RATINGS)) {
  const n = Number(note);
  if (!(n >= 0 && n <= 10)) erreur(`RATINGS : note invalide pour « ${cle} » (${note}).`);
}
for (const [cle, date] of Object.entries(RELEASE)) {
  if (!dateValide(date)) erreur(`RELEASE : date invalide pour « ${cle} » (${date}).`);
}
for (const [cle, plats] of Object.entries(WATCH)) {
  for (const p of plats) if (!PLAT_META[p]) erreur(`WATCH : plateforme inconnue « ${p} » pour « ${cle} ».`);
}

if (erreurs.length) {
  console.error(`${erreurs.length} problème(s) dans data.js :`);
  for (const e of erreurs) console.error("  - " + e);
  process.exit(1);
}
console.log(`data.js est cohérent : ${UNIVERSES.length} univers, ${nbTitres} titres.`);
