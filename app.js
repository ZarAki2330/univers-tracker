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
let view = localStorage_get('tracker_view') || 'home';

/* localStorage helpers (safe) */
function localStorage_get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function localStorage_set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function loadStore(uid){ try{ return JSON.parse(localStorage_get('tracker_'+uid)||'{}'); }catch(e){ return {}; } }
function saveStore(uid,obj){ localStorage_set('tracker_'+uid, JSON.stringify(obj)); }

/* ============ BUILD TABS ============ */
const tabsEl=document.getElementById('tabs');
UNIVERSES.forEach(u=>{
  const t=document.createElement('button');
  t.className='tab'+(u.id===activeId?' active':'');
  t.dataset.uid=u.id;
  t.innerHTML=`<span class="dot" style="background:${u.color}"></span>${u.name}`;
  t.addEventListener('click',()=>selectUniverse(u.id));
  tabsEl.appendChild(t);
});
const soon=document.createElement('button');
soon.className='tab soon';
soon.title="D'autres univers arriveront ici";
soon.innerHTML=`<span class="dot" style="background:#5a6072"></span>＋ Bientôt`;
tabsEl.appendChild(soon);
/* amener l'onglet actif dans le champ de vision de la navbar au chargement */
try{ const at=tabsEl.querySelector('.tab.active'); if(at) at.scrollIntoView({inline:'center',block:'nearest'}); }catch(e){}

/* ============ CATÉGORIES ============ */
const catsEl=document.getElementById('cats');
let activeCat=localStorage_get('tracker_cat')||'all';
if(typeof CATEGORIES==='undefined' || !CATEGORIES.some(c=>c.id===activeCat)) activeCat='all';
function uniInCat(uid,catId){ if(catId==='all') return true; const c=CATEGORIES.find(x=>x.id===catId); return !!(c&&c.ids&&c.ids.indexOf(uid)>=0); }
function applyCategory(){
  document.querySelectorAll('#cats .cat-chip').forEach(ch=>ch.classList.toggle('active',ch.dataset.cat===activeCat));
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
    ch.dataset.cat=c.id; ch.textContent=c.name;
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
      if(el.style.display==='none'){ setFilter('all'); }
      el.scrollIntoView({behavior:'smooth',block:'center'});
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
  try{ window.scrollTo({top:0,behavior:'smooth'}); }catch(e){}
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
        +'<span class="rel-info"><span class="rel-name"><span class="rel-uni" style="color:'+x.u.color+'">'+srEsc(x.u.name)+'</span> — '+srEsc(film)+'</span><span class="rel-date">'+fmt(x.d)+'</span></span>'
        +'<span class="rel-days">'+(x.days===0?"aujourd'hui":('J-'+x.days))+'</span></button>'; }).join('')
    : '<div class="home-empty">Aucune sortie datée à venir pour le moment.</div>';
  const cards = UNIVERSES.map(u=>{ const pr=universeProgress(u); const pct=pr.total?Math.round(pr.done/pr.total*100):0;
    return '<button class="uni-card" data-uid="'+u.id+'"><span class="uc-head"><span class="uc-dot" style="background:'+u.color+'"></span>'
      +'<span class="uc-name">'+srEsc(u.name)+'</span><span class="uc-pct">'+pct+'%</span></span>'
      +'<span class="uc-bar"><i style="width:'+pct+'%;background:'+u.color+'"></i></span>'
      +'<span class="uc-count">'+pr.done+' / '+pr.total+' vus</span></button>';
  }).join('');
  home.innerHTML='<div class="wrap home-inner">'
    +'<div class="home-hero"><div class="home-mark">🎬</div><h1 class="home-title">Ma collection</h1>'
    +'<div class="home-global"><div class="hg-stats">'
      +'<div class="hg-stat"><b>'+gDone+'</b><span>titres vus</span></div>'
      +'<div class="hg-stat"><b>'+gTotal+'</b><span>au total</span></div>'
      +'<div class="hg-stat"><b>'+gPct+'%</b><span>global</span></div>'
      +'<div class="hg-stat"><b>'+UNIVERSES.length+'</b><span>univers</span></div>'
    +'</div><div class="hg-bar"><i style="width:'+gPct+'%"></i></div></div></div>'
    +'<h2 class="home-sec">🗓️ Prochaines sorties</h2><div class="home-releases">'+relHTML+'</div>'
    +'<h2 class="home-sec">🎞️ Tes univers</h2><div class="home-grid">'+cards+'</div>'
    +'</div>';
  home.querySelectorAll('[data-uid]').forEach(el=>el.addEventListener('click',()=>selectUniverse(el.dataset.uid)));
}
/* clic sur la marque = retour à l'accueil */
(function(){ const brandEl=document.querySelector('.brand'); if(brandEl){ brandEl.setAttribute('title','Accueil'); brandEl.setAttribute('role','button'); brandEl.addEventListener('click',showHome); } })();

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
    if(on) try{ t.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'}); }catch(e){}
  });
  render();
}

