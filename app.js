/* ============================================================
   Univers Tracker — Logique de l'application
   Onglets, rendu de la frise, filtres, cases à cocher,
   boutons « tout cocher » par saga, progression, compte à
   rebours et sauvegarde locale. Chargé APRÈS data.js.
   ============================================================ */

const TYPE_LABELS = {film:"Films", serie:"Séries", anime:"Animés", special:"Spéciaux"};
const TYPE_ORDER = ["film","serie","anime","special"];
const SEP="::";

let activeId = localStorage_get('tracker_active') || UNIVERSES[0].id;
if(!UNIVERSES.some(u=>u.id===activeId)) activeId = UNIVERSES[0].id;
let activeFilter = "all";
let filterDecade = "all";   // décennie (année à 4 chiffres) ou "all"
let filterRating = 0;       // note minimale (0 = toutes)
let filterStatus = "all";   // "all" | "seen" | "unseen"
let view = localStorage_get('tracker_view') || 'home';

/* localStorage helpers (safe) */
function localStorage_get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function localStorage_set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function loadStore(uid){ try{ return JSON.parse(localStorage_get('tracker_'+uid)||'{}'); }catch(e){ return {}; } }
function saveStore(uid,obj){ localStorage_set('tracker_'+uid, JSON.stringify(obj)); }
/* Respecte « prefers-reduced-motion » pour les défilements animés (scrollIntoView / scrollTo) */
function smoothBehavior(){ try{ return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }catch(e){ return 'smooth'; } }

/* ============ BUILD TABS ============ */
const tabsEl=document.getElementById('tabs');
UNIVERSES.forEach(u=>{
  const t=document.createElement('button');
  t.className='tab'+(u.id===activeId?' active':'');
  t.type='button'; t.dataset.uid=u.id;
  t.setAttribute('aria-pressed', u.id===activeId?'true':'false');
  t.innerHTML=`<span class="dot" style="background:${u.color}" aria-hidden="true"></span>${u.name}`;
  t.addEventListener('click',()=>selectUniverse(u.id));
  tabsEl.appendChild(t);
});
const soon=document.createElement('button');
soon.className='tab soon';
soon.type='button'; soon.tabIndex=-1; soon.setAttribute('aria-hidden','true');
soon.title="D'autres univers arriveront ici";
soon.innerHTML=`<span class="dot" style="background:#5a6072" aria-hidden="true"></span>＋ Bientôt`;
tabsEl.appendChild(soon);
/* amener l'onglet actif dans le champ de vision de la navbar au chargement */
try{ const at=tabsEl.querySelector('.tab.active'); if(at) at.scrollIntoView({inline:'center',block:'nearest'}); }catch(e){}

/* ============ CATÉGORIES ============ */
const catsEl=document.getElementById('cats');
let activeCat=localStorage_get('tracker_cat')||'all';
if(typeof CATEGORIES==='undefined' || !CATEGORIES.some(c=>c.id===activeCat)) activeCat='all';
function uniInCat(uid,catId){ if(catId==='all') return true; const c=CATEGORIES.find(x=>x.id===catId); return !!(c&&c.ids&&c.ids.indexOf(uid)>=0); }
function applyCategory(){
  document.querySelectorAll('#cats .cat-chip').forEach(ch=>{ const on=ch.dataset.cat===activeCat; ch.classList.toggle('active',on); ch.setAttribute('aria-pressed',on?'true':'false'); });
  document.querySelectorAll('#tabs .tab').forEach(t=>{
    if(t.classList.contains('soon')){ t.style.display=activeCat==='all'?'':'none'; return; }
    t.style.display=uniInCat(t.dataset.uid,activeCat)?'':'none';
  });
  syncDashTop();
}
function selectCategory(catId){
  activeCat=catId; localStorage_set('tracker_cat',catId);
  applyCategory();
  if(catId!=='all' && !uniInCat(activeId,catId)){
    const c=CATEGORIES.find(x=>x.id===catId);
    if(c&&c.ids&&c.ids.length) selectUniverse(c.ids[0]);
  }
}
/* garde l'univers actif visible au chargement */
if(activeCat!=='all' && !uniInCat(activeId,activeCat)) activeCat='all';
if(typeof CATEGORIES!=='undefined' && catsEl){
  CATEGORIES.forEach(c=>{
    const ch=document.createElement('button');
    ch.className='cat-chip'+(c.id===activeCat?' active':'');
    ch.type='button'; ch.dataset.cat=c.id; ch.textContent=c.name;
    ch.setAttribute('aria-pressed', c.id===activeCat?'true':'false');
    ch.addEventListener('click',()=>selectCategory(c.id));
    catsEl.appendChild(ch);
  });
  applyCategory();
}
/* année du copyright (footer) */
try{ const yEl=document.getElementById('year'); if(yEl) yEl.textContent=new Date().getFullYear(); }catch(e){}

