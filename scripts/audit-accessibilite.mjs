/* ============================================================
   Univers Tracker — Audit d'accessibilité et d'affichage
   Pour chaque écran (accueil + les 28 univers) :
   - audit axe-core, règles WCAG 2.2 A et AA : 0 violation attendue ;
   - à 320 px de large (petit téléphone) : aucun défilement horizontal.
   Lancé par la CI. À la main :
     npm install
     npx playwright install chromium
     npm run audit
   (ou NAVIGATEUR=msedge npm run audit pour utiliser Edge déjà installé)
   ============================================================ */
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const URL_SITE = pathToFileURL(resolve("univers-tracker.html")).href;
const REGLES = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const navigateur = await chromium.launch(process.env.NAVIGATEUR ? { channel: process.env.NAVIGATEUR } : {});
const contexte = await navigateur.newContext({ viewport: { width: 1280, height: 900 } });
const page = await contexte.newPage();
await page.goto(URL_SITE);
const univers = await page.evaluate(() => UNIVERSES.map((u) => ({ id: u.id, nom: u.name })));
const ecrans = [{ id: null, nom: "Accueil" }, ...univers];

async function afficher(ecran) {
  await page.evaluate((id) => (id ? selectUniverse(id) : showHome()), ecran.id);
  await page.waitForTimeout(150);
}

const problemes = [];

// 1. Audit axe-core sur un écran de PC
for (const ecran of ecrans) {
  await afficher(ecran);
  const { violations } = await new AxeBuilder({ page }).withTags(REGLES).analyze();
  for (const v of violations) {
    problemes.push(`${ecran.nom} : ${v.id} (${v.impact}) — ${v.help}, ${v.nodes.length} élément(s)`);
  }
}

// 2. Petit téléphone : rien ne doit dépasser en largeur
await page.setViewportSize({ width: 320, height: 700 });
for (const ecran of ecrans) {
  await afficher(ecran);
  const { large, visible } = await page.evaluate(() => ({
    large: document.documentElement.scrollWidth,
    visible: document.documentElement.clientWidth,
  }));
  if (large > visible + 1) problemes.push(`${ecran.nom} : la page déborde à 320 px (${large} px de contenu pour ${visible} px d'écran)`);
}

await navigateur.close();

if (problemes.length) {
  console.error(`${problemes.length} problème(s) :`);
  for (const p of problemes) console.error("  - " + p);
  process.exit(1);
}
console.log(`${ecrans.length} écrans vérifiés : 0 violation WCAG 2.2 A/AA, aucun débordement à 320 px.`);