function render(){
  const U=UNIVERSES.find(u=>u.id===activeId);
  document.body.dataset.theme=U.id;
  document.getElementById('logo').innerHTML=logoMarkup(U.id);
  document.getElementById('subtitle').innerHTML=U.subtitle;
  document.getElementById('cdWrap').firstChild.textContent=U.countdown.label;
  document.getElementById('footer').innerHTML=
    'Astuce : clique sur un titre pour le cocher — ton avancement se sauvegarde automatiquement.<br>'+U.footer;

  const store=loadStore(U.id);
  app.innerHTML="";
  const typesPresent=new Set();

  const sagaRefreshers=[];
  U.data.forEach((g,gi)=>{
    const sec=document.createElement('div');
    sec.className='saga';
    const head=document.createElement('div'); head.className='saga-head';
    const h2=document.createElement('h2'); h2.textContent=g.saga;
    const sbtn=document.createElement('button'); sbtn.className='sagabtn';
    head.appendChild(h2); head.appendChild(sbtn);
    sec.appendChild(head);
    const desc=document.createElement('p'); desc.textContent=g.desc; sec.appendChild(desc);
    app.appendChild(sec);
    const tl=document.createElement('div'); tl.className='timeline';
    g.items.forEach((it,ii)=>{
      const type=it.type||'film'; typesPresent.add(type);
      const id=gi+SEP+ii;
      const done=!!store[id];
      const typeBadge = type==='serie'?'<span class="badge serie">SÉRIE</span>'
        : type==='anime'?'<span class="badge anime">ANIMÉ</span>'
        : type==='special'?'<span class="badge special">SPÉCIAL</span>':'';
      const badgeHTML = typeBadge
        + (it.saga?'<span class="badge core">SAGA</span>':'')
        + (it.doom?'<span class="badge doom">DOOMSDAY</span>':'');
      const el=document.createElement('div');
      el.className='item'+(done?' done':'');
      el.dataset.id=id; el.dataset.key=it.key?'1':'0'; el.dataset.type=type;
      el.innerHTML=`
        <div class="card">
          <div class="era">${it.era}</div>
          <div class="info">
            <div class="titlerow"><span class="tt">${it.t}</span>${badgeHTML}<span class="rating" style="display:none"></span></div>
            ${it.s?`<div class="sub">${it.s}</div>`:''}
          </div>
          <a class="watch" href="https://www.justwatch.com/fr/recherche?q=${encodeURIComponent(it.t)}" target="_blank" rel="noopener" title="Où regarder ce titre ?" aria-label="Où regarder ce titre">▶</a>
          <div class="check">✔</div>
        </div>`;
      el.querySelector('.card').addEventListener('click',()=>{
        const now=!el.classList.contains('done');
        el.classList.toggle('done',now);
        const st=loadStore(U.id);
        if(now) st[id]=1; else delete st[id];
        saveStore(U.id,st); updateStats(); sagaRefreshers.forEach(f=>f());
      });
      const wl=el.querySelector('.watch'); if(wl) wl.addEventListener('click',e=>e.stopPropagation());
      const rv=(typeof RATINGS!=='undefined') ? (RATINGS[it.t+'|'+it.era]||RATINGS[it.t]) : null;
      if(rv){ const rs=el.querySelector('.rating'); rs.textContent='★ '+rv; rs.style.display=''; }
      tl.appendChild(el);
    });
    app.appendChild(tl);
    const sagaItems=[...tl.querySelectorAll('.item')];
    function refreshSagaBtn(){
      const allDone=sagaItems.length>0 && sagaItems.every(i=>i.classList.contains('done'));
      sbtn.textContent=allDone?'✔ Tout décocher':'Tout cocher';
      sbtn.classList.toggle('on',allDone);
    }
    sbtn.addEventListener('click',()=>{
      const allDone=sagaItems.every(i=>i.classList.contains('done'));
      const st=loadStore(U.id);
      sagaItems.forEach(i=>{
        const id=i.dataset.id;
        if(allDone){ i.classList.remove('done'); delete st[id]; }
        else { i.classList.add('done'); st[id]=1; }
      });
      saveStore(U.id,st); updateStats(); sagaRefreshers.forEach(f=>f());
    });
    sagaRefreshers.push(refreshSagaBtn);
    refreshSagaBtn();
  });

  items=[...app.querySelectorAll('.item')];
  buildControls(U,typesPresent);
  updateStats();
  applyFilter("all");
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

function buildControls(U,typesPresent){
  controls.innerHTML="";
  const mk=(label,f,extra="")=>{
    const b=document.createElement('button');
    b.className='ctrl'+(f===activeFilter?' active':'')+(extra?' '+extra:'');
    b.textContent=label; b.dataset.f=f;
    if(f!=="__reset") b.addEventListener('click',()=>{ setFilter(f); });
    return b;
  };
  controls.appendChild(mk("Tout","all"));
  TYPE_ORDER.forEach(t=>{ if(typesPresent.has(t)) controls.appendChild(mk(TYPE_LABELS[t],t)); });
  controls.appendChild(mk("À voir","todo"));
  const reset=document.createElement('button');
  reset.className='ctrl'; reset.style.marginLeft='auto'; reset.textContent='↺ Réinitialiser';
  reset.addEventListener('click',()=>{
    if(confirm('Effacer ton avancement pour '+U.name+' ?')){
      saveStore(U.id,{});
      items.forEach(i=>i.classList.remove('done'));
      updateStats();
    }
  });
  controls.appendChild(reset);
}

function setFilter(f){
  activeFilter=f;
  document.querySelectorAll('#controls .ctrl[data-f]').forEach(b=>b.classList.toggle('active',b.dataset.f===f));
  applyFilter(f);
}

function applyFilter(f){
  items.forEach(i=>{
    let show=true;
    if(f==='key') show=i.dataset.key==='1';
    else if(f==='todo') show=!i.classList.contains('done');
    else if(TYPE_ORDER.includes(f)) show=i.dataset.type===f;
    i.style.display=show?'':'none';
  });
  document.querySelectorAll('.timeline').forEach(tl=>{
    const vis=[...tl.querySelectorAll('.item')].some(i=>i.style.display!=='none');
    tl.style.display=vis?'':'none';
    tl.previousElementSibling.style.display=vis?'':'none';
  });
}

function updateStats(){
  const total=items.length;
  const done=items.filter(i=>i.classList.contains('done')).length;
  document.getElementById('doneCount').textContent=done;
  document.getElementById('totalCount').textContent=total;
  const p=total?Math.round(done/total*100):0;
  document.getElementById('pct').textContent=p+'%';
  document.getElementById('barFill').style.width=p+'%';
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