/* ============ RECHERCHE GLOBALE ============ */
const SEARCH_INDEX=[];
UNIVERSES.forEach(u=>{ u.data.forEach((g,gi)=>{ g.items.forEach((it,ii)=>{
  SEARCH_INDEX.push({t:it.t, s:it.s||'', uid:u.id, uname:u.name, color:u.color, gi:gi, ii:ii, era:it.era||''});
});});});
function srNorm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); }
function srEsc(s){ return (s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
const searchInput=document.getElementById('searchInput');
const searchResults=document.getElementById('searchResults');
let searchHits=[], searchSel=-1;
function closeSearch(){ if(searchResults){ searchResults.classList.remove('open'); } searchSel=-1; }
function runSearch(){
  const q=srNorm(searchInput.value.trim());
  if(q.length<2){ closeSearch(); return; }
  searchHits=SEARCH_INDEX.filter(x=>srNorm(x.t).indexOf(q)>=0 || srNorm(x.s).indexOf(q)>=0).slice(0,40);
  renderSearch();
}
function renderSearch(){
  searchResults.innerHTML='';
  if(!searchHits.length){ searchResults.innerHTML='<div class="sr-empty">Aucun titre trouvé</div>'; searchResults.classList.add('open'); return; }
  searchHits.forEach((h,i)=>{
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='sr-item'+(i===searchSel?' sel':'');
    btn.innerHTML='<span class="sr-dot" style="background:'+h.color+'"></span>'
      +'<span style="flex:1;min-width:0"><span class="sr-title">'+srEsc(h.t)+'</span><br>'
      +'<span class="sr-meta">'+srEsc(h.uname)+' · '+srEsc(h.era)+'</span></span>';
    btn.addEventListener('click',()=>gotoHit(h));
    searchResults.appendChild(btn);
  });
  searchResults.classList.add('open');
}
function gotoHit(h){
  closeSearch(); searchInput.value='';
  if(typeof activeCat!=='undefined' && activeCat!=='all' && !uniInCat(h.uid,activeCat)){
    activeCat='all'; localStorage_set('tracker_cat','all'); applyCategory();
  }
  if(h.uid!==activeId){ selectUniverse(h.uid); }
  setTimeout(()=>{
    const el=document.querySelector('#app .item[data-id="'+h.gi+SEP+h.ii+'"]');
    if(el){
      if(el.style.display==='none'){ resetAllFilters(); }
      el.scrollIntoView({behavior:smoothBehavior(),block:'center'});
      el.classList.add('flash'); setTimeout(()=>el.classList.remove('flash'),1700);
    }
  },70);
}
if(searchInput){
  searchInput.addEventListener('input',()=>{ searchSel=-1; runSearch(); });
  searchInput.addEventListener('focus',()=>{ if(searchInput.value.trim().length>=2) runSearch(); });
  searchInput.addEventListener('keydown',e=>{
    if(e.key==='Escape'){ closeSearch(); searchInput.blur(); return; }
    if(!searchResults.classList.contains('open') || !searchHits.length) return;
    if(e.key==='ArrowDown'){ e.preventDefault(); searchSel=Math.min(searchSel+1,searchHits.length-1); renderSearch(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); searchSel=Math.max(searchSel-1,0); renderSearch(); }
    else if(e.key==='Enter'){ e.preventDefault(); gotoHit(searchHits[searchSel>=0?searchSel:0]); }
  });
  document.addEventListener('click',e=>{ if(!e.target.closest('.search')) closeSearch(); });
}

/* ============ PAGE D'ACCUEIL ============ */
function showTracker(){
  view='tracker'; localStorage_set('tracker_view','tracker');
  const h=document.getElementById('home'), t=document.getElementById('tracker');
  if(h) h.style.display='none';
  if(t) t.style.display='';
}
function showHome(){
  view='home'; localStorage_set('tracker_view','home');
  document.body.dataset.theme='home';
  const h=document.getElementById('home'), t=document.getElementById('tracker');
  if(t) t.style.display='none';
  if(h) h.style.display='block';
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
  renderHome();
  try{ window.scrollTo({top:0,behavior:smoothBehavior()}); }catch(e){}
}
function universeProgress(u){
  const store=loadStore(u.id);
  let total=0, done=0;
  u.data.forEach((g,gi)=>{ g.items.forEach((it,ii)=>{ total++; if(store[gi+SEP+ii]) done++; }); });
  return {done:done, total:total};
}
function renderHome(){
  const home=document.getElementById('home'); if(!home) return;
  let gDone=0,gTotal=0;
  UNIVERSES.forEach(u=>{ const pr=universeProgress(u); gDone+=pr.done; gTotal+=pr.total; });
  const gPct=gTotal?Math.round(gDone/gTotal*100):0;
  const now=new Date(), up=[];
  UNIVERSES.forEach(u=>{ const cd=u.countdown; if(cd&&cd.date){ const d=new Date(cd.date+'T00:00:00'); const days=Math.ceil((d-now)/86400000); if(days>=0) up.push({u:u,d:d,days:days,label:cd.label}); } });
  up.sort((a,b)=>a.d-b.d);
  const fmt=d=>{ try{ return d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}); }catch(e){ return ''; } };
  const relHTML = up.length
    ? up.map(x=>{ const film=(x.label||'').replace(/^Sortie\s+/i,'')||x.u.name;
        return '<button class="rel-card" data-uid="'+x.u.id+'"><span class="rel-dot" style="background:'+x.u.color+'"></span>'
        +'<span class="rel-info"><span class="rel-name"><span class="rel-uni" style="color:color-mix(in srgb,'+x.u.color+' 70%,#fff)">'+srEsc(x.u.name)+'</span> — '+srEsc(film)+'</span><span class="rel-date">'+fmt(x.d)+'</span></span>'
        +'<span class="rel-days">'+(x.days===0?"aujourd'hui":('J-'+x.days))+'</span></button>'; }).join('')
    : '<div class="home-empty">Aucune sortie datée à venir pour le moment.</div>';
  const cards = UNIVERSES.map(u=>{ const pr=universeProgress(u); const pct=pr.total?Math.round(pr.done/pr.total*100):0;
    return '<button class="uni-card" data-uid="'+u.id+'"><span class="uc-head"><span class="uc-dot" style="background:'+u.color+'"></span>'
      +'<span class="uc-name">'+srEsc(u.name)+'</span><span class="uc-pct">'+pct+'%</span></span>'
      +'<span class="uc-bar"><i style="width:'+pct+'%;background:'+u.color+'"></i></span>'
      +'<span class="uc-count">'+pr.done+' / '+pr.total+' vus</span></button>';
  }).join('');
  home.innerHTML='<div class="wrap home-inner">'
    +'<div class="home-hero"><h1 class="home-title">Ma collection</h1>'
    +'<div class="home-global"><div class="hg-stats">'
      +'<div class="hg-stat"><b>'+gDone+'</b><span>titres vus</span></div>'
      +'<div class="hg-stat"><b>'+gTotal+'</b><span>au total</span></div>'
      +'<div class="hg-stat"><b>'+gPct+'%</b><span>global</span></div>'
      +'<div class="hg-stat"><b>'+UNIVERSES.length+'</b><span>univers</span></div>'
    +'</div><div class="hg-bar"><i style="width:'+gPct+'%"></i></div></div></div>'
    +'<h2 class="home-sec">Prochaines sorties</h2><div class="home-releases">'+relHTML+'</div>'
    +'<h2 class="home-sec">Tes univers</h2><div class="home-grid">'+cards+'</div>'
    +'</div>';
  home.querySelectorAll('[data-uid]').forEach(el=>el.addEventListener('click',()=>selectUniverse(el.dataset.uid)));
}
/* clic sur la marque = retour à l'accueil */
(function(){ const brandEl=document.querySelector('.brand'); if(brandEl){ brandEl.setAttribute('title','Accueil'); brandEl.setAttribute('role','button'); brandEl.addEventListener('click',showHome); brandEl.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); showHome(); } }); } })();

/* ============ RENDER ============ */
const app=document.getElementById('app');
const controls=document.getElementById('controls');
let items=[]; // current DOM items

function selectUniverse(uid){
  showTracker();
  activeId=uid; activeFilter="all";
  localStorage_set('tracker_active',uid);
  document.querySelectorAll('.tab').forEach(t=>{
    const on=t.dataset.uid===uid;
    t.classList.toggle('active',on);
    if(!t.classList.contains('soon')) t.setAttribute('aria-pressed',on?'true':'false');
    if(on) try{ t.scrollIntoView({inline:'center',block:'nearest',behavior:smoothBehavior()}); }catch(e){}
  });
  render();
}

/* ============ MODE D'AFFICHAGE : histoire vs date de sortie ============ */
let orderMode = localStorage_get('tracker_ordermode') || 'story'; // 'story' | 'release'
const MONTHS_FR=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
function relDate(it){ return (typeof RELEASE!=='undefined') ? (RELEASE[it.t+'|'+it.era]||RELEASE[it.t]||null) : null; }
function fmtRel(d){ if(!d) return ''; const p=d.split('-'); const m=parseInt(p[1],10); return (m?MONTHS_FR[m-1]+' ':'')+p[0]; }

/* Phase du MCU déduite de la date de sortie (frontières officielles).
   P1 : 2008–2012 · P2 : 2013–2015 · P3 : 2016–2019 · P4 : 2021–2022 ·
   P5 : 2023 → Ironheart (juin 2025) · P6 : Fantastic Four (juil. 2025) → … */
function mcuPhase(rel){
  if(!rel) return 6;
  if(rel<'2013-05-01') return 1;
  if(rel<'2016-05-01') return 2;
  if(rel<'2021-01-01') return 3;
  if(rel<'2023-01-01') return 4;
  if(rel<'2025-07-01') return 5;
  return 6;
}
const PHASE_LABEL={1:'MCU · Phase 1 (2008–2012)',2:'MCU · Phase 2 (2013–2015)',3:'MCU · Phase 3 (2016–2019)',4:'MCU · Phase 4 (2021–2022)',5:'MCU · Phase 5 (2023–2025)',6:'MCU · Phase 6 (2025– )'};
const PHASE_DESC={1:'Saga de l’Infini',2:'Saga de l’Infini',3:'Saga de l’Infini',4:'Saga du Multivers',5:'Saga du Multivers',6:'Saga du Multivers'};
const GROUP_DESC={'X-Men (Fox)':'Films Fox des mutants (X-Men, Wolverine, Deadpool) — hors MCU.','Sony':'Le Spider-univers de Sony (Venom, Morbius…) — hors MCU.','Spider-Man (hors MCU)':'Les Spider-Man de Sam Raimi, The Amazing et l’animation Spider-Verse.'};
/* Ordre d'apparition des sections en mode « sortie » : d'abord le MCU par Phases, puis les autres univers. */
const REL_ORDER=['mcu1','mcu2','mcu3','mcu4','mcu5','mcu6','Netflix — Defenders','X-Men (Fox)','Sony','Spider-Man (hors MCU)'];

/* ============ PLATEFORMES (SVOD, hors VOD) ============ */
/* Date du jour (pour n'afficher les pastilles que sur les titres déjà sortis) */
let TODAY_STR='9999-12-31'; try{ TODAY_STR=new Date().toISOString().slice(0,10); }catch(e){}
/* Plateformes d'un titre : exception explicite (WATCH) sinon défaut par univers.
   Rien tant que le titre n'est pas sorti. */
function platformsFor(it, group, U){
  // Pas de plateforme pour les titres pas encore sortis / en développement.
  const rel=relDate(it);
  if(rel && rel>TODAY_STR) return [];
  if(/venir|développement|prochainement|bientôt|à confirmer/i.test(String(it.era||''))) return [];
  // Exception explicite par titre
  const ov=(typeof WATCH!=='undefined') ? (WATCH[it.t+'|'+it.era]||WATCH[it.t]) : null;
  if(ov) return ov;
  // Marvel : plateforme déduite du sous-univers (nécessite une date de sortie connue)
  if(group==='Sony' || group==='Spider-Man (hors MCU)') return rel ? ['netflix'] : [];
  if(group==='MCU' || group==='X-Men (Fox)' || group==='Netflix — Defenders') return rel ? ['disney'] : [];
  return [];
}
/* URL de recherche du titre sur chaque plateforme (un clic → le film sur la plateforme) */
const PLAT_SEARCH = {
  disney:'https://www.disneyplus.com/fr-fr/search?q=',
  netflix:'https://www.netflix.com/search?q=',
  prime:'https://www.primevideo.com/search/?phrase=',
  canal:'https://www.canalplus.com/recherche/',
  max:'https://play.max.com/search?q=',
  paramount:'https://www.paramountplus.com/search/?q=',
  apple:'https://tv.apple.com/search?term=',
};
function platformURL(key,title){ const base=PLAT_SEARCH[key]; return base ? base+encodeURIComponent(title) : null; }
function platsHTML(it, group, U){
  const list=platformsFor(it, group, U);
  if(!list.length) return '';
  const meta=(typeof PLAT_META!=='undefined')?PLAT_META:{};
  const chips=list.map(k=>{
    const m=meta[k]||{label:k}; const url=platformURL(k,it.t);
    if(url) return '<a class="plat plat-'+k+'" href="'+url+'" target="_blank" rel="noopener" title="Regarder « '+srEsc(it.t)+' » sur '+m.label+'" aria-label="Regarder « '+srEsc(it.t)+' » sur '+m.label+' (ouvre '+m.label+' dans un nouvel onglet)">'+m.label+'</a>';
    return '<span class="plat plat-'+k+'" title="Disponible sur '+m.label+'">'+m.label+'</span>';
  }).join('');
  return '<div class="plats" aria-label="Plateformes de streaming">'+chips+'</div>';
}

/* ============ AFFICHES / VIGNETTES ============ */
/* URL de l'affiche : identifiant IMDb (servi par metahub, sans clé) ou URL directe. */
function posterURL(it){
  const v=(typeof POSTERS!=='undefined') ? (POSTERS[it.t+'|'+it.era]||POSTERS[it.t]) : null;
  if(!v) return null;
  if(/^tt\d+$/.test(v)) return 'https://images.metahub.space/poster/medium/'+v+'/img';
  return v;
}
/* Vignette : tuile de secours (titre) + vraie affiche par-dessus si disponible.
   Si l'affiche ne charge pas (manquante / hors ligne), l'image se retire et laisse la tuile. */
function posterHTML(it){
  const url=posterURL(it);
  const img = url ? '<img src="'+url+'" alt="Affiche : '+srEsc(it.t)+'" loading="lazy" onerror="this.remove()">' : '';
  return '<div class="poster" aria-hidden="true"><span class="ph-t">'+srEsc(it.t)+'</span>'+img+'</div>';
}

/* Construit les sections à afficher selon le mode.
   - histoire : les sagas de data.js, dans l'ordre (inchangé).
   - sortie   : univers dissociés (MCU par Phases, X-Men Fox, Sony, Spider-Man hors-MCU),
                chaque groupe trié par date de sortie.
   Chaque titre garde son id d'origine (gi::ii) pour que l'avancement reste partagé entre les deux modes. */
function buildSections(U){
  if(!(orderMode==='release' && U.releaseOrder)){
    return U.data.map((g,gi)=>({saga:g.saga, desc:g.desc, items:g.items.map((it,ii)=>({it,gi,ii,group:g.group})), release:false}));
  }
  const flat=[];
  U.data.forEach((g,gi)=>g.items.forEach((it,ii)=>flat.push({it,gi,ii,rel:relDate(it),group:g.group||'Autres'})));
  const map={}, sections=[];
  function bucket(key,label,desc,x){ if(!map[key]){ map[key]={saga:label,desc:desc,items:[],release:true,_k:key}; sections.push(map[key]); } map[key].items.push(x); }
  flat.forEach(x=>{
    if(x.group==='MCU'){ const ph=mcuPhase(x.rel); bucket('mcu'+ph, PHASE_LABEL[ph], PHASE_DESC[ph], x); }
    else { bucket(x.group, x.group, GROUP_DESC[x.group]||'', x); }
  });
  const big='9999-99-99';
  sections.forEach(s=>s.items.sort((a,b)=>((a.rel||big)<(b.rel||big)?-1:((a.rel||big)>(b.rel||big)?1:0))));
  sections.sort((a,b)=>{ const ia=REL_ORDER.indexOf(a._k), ib=REL_ORDER.indexOf(b._k); return (ia<0?99:ia)-(ib<0?99:ib); });
  return sections;
}

/* Barre de sélection du mode (affichée seulement pour les univers qui déclarent releaseOrder) */
function buildModeBar(U){
  const bar=document.getElementById('modebar');
  if(!bar) return;
  if(!U.releaseOrder){ bar.hidden=true; bar.innerHTML=''; return; }
  bar.hidden=false; bar.innerHTML='';
  const label=document.createElement('span'); label.className='modebar-label'; label.textContent='Affichage';
  const seg=document.createElement('div'); seg.className='seg'; seg.setAttribute('role','group'); seg.setAttribute('aria-label',"Ordre d'affichage des titres");
  [['story','Ordre de l’histoire'],['release','Ordre de sortie']].forEach(([m,txt])=>{
    const b=document.createElement('button'); b.type='button';
    b.className='segbtn'+(orderMode===m?' active':'');
    b.textContent=txt; b.setAttribute('aria-pressed', orderMode===m?'true':'false');
    b.addEventListener('click',()=>{ if(orderMode!==m){ orderMode=m; localStorage_set('tracker_ordermode',m); render(); } });
    seg.appendChild(b);
  });
  bar.appendChild(label); bar.appendChild(seg);
}

function render(){
  const U=UNIVERSES.find(u=>u.id===activeId);
  const releaseView = orderMode==='release' && U.releaseOrder;
  document.body.dataset.theme=U.id;
  const logoEl=document.getElementById('logo');
  logoEl.innerHTML=logoMarkup(U.id);
  logoEl.setAttribute('aria-hidden','true');
  document.getElementById('subtitle').innerHTML = releaseView
    ? 'Ordre de sortie au cinéma / en streaming (année de sortie)'
    : U.subtitle;
  buildModeBar(U);
  document.getElementById('cdWrap').firstChild.textContent=U.countdown.label;
  document.getElementById('footer').innerHTML=
    'Astuce : clique sur un titre pour le cocher — ton avancement se sauvegarde automatiquement.<br>'+
    (releaseView ? 'Mode « Ordre de sortie » : les titres sont classés par date de sortie au cinéma (films) ou de 1re diffusion (séries), regroupés par année.' : U.footer);

  const store=loadStore(U.id);
  app.innerHTML="";
  const typesPresent=new Set();

  const sagaRefreshers=[];
  const sections=buildSections(U);
  sections.forEach(g=>{
    const sec=document.createElement('div');
    sec.className='saga';
    const head=document.createElement('div'); head.className='saga-head';
    const h2=document.createElement('h2'); h2.textContent=g.saga;
    const sbtn=document.createElement('button'); sbtn.className='sagabtn'; sbtn.type='button';
    head.appendChild(h2); head.appendChild(sbtn);
    sec.appendChild(head);
    if(g.desc){ const desc=document.createElement('p'); desc.textContent=g.desc; sec.appendChild(desc); }
    app.appendChild(sec);
    const tl=document.createElement('div'); tl.className='timeline';
    g.items.forEach(entry=>{
      const it=entry.it, gi=entry.gi, ii=entry.ii, grp=entry.group;
      const type=it.type||'film'; typesPresent.add(type);
      const id=gi+SEP+ii;
      const done=!!store[id];
      const eraText = g.release ? (fmtRel(entry.rel)||it.era) : it.era;
      const typeBadge = type==='serie'?'<span class="badge serie">SÉRIE</span>'
        : type==='anime'?'<span class="badge anime">ANIMÉ</span>'
        : type==='special'?'<span class="badge special">SPÉCIAL</span>':'';
      const badgeHTML = typeBadge
        + (it.saga?'<span class="badge core">SAGA</span>':'');
      const rv=(typeof RATINGS!=='undefined') ? (RATINGS[it.t+'|'+it.era]||RATINGS[it.t]) : null;
      const typeWord = type==='serie'?'série':type==='anime'?'film d’animation':type==='special'?'spécial':'film';
      const ariaLbl = it.t + (eraText?', '+eraText:'') + ', '+typeWord + (rv?', noté '+rv+' sur 10':'');
      const el=document.createElement('div');
      el.className='item'+(done?' done':'');
      el.dataset.id=id; el.dataset.key=it.key?'1':'0'; el.dataset.type=type;
      el.dataset.year=(String(eraText).match(/\d{4}/)||[''])[0];
      el.dataset.rating=rv?String(rv):'';
      el.innerHTML=`
        <div class="card" role="checkbox" tabindex="0" aria-checked="${done?'true':'false'}" aria-label="${srEsc(ariaLbl)}">
          <div class="era" aria-hidden="true">${eraText}</div>
          ${posterHTML(it)}
          <div class="info">
            <div class="titlerow"><span class="tt">${it.t}</span>${badgeHTML}<span class="rating" aria-hidden="true" style="display:none"></span></div>
          </div>
        </div>
        ${platsHTML(it, grp, U)}
        <a class="watch" href="https://www.justwatch.com/fr/recherche?q=${encodeURIComponent(it.t)}" target="_blank" rel="noopener" title="Où regarder ce titre ?" aria-label="Où regarder « ${srEsc(it.t)} » (ouvre un nouvel onglet)">▶</a>
        <div class="check" aria-hidden="true">✔</div>`;
      const card=el.querySelector('.card');
      function toggleItem(){
        const now=!el.classList.contains('done');
        el.classList.toggle('done',now);
        card.setAttribute('aria-checked', now?'true':'false');
        const st=loadStore(U.id);
        if(now) st[id]=1; else delete st[id];
        saveStore(U.id,st); updateStats(); sagaRefreshers.forEach(f=>f());
        if(filterStatus!=='all') applyFilter();
      }
      card.addEventListener('click',toggleItem);
      card.addEventListener('keydown',e=>{ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); toggleItem(); } });
      const chk=el.querySelector('.check'); if(chk) chk.addEventListener('click',toggleItem);
      if(rv){ const rs=el.querySelector('.rating'); rs.textContent='★ '+rv; rs.style.display=''; }
      tl.appendChild(el);
    });
    app.appendChild(tl);
    const sagaItems=[...tl.querySelectorAll('.item')];
    function refreshSagaBtn(){
      const allDone=sagaItems.length>0 && sagaItems.every(i=>i.classList.contains('done'));
      sbtn.textContent=allDone?'✔ Tout décocher':'Tout cocher';
      sbtn.classList.toggle('on',allDone);
      sbtn.setAttribute('aria-label',(allDone?'Tout décocher':'Tout cocher')+' — '+g.saga);
    }
    sbtn.addEventListener('click',()=>{
      const allDone=sagaItems.every(i=>i.classList.contains('done'));
      const st=loadStore(U.id);
      sagaItems.forEach(i=>{
        const id=i.dataset.id, c=i.querySelector('.card');
        if(allDone){ i.classList.remove('done'); delete st[id]; if(c)c.setAttribute('aria-checked','false'); }
        else { i.classList.add('done'); st[id]=1; if(c)c.setAttribute('aria-checked','true'); }
      });
      saveStore(U.id,st); updateStats(); sagaRefreshers.forEach(f=>f());
      if(filterStatus!=='all') applyFilter();
    });
    sagaRefreshers.push(refreshSagaBtn);
    refreshSagaBtn();
  });

  items=[...app.querySelectorAll('.item')];
  activeFilter='all'; filterDecade='all'; filterRating=0; filterStatus='all';
  buildControls(U,typesPresent);
  updateStats();
  applyFilter();
  tickCountdown();
  syncDashTop();
}

/* Le tableau de bord se cale pile sous la navbar (dont la hauteur
   varie selon la police de l'univers actif et la largeur d'écran) */
function syncDashTop(){
  const nav=document.querySelector('.navbar'), dash=document.querySelector('.dash');
  if(nav&&dash) dash.style.top=nav.offsetHeight+'px';
}
window.addEventListener('resize',syncDashTop);
if(document.fonts&&document.fonts.ready){ document.fonts.ready.then(syncDashTop); }

/* Icônes monochromes (sobres) pour les actions */
const ICON_RESUME='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M5 5l10 7-10 7V5z"/><rect x="16.6" y="5" width="2.4" height="14" rx="1"/></svg>';
const ICON_RESET='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1.4 5.4"/><path d="M4 4.5V10h5.5"/></svg>';

/* Un menu déroulant de filtre (compact, avec libellé pour lecteurs d'écran) */
function filterSelect(id, ariaLabel, options, value, onchange){
  const sel=document.createElement('select'); sel.id=id; sel.className='ctrl-select';
  sel.setAttribute('aria-label', ariaLabel);
  sel.innerHTML=options.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('');
  sel.value=value;
  sel.addEventListener('change',()=>onchange(sel.value));
  return sel;
}

/* Barre de filtres unifiée : Type · Décennie · Note · Statut (menus) + actions (icônes). */
function buildControls(U,typesPresent){
  controls.innerHTML="";
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','Filtres');

  const typeOpts=[['all','Tous les types']].concat(TYPE_ORDER.filter(t=>typesPresent.has(t)).map(t=>[t,TYPE_LABELS[t]]));
  controls.appendChild(filterSelect('filterType','Filtrer par type', typeOpts, activeFilter, v=>{ activeFilter=v; applyFilter(); }));

  const years=[...new Set(items.map(i=>parseInt(i.dataset.year||'0',10)).filter(y=>y>0))];
  const decades=[...new Set(years.map(y=>Math.floor(y/10)*10))].sort((a,b)=>a-b);
  if(decades.length>1){
    controls.appendChild(filterSelect('advDecade','Filtrer par décennie', [['all','Toutes décennies']].concat(decades.map(d=>[String(d),d+'s'])), filterDecade, v=>{ filterDecade=v; applyFilter(); }));
  }
  if(items.some(i=>i.dataset.rating)){
    controls.appendChild(filterSelect('advRating','Filtrer par note minimale', [['0','Toutes notes']].concat([9,8,7,6].map(n=>[String(n),'★ '+n+'+'])), String(filterRating), v=>{ filterRating=parseFloat(v)||0; applyFilter(); }));
  }
  controls.appendChild(filterSelect('advStatus','Filtrer par statut', [['all','Vus + non vus'],['unseen','Non vus'],['seen','Vus']], filterStatus, v=>{ filterStatus=v; applyFilter(); }));

  const resume=document.createElement('button');
  resume.type='button'; resume.className='ctrl-icon resume';
  resume.innerHTML=ICON_RESUME;
  resume.title='Reprendre — aller au prochain titre non vu';
  resume.setAttribute('aria-label','Reprendre : aller au prochain titre non vu de cet univers');
  resume.addEventListener('click',resumeNext);
  controls.appendChild(resume);

  const reset=document.createElement('button');
  reset.type='button'; reset.className='ctrl-icon reset';
  reset.innerHTML=ICON_RESET;
  reset.title='Réinitialiser mon avancement pour cet univers';
  reset.setAttribute('aria-label','Réinitialiser l\'avancement pour '+U.name);
  reset.addEventListener('click',()=>{
    if(confirm('Effacer ton avancement pour '+U.name+' ?')){
      saveStore(U.id,{});
      items.forEach(i=>{ i.classList.remove('done'); const c=i.querySelector('.card'); if(c)c.setAttribute('aria-checked','false'); });
      updateStats();
      render();
    }
  });
  controls.appendChild(reset);
}

/* ============ BOUTON « REPRENDRE » (prochain à voir) ============ */
/* Annonce discrète pour les lecteurs d'écran (région aria-live) */
function announce(msg){
  const live=document.getElementById('srLive');
  if(live){ live.textContent=''; setTimeout(()=>{ live.textContent=msg; },30); }
}
/* Saute au premier titre non coché de l'univers courant : on l'affiche
   (au besoin en retirant le filtre), on le fait défiler, on le met en
   surbrillance et on y place le focus clavier. */
function resumeNext(){
  const rb=document.querySelector('#controls .resume');
  if(!items.length) return;
  const next=items.find(i=>!i.classList.contains('done'));
  if(!next){
    announce('Bravo, tous les titres de cet univers sont déjà vus.');
    if(rb){ rb.classList.add('done-flash'); setTimeout(()=>rb.classList.remove('done-flash'),1300); }
    return;
  }
  if(next.style.display==='none'){ resetAllFilters(); }
  next.scrollIntoView({behavior:smoothBehavior(),block:'center'});
  next.classList.remove('flash'); void next.offsetWidth; next.classList.add('flash');
  setTimeout(()=>next.classList.remove('flash'),1700);
  const card=next.querySelector('.card');
  if(card){ card.setAttribute('tabindex','-1'); card.focus({preventScroll:true}); }
  const t=next.querySelector('.tt'), e=next.querySelector('.era');
  announce('Prochain à voir : '+((t&&t.textContent)||'')+((e&&e.textContent)?' ('+e.textContent+')':''));
}

/* Applique la combinaison de filtres : type × décennie × note × statut (logique ET). */
function applyFilter(){
  items.forEach(i=>{
    let show=true;
    if(TYPE_ORDER.includes(activeFilter)) show = i.dataset.type===activeFilter;
    if(show && filterStatus!=='all'){ const d=i.classList.contains('done'); show = (filterStatus==='seen')?d:!d; }
    if(show && filterDecade!=='all'){ const y=parseInt(i.dataset.year||'0',10); show = !!y && (Math.floor(y/10)*10===parseInt(filterDecade,10)); }
    if(show && filterRating>0){ const r=parseFloat(i.dataset.rating||'0'); show = r>=filterRating; }
    i.style.display=show?'':'none';
  });
  document.querySelectorAll('.timeline').forEach(tl=>{
    const vis=[...tl.querySelectorAll('.item')].some(i=>i.style.display!=='none');
    tl.style.display=vis?'':'none';
    tl.previousElementSibling.style.display=vis?'':'none';
  });
}
/* Réinitialise tous les filtres et remet leurs contrôles à zéro. */
function resetAllFilters(){
  activeFilter='all'; filterDecade='all'; filterRating=0; filterStatus='all';
  const setV=(id,v)=>{ const e=document.getElementById(id); if(e) e.value=v; };
  setV('filterType','all'); setV('advDecade','all'); setV('advRating','0'); setV('advStatus','all');
  applyFilter();
}
function decadeLabel(d){ return d+'s'; }
/* Construit la barre de filtres avancés (décennie / note / statut). */
function buildAdvFilters(){
  const box=document.getElementById('advfilters'); if(!box) return;
  box.innerHTML=''; box.setAttribute('role','group'); box.setAttribute('aria-label','Filtres avancés');
  const label=document.createElement('span'); label.className='advf-label'; label.textContent='Affiner'; box.appendChild(label);
  const years=[...new Set(items.map(i=>parseInt(i.dataset.year||'0',10)).filter(y=>y>0))];
  const decades=[...new Set(years.map(y=>Math.floor(y/10)*10))].sort((a,b)=>a-b);
  if(decades.length>1){
    const w=document.createElement('label'); w.className='advf-field'; w.innerHTML='<span>Décennie</span>';
    const sel=document.createElement('select'); sel.id='advDecade'; sel.className='advf-select'; sel.setAttribute('aria-label','Filtrer par décennie');
    sel.innerHTML='<option value="all">Toutes</option>'+decades.map(d=>'<option value="'+d+'">'+decadeLabel(d)+'</option>').join('');
    sel.value=filterDecade;
    sel.addEventListener('change',()=>{ filterDecade=sel.value; applyFilter(); });
    w.appendChild(sel); box.appendChild(w);
  }
  if(items.some(i=>i.dataset.rating)){
    const w=document.createElement('label'); w.className='advf-field'; w.innerHTML='<span>Note</span>';
    const sel=document.createElement('select'); sel.id='advRating'; sel.className='advf-select'; sel.setAttribute('aria-label','Filtrer par note minimale');
    sel.innerHTML='<option value="0">Toutes</option>'+[6,7,8,9].map(n=>'<option value="'+n+'">★ '+n+'+</option>').join('');
    sel.value=String(filterRating);
    sel.addEventListener('change',()=>{ filterRating=parseFloat(sel.value)||0; applyFilter(); });
    w.appendChild(sel); box.appendChild(w);
  }
  const w=document.createElement('div'); w.className='advf-field'; w.innerHTML='<span>Statut</span>';
  const seg=document.createElement('div'); seg.className='seg advf-seg'; seg.setAttribute('role','group'); seg.setAttribute('aria-label','Filtrer par statut vu / non vu');
  [['all','Tous'],['unseen','Non vus'],['seen','Vus']].forEach(([st,txt])=>{
    const b=document.createElement('button'); b.type='button'; b.className='segbtn stbtn'+(filterStatus===st?' active':''); b.dataset.st=st; b.textContent=txt;
    b.setAttribute('aria-pressed',filterStatus===st?'true':'false');
    b.addEventListener('click',()=>{ filterStatus=st; document.querySelectorAll('#advfilters .stbtn').forEach(x=>{ const on=x.dataset.st===st; x.classList.toggle('active',on); x.setAttribute('aria-pressed',on?'true':'false'); }); applyFilter(); });
    seg.appendChild(b);
  });
  w.appendChild(seg); box.appendChild(w);
}

function updateStats(){
  const total=items.length;
  const done=items.filter(i=>i.classList.contains('done')).length;
  document.getElementById('doneCount').textContent=done;
  document.getElementById('totalCount').textContent=total;
  const p=total?Math.round(done/total*100):0;
  document.getElementById('pct').textContent=p+'%';
  document.getElementById('barFill').style.width=p+'%';
  const bar=document.querySelector('.dash .bar');
  if(bar){ bar.setAttribute('role','progressbar'); bar.setAttribute('aria-valuemin','0'); bar.setAttribute('aria-valuemax','100'); bar.setAttribute('aria-valuenow',String(p)); bar.setAttribute('aria-label','Progression : '+done+' sur '+total+' titres vus ('+p+'%)'); }
}

/* ============ COUNTDOWN ============ */
function tickCountdown(){
  const U=UNIVERSES.find(u=>u.id===activeId);
  const cd=document.getElementById('cd');
  if(!U.countdown.date){ cd.textContent=U.countdown.note||"—"; return; }
  const target=new Date(U.countdown.date+'T00:00:00');
  const diff=target-new Date();
  if(diff<=0){ cd.textContent="C'est sorti ! 🎬"; return; }
  cd.textContent=Math.floor(diff/86400000)+' jours';
}

/* ============ EXPORT / IMPORT DE L'AVANCEMENT ============ */
function exportProgress(){
  const data={};
  UNIVERSES.forEach(u=>{
    try{ const v=localStorage_get('tracker_'+u.id); if(v){ const o=JSON.parse(v); if(o && Object.keys(o).length) data[u.id]=o; } }catch(e){}
  });
  const payload={app:'univers-tracker', version:1, date:new Date().toISOString(), data:data};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url; a.download='univers-tracker-avancement.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function importProgress(file){
  const reader=new FileReader();
  reader.onload=()=>{
    let payload;
    try{ payload=JSON.parse(reader.result); }catch(e){ alert('Fichier illisible : ce n\'est pas un JSON valide.'); return; }
    const data=(payload && payload.data) ? payload.data : payload;
    if(!data || typeof data!=='object'){ alert('Fichier invalide : avancement introuvable.'); return; }
    const ids=Object.keys(data).filter(id=>UNIVERSES.some(u=>u.id===id));
    if(!ids.length){ alert('Aucun avancement reconnu dans ce fichier.'); return; }
    if(!confirm('Importer cet avancement ?\nCela remplacera ta progression actuelle pour '+ids.length+' univers.')) return;
    ids.forEach(id=>{ try{ saveStore(id, data[id]||{}); }catch(e){} });
    render();
    alert('Avancement importé ✔  ('+ids.length+' univers).');
  };
  reader.onerror=()=>alert('Impossible de lire le fichier.');
  reader.readAsText(file);
}

const saveNote=document.getElementById('saveNote');
saveNote.innerHTML=
  '<b>💾 Sauvegarde :</b> ton avancement (séparé pour chaque univers) est mémorisé automatiquement dans ce navigateur. '+
  'Pour le transférer sur un autre appareil ou navigateur, exporte-le puis importe le fichier.'+
  '<div class="io-row">'+
    '<button class="io-btn" id="exportBtn">⬇️ Exporter (.json)</button>'+
    '<button class="io-btn" id="importBtn">⬆️ Importer</button>'+
    '<input type="file" id="importFile" accept="application/json,.json" hidden>'+
  '</div>';
document.getElementById('exportBtn').addEventListener('click',exportProgress);
const importFileEl=document.getElementById('importFile');
document.getElementById('importBtn').addEventListener('click',()=>importFileEl.click());
importFileEl.addEventListener('change',e=>{ const f=e.target.files[0]; if(f) importProgress(f); e.target.value=''; });

if(view==='home'){ showHome(); } else { showTracker(); render(); }
tickCountdown();
setInterval(tickCountdown,3600000);
