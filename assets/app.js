/* DINI TERRACE PLAY LAB — app */
(function(){
'use strict';
const PLAYS = window.PLAYS, IMAGES = window.IMAGES, BEST = window.BEST, G = window.GUIDE, CFG = window.CONFIG;
// 공구 마감 시각이 지나면 자동으로 마감 안내로 바꿔요
if(CFG.saleMode==='open' && CFG.saleEnd && Date.now()>Date.parse(CFG.saleEnd)) CFG.saleMode='closed';
const saleSoon = ()=> CFG.saleStart && Date.now()<Date.parse(CFG.saleStart);
const app = document.getElementById('app');
const byId = {}; PLAYS.forEach((p,i)=>{ p.no = i+1; byId[p.id]=p; });
const bestById = {}; BEST.forEach(b=>bestById[b.id]=b);

const PROD = {bead:'트위스트 비즈로드', acrylic:'리히트바우 아크릴블록', combo:'두 교구 함께'};
const PART = {child:'아이가 놀이 방향을 정해요', parent:'부모와 함께 시작해요', family:'가족이 함께 놀아요'};
const PART_SHORT = {child:'아이 주도', parent:'부모와 시작', family:'가족 함께'};
const CATS = ['과학 탐색','수와 규칙','빛과 색','미술과 표현','공간과 건축','상상과 역할','문제해결','이야기와 언어','가족 협동'];
const PLACES = ['햇살 드는 창가','바닥','책상','벽 앞'];
const COMMON_SAFE = {
  bead:['구슬과 작은 부품은 삼킴·질식 위험이 있을 수 있어요. 입에 물건을 넣는 아이에게는 주지 않아요.','\'아이 주도\' 놀이도 보호자가 곁에서 함께 지켜봐요.','놀이가 끝나면 구슬 개수를 세어 정리해요.'],
  acrylic:['블록을 던지거나 높은 곳에서 떨어뜨리지 않아요(긁힘·파손).','깨지거나 날카로운 모서리가 생기면 사용을 멈춰요.','장시간 직사광선·고온에 두지 않아요.'],
  combo:['구슬과 작은 부품은 삼킴·질식 위험이 있을 수 있어요. 입에 물건을 넣는 아이에게는 주지 않아요.','아크릴블록은 떨어뜨리거나 구슬로 세게 치지 않아요(긁힘·파손).','보호자가 곁에서 함께해요.']
};

/* ---------- storage ---------- */
const store = {
  get(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v);}catch(e){return d;} },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); return true;}catch(e){ return false; } }
};
const sess = {
  get(k,d){ try{ const v=sessionStorage.getItem(k); return v==null?d:JSON.parse(v);}catch(e){return d;} },
  set(k,v){ try{ sessionStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
let saved = new Set(store.get('dpl.saved',[]));
const isSaved = id => saved.has(id);
function toggleSave(id){
  if(saved.has(id)){ saved.delete(id); toast('저장을 취소했어요'); } else { saved.add(id); toast('저장한 놀이에 담았어요'); }
  store.set('dpl.saved',[...saved]);
  document.querySelectorAll(`[data-save="${id}"]`).forEach(b=>{ b.setAttribute('aria-pressed',saved.has(id)); b.setAttribute('aria-label',saved.has(id)?'저장 취소':'저장하기'); const t=b.querySelector('.st'); if(t) t.textContent=saved.has(id)?'저장됨':'저장'; });
}
let filters = sess.get('dpl.filters',{q:'',prod:'all',cats:[],parts:[]});
const saveFilters = ()=>sess.set('dpl.filters',filters);

/* ---------- helpers ---------- */
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nl = s => esc(s).replace(/\n/g,'<br>');
const pad = n => String(n).padStart(3,'0');
const heart = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const heartOn = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
function saveBtn(id, withText){
  const on=isSaved(id);
  return `<button class="${withText?'btn ghost small':'save'}" data-save="${id}" aria-pressed="${on}" aria-label="${on?'저장 취소':'저장하기'}">${withText?`<span class="st">${on?'저장됨':'저장'}</span>`:`<span class="ico-off">${heart}</span>`}</button>`;
}
function visual(key, alt, cls, slice){
  if(!key) return '';
  if(key.startsWith('d-')) return `<div class="${cls||''}">${window.diagram(key,alt,slice)}</div>`;
  const im = IMAGES[key]; if(!im) return '';
  return `<div class="${cls||''}"><img src="${im.src}" alt="${esc(alt||im.cap)}" loading="lazy" decoding="async"></div>`;
}
function caption(key){
  if(!key) return '';
  if(key.startsWith('d-')) return `<p class="cap diagram">놀이 방법을 이해하기 위한 예시 그림이에요.</p>`;
  const im=IMAGES[key]; return im?`<p class="cap">${esc(im.cap)}</p>`:'';
}
function searchText(p){ return [p.t,p.s,PROD[p.p],(p.cat||[]).join(' '),(p.mat||[]).join(' '),(p.add||[]).join(' '),(p.place||[]).join(' '),p.ext,(p.steps||[]).join(' '),p.start].join(' ').toLowerCase(); }
PLAYS.forEach(p=>p._s=searchText(p));
function match(p,f){
  if(f.prod!=='all' && p.p!==f.prod) return false;
  if(f.cats.length && !f.cats.some(c=>p.cat.includes(c))) return false;
  if(f.parts.length && !f.parts.includes(p.part)) return false;
  if(f.q){ const words=f.q.toLowerCase().split(/\s+/).filter(Boolean); if(!words.every(w=>p._s.includes(w))) return false; }
  return true;
}
let toastT;
function toast(msg){ let t=document.querySelector('.toast'); if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);} t.textContent=msg; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),1800); }
function download(name, text, type){ const b=new Blob([text],{type:type||'text/plain;charset=utf-8'}); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},500); }
async function copyText(text){
  try{ await navigator.clipboard.writeText(text); toast('복사했어요'); }
  catch(e){ const ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy'); toast('복사했어요');}catch(_){toast('복사하지 못했어요. 길게 눌러 직접 복사해 주세요.');} ta.remove(); }
}

/* ---------- shop (구매 안내) ---------- */
function addonBox(x){
  return `<div class="addon"><p class="label">Option</p><h3 style="margin-top:2px">${esc(x.name)}</h3>
    <p class="addon-price">공구가 ${esc(x.price)} <span>· ${esc(x.how)}</span></p>
    ${x.photo&&IMAGES[x.photo]?`<img src="${IMAGES[x.photo].src}" alt="${esc(x.name)}" loading="lazy">`:''}
    <ul>${x.does.map(d=>`<li>${esc(d)}</li>`).join('')}</ul>
    <p class="small" style="margin:8px 0 0">${esc(x.note)}</p></div>`;
}
function footer(){
  if(!CFG.instagram) return '';
  return `<footer class="site-foot no-print"><p class="label">Dini Terrace</p><p class="sf-text">⑅ 10년 차 교사 엄마가 설계하는 놀이 몰입환경</p><a class="ig-link" href="${esc(CFG.instagram)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg><span>@dini_terrace</span></a></footer>`;
}
function priceText(pr){
  if(pr.options&&pr.options.some(o=>o.price)) return pr.options.filter(o=>o.price).map(o=>`${o.pieces} ${o.price}`).join(' · ');
  return pr.price||'';
}
function priceHtml(price,list){
  if(!price) return '';
  return `<p class="price">${list?`<s class="list">정상가 ${esc(list)}</s>`:''}<span>공구가 ${esc(price)}</span></p>`;
}
function buyLink(name,link,price){
  return `<a class="buy-link" href="${esc(link)}" target="_blank" rel="noopener"><span class="bl-txt"><span class="bl-name">${esc(name)}</span>${price?`<span class="bl-price">공구가 ${esc(price)}</span>`:''}<span class="bl-go">공구 구매 페이지로 가기</span><span class="bl-site">노벨랜드 공식몰 · 새 창에서 열려요</span></span><span class="bl-arrow" aria-hidden="true">↗</span></a>`;
}
function shop(prod, mode){
  if(CFG.saleMode==='hidden') return '';
  const list = prod==='combo'?['bead','acrylic']:[prod];
  if(CFG.saleMode==='closed') return `<div class="shop-soft no-print"><p class="small">${esc(CFG.closedMessage)}</p></div>`;
  const lead = mode==='chapter' ? '디니테라스가 선택한 놀이감' : '이 놀이에 사용한 교구가 궁금하다면';
  const rows = list.map(k=>{
    const pr=CFG.products[k]; const link = pr.link || (pr.options||[]).map(o=>o.link).find(Boolean);
    return link?buyLink(pr.name,link,priceText(pr)):`<p><b>${esc(pr.name)}</b></p>`;
  }).join('');
  return `<div class="shop-soft no-print"><p class="small">${lead}</p>${rows}${CFG.salePeriod?`<p class="buy-period">공동구매 · ${esc(CFG.salePeriod)}</p>`:''}<p class="small" style="margin:10px 0 0"><a href="#/ch/epilogue">구성·관리 방법 보기 →</a></p></div>`;
}

/* ---------- list item ---------- */
function item(p){
  return `<li class="pitem">
    <a class="main" href="#/play/${p.id}">
      <div class="thumb">${visual(p.vis,p.t,'',true)}</div>
      <div><div class="pno">PLAY ${pad(p.no)}${p.best?` · BEST ${p.best}`:''}</div>
      <div class="ptitle">${esc(p.t)}</div>
      <p class="pdesc">${esc(p.s)}</p>
      <div class="pmeta">${esc(PROD[p.p])} · ${esc(PART_SHORT[p.part])} · ${esc(p.cat.slice(0,2).join(', '))}</div></div>
    </a>${saveBtn(p.id)}</li>`;
}

/* ---------- views ---------- */
const V = {};

V.home = ()=>`
  <div class="wrap">
    <div class="cover"><img class="two" src="${IMAGES['cover-two'].src}" alt="비즈로드 도미노로 노는 아이와 아크릴 성 앞에서 웃는 아이" fetchpriority="high"></div>
    <div class="cover-text">
      <p class="label">Dini Terrace Play Lab · Vol.01</p>
      <h1>두 가지 교구,\n50가지 놀이의 발견</h1>
      <p class="muted">10년 유치원 교사 엄마가 제안하는 우리 집 열린놀이 가이드</p>
    </div>
    <div class="btn-row" style="margin:8px 0 28px"><a class="btn" href="#/ch/prologue">가이드 시작하기</a><a class="btn ghost" href="#/find">놀이 바로 찾기</a></div>
    <div class="home-grid">
      <a class="tile" href="#/today"><b>오늘의 놀이</b><span>교구와 놀 자리를 고르면 놀이 하나를 골라드려요.</span></a>
    </div>
    ${CFG.saleMode==='open'&&CFG.salePeriod?`<a class="notice-line" href="#/ch/epilogue"><b>${saleSoon()?'공구 오픈 예정':'공구 진행 중'}</b> ${esc(CFG.salePeriod)} <span>교구 보러 가기 →</span></a>`:''}
    <p class="quote">장난감이 얼마나 많은 일을 해주는지가 아니라,\n아이가 얼마나 많은 일을 해볼 수 있는지를 봐요.</p>
    <section><p class="label">Contents</p><h2 style="margin-bottom:8px">전체 목차</h2>${tocList()}</section>
  </div>`;

function tocList(){
  const rows=[['PROLOGUE','#/ch/prologue','유치원 교사였던 저도 장난감 선택에 실패했어요.'],['CHAPTER 01','#/ch/1','우리 아이방에는 어떤 놀이감이 있나요?'],['CHAPTER 02','#/ch/2','트위스트 비즈로드 놀이 20가지'],['CHAPTER 03','#/ch/3','리히트바우 아크릴블록 놀이 20가지'],['CHAPTER 04','#/ch/4','두 교구를 함께 활용하는 놀이 10가지'],['CHAPTER 05','#/best','엄마도 미처 생각하지 못했을 놀이 BEST 8'],['CHAPTER 06','#/ch/6','아이의 놀이를 열어주는 부모의 말'],['CHAPTER 07','#/ch/7','아이가 스스로 놀이를 시작하는 환경'],['CHAPTER 08','#/ch/8','우리 아이가 발견한 51번째 놀이'],['EPILOGUE','#/ch/epilogue','디니테라스가 선택한 열린교구']];
  return `<ul class="toc">${rows.map(r=>`<li><a href="${r[1]}"><span class="no">${r[0]}</span><span class="tt">${r[2]}</span></a></li>`).join('')}<li><a href="#/print"><span class="no">PRINT</span><span class="tt">인쇄 · PDF 저장용 전체 보기</span></a></li></ul>`;
}
V.toc = ()=>`<div class="wrap"><section><p class="label">Contents</p><h1>목차</h1>${tocList()}</section></div>`;

V.find = ()=>{
  const f=filters;
  const chip=(group,val,label,on)=>`<button class="chip" data-f="${group}" data-v="${esc(val)}" aria-pressed="${on}">${esc(label)}</button>`;
  return `<div class="wrap"><section style="padding-top:20px">
    <p class="label">Find a play</p><h1 style="font-size:26px;margin-bottom:12px">놀이 찾기</h1>
    <div class="search"><input id="q" type="search" inputmode="search" placeholder="예: 그림자, 기차, 도미노" value="${esc(f.q)}" aria-label="놀이 검색"><button class="clear" data-act="clear-q" aria-label="검색어 지우기" ${f.q?'':'hidden'}>×</button></div>
    <div class="filter-group"><div class="gt">교구</div><div class="chips">${[['all','전체'],['bead','비즈로드'],['acrylic','아크릴블록'],['combo','조합놀이']].map(x=>chip('prod',x[0],x[1],f.prod===x[0])).join('')}</div></div>
    <div class="filter-group"><div class="gt">참여 방식</div><div class="chips">${Object.keys(PART).map(k=>chip('parts',k,PART[k],f.parts.includes(k))).join('')}</div></div>
    <div class="filter-group"><div class="gt">놀이 영역 (여러 개 선택 가능)</div><div class="chips">${CATS.map(c=>chip('cats',c,c,f.cats.includes(c))).join('')}</div></div>
    <div id="results"></div>
  </section></div>`;
};
function renderResults(){
  const el=document.getElementById('results'); if(!el) return;
  const list=PLAYS.filter(p=>match(p,filters));
  const active = filters.q||filters.prod!=='all'||filters.cats.length||filters.parts.length;
  el.innerHTML = `<div class="result-bar"><span>${list.length}가지 놀이</span>${active?`<button class="linkish" data-act="reset-f">조건 모두 지우기</button>`:''}</div>`+
    (list.length?`<ul class="plist">${list.map(item).join('')}</ul>`:`<div class="empty">찾는 놀이가 없어요.<br>다른 말로 검색하거나 조건을 줄여보세요.</div>`);
  const clr=document.querySelector('[data-act="clear-q"]'); if(clr) clr.hidden=!filters.q;
}

V.play = id=>{
  const p=byId[id]; if(!p) return V.notfound();
  const b=bestById[id];
  const sameProd=PLAYS.filter(x=>x.p===p.p); const i=sameProd.indexOf(p);
  const prev=sameProd[i-1], next=sameProd[i+1];
  const safe=[...(p.safe||[]),...COMMON_SAFE[p.p]];
  return `<article class="wrap">
    <div class="d-visual">${visual(p.vis,p.t)}</div>${caption(p.vis)}
    <header class="d-head">
      <div class="pno">PLAY ${pad(p.no)} · ${esc(PROD[p.p])}</div>
      <h1>${esc(p.t)}</h1>
      <p class="lead">${esc(p.s)}</p>
      <div class="tags"><span class="tag part">${esc(PART[p.part])}</span>${p.cat.map(c=>`<span class="tag">${esc(c)}</span>`).join('')}${p.v==='제안'?'<span class="tag prop">해보며 조정하는 놀이 제안</span>':''}</div>
      <div class="d-actions">${saveBtn(p.id,true)}${b?`<a class="btn soft small" href="#/best/${b.n}">BEST ${b.n} 심화 보기</a>`:''}</div>
    </header>
    ${p.dia&&p.dia!==p.vis?`<div class="block how-fig"><h2>그림으로 보는 놀이 방법</h2>${visual(p.dia,p.t)}</div>`:''}
    ${p.pics&&p.pics.length?`<div class="block"><h2>이 놀이에 쓰는 두 교구</h2><div class="pair">${p.pics.map(k=>`<figure>${visual(k,IMAGES[k]&&IMAGES[k].cap)}<figcaption>${esc(IMAGES[k]?IMAGES[k].cap:'')}</figcaption></figure>`).join('')}</div><p class="small" style="margin-top:8px">두 교구를 각각 따로 찍은 사진이에요. 함께 놀이한 장면은 아니에요.</p></div>`:''}
    <div class="block"><h2>준비할 재료</h2><ul class="mats">${p.mat.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>${p.place&&p.place.length?`<p class="small" style="margin-top:8px">놀 자리 · ${esc(p.place.join(', '))}</p>`:''}${p.add&&p.add.length?`<p class="small" style="margin-top:8px">추가 준비물 · ${esc(p.add.join(', '))}</p>`:''}</div>
    <div class="safe-box" role="note"><h2>안전하게 놀아요</h2><ul>${safe.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>
    <div class="block" style="border-top:0"><h2>이렇게 시작해요</h2><p>${esc(p.start)}</p></div>
    <div class="block"><h2>놀이 순서</h2><ol class="steps">${p.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>
    <div class="block"><h2>엄마가 건네는 한마디</h2><ul class="say">${p.say.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>
    <div class="block"><h2>잠깐 기다려주세요</h2><p class="wait">${esc(p.wait)}</p></div>
    <details class="more"><summary>아이가 어려워할 때</summary><div class="inner"><p>${esc(p.help)}</p></div></details>
    <details class="more"><summary>이렇게 확장할 수 있어요</summary><div class="inner"><p>${esc(p.ext)}</p></div></details>
    <details class="more"><summary>놀이 속 경험</summary><div class="inner"><ul class="exp-list">${p.exp.map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div></details>
    ${p.v==='제안'||p.note?`<p class="verify">${p.v==='제안'?'이 놀이는 실제로 해보며 높이·간격·크기를 조정해야 할 수 있어요. ':''}${p.note?esc(p.note):''}</p>`:''}
    <div class="block"><h2>관련 놀이</h2><div class="rel">${(p.rel||[]).map(r=>byId[r]).filter(Boolean).map(r=>`<a href="#/play/${r.id}"><div class="thumb">${visual(r.vis,r.t,'',true)}</div><span>${esc(r.t)}</span></a>`).join('')}</div>
      <div class="next-prev no-print">${prev?`<a class="btn ghost small" href="#/play/${prev.id}">← ${esc(prev.t)}</a>`:'<span></span>'}${next?`<a class="btn ghost small" href="#/play/${next.id}">${esc(next.t)} →</a>`:''}</div></div>
    ${shop(p.p,'play')}
  </article>`;
};

V.bestList = ()=>`<div class="wrap">
  <div class="ch-hero"><p class="label">Chapter 05 · Best 8</p><h1>엄마도 미처\n생각하지 못했을 놀이</h1>
  <p class="muted" style="margin-top:12px">50가지 놀이 중에서 고른 여덟 가지 심화 놀이예요. 흔한 쌓기·굴리기에서 한 걸음 더 나아가, 질문 하나·규칙 하나를 바꿔 완전히 다른 놀이가 되는 순간을 담았어요.</p></div>
  ${BEST.map(b=>{const p=byId[b.id];return `<a class="best-card" href="#/best/${b.n}"><div class="n">${String(b.n).padStart(2,'0')}</div><h3>${esc(b.t)}</h3><p class="pdesc">${esc(p.s)}</p><div class="pmeta">${esc(PROD[p.p])} · ${esc(PART_SHORT[p.part])}</div></a>`}).join('')}
</div>`;

V.best = n=>{
  const b=BEST.find(x=>String(x.n)===String(n)); if(!b) return V.notfound();
  const p=byId[b.id];
  return `<article class="wrap">
    <div class="best-hero"><div class="best-num">${String(b.n).padStart(2,'0')}</div><p class="label">Best ${b.n} · PLAY ${pad(p.no)}</p><h1>${esc(b.t)}</h1><p style="margin-top:12px;color:#E9DFD1">${esc(PROD[p.p])} · ${esc(PART[p.part])}</p></div>
    <section><p class="label">Why this play</p><p class="why">${esc(b.why)}</p></section>
    <div class="gallery">${b.visuals.map(v=>`<figure>${visual(v,b.t)}${v.startsWith('d-')?'<figcaption class="cap diagram">놀이 방법 예시</figcaption>':`<figcaption>${esc(IMAGES[v].cap)}</figcaption>`}</figure>`).join('')}</div>
    <section><h2 style="margin-bottom:10px">준비물</h2><ul class="mats">${p.mat.map(m=>`<li>${esc(m)}</li>`).join('')}${(p.add||[]).map(m=>`<li>${esc(m)} <span class="small">(추가)</span></li>`).join('')}</ul></section>
    <div class="safe-box" role="note"><h2>안전 안내</h2><ul><li>${esc(b.safety)}</li>${(p.safe||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>
    <section><h2 style="margin-bottom:10px">환경 만들기</h2><div class="env">${esc(b.env)}</div></section>
    <section style="padding-top:0"><h2 style="margin-bottom:4px">놀이 진행</h2><ol class="flow">${b.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></section>
    <section style="padding-top:0"><p class="label">First question</p><p class="firstq">${esc(b.firstQ)}</p><ul class="say">${b.moreSay.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></section>
    <section style="padding-top:0"><h2 style="margin-bottom:10px">아이의 선택을 기다리는 순간</h2><p class="wait">${esc(b.wait)}</p></section>
    <section style="padding-top:0"><h2 style="margin-bottom:10px">어려워할 때 건네는 도움</h2><p>${esc(b.help)}</p></section>
    <section style="padding-top:0"><h2 style="margin-bottom:10px">더 깊게 확장하기</h2><ul class="mats">${b.deeper.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></section>
    <section style="padding-top:0"><h2 style="margin-bottom:10px">관련 놀이 바로가기</h2><div class="rel">${[p,...(p.rel||[]).map(r=>byId[r])].filter(Boolean).slice(0,3).map(r=>`<a href="#/play/${r.id}"><div class="thumb">${visual(r.vis,r.t,'',true)}</div><span>${r===p?'기본 놀이 카드':esc(r.t)}</span></a>`).join('')}</div>
      <div class="next-prev no-print">${b.n>1?`<a class="btn ghost small" href="#/best/${b.n-1}">← BEST ${b.n-1}</a>`:'<span></span>'}${b.n<8?`<a class="btn ghost small" href="#/best/${b.n+1}">BEST ${b.n+1} →</a>`:''}</div></section>
    ${shop(p.p,'play')}
  </article>`;
};

V.saved = ()=>{
  const list=PLAYS.filter(p=>saved.has(p.id));
  return `<div class="wrap"><section style="padding-top:20px"><p class="label">Saved</p><h1 style="font-size:26px">저장한 놀이</h1>
  <p class="small" style="margin-top:8px">저장한 놀이는 이 기기의 브라우저에만 보관돼요.</p>
  ${list.length?`<ul class="plist">${list.map(item).join('')}</ul>`:`<div class="empty">아직 저장한 놀이가 없어요.<br>놀이 카드의 책갈피를 누르면 여기에 모여요.<br><br><a class="btn ghost small" href="#/find">놀이 찾으러 가기</a></div>`}
  </section></div>`;
};

let todayPick = sess.get('dpl.today',{prod:'all',mat:'',id:''});
V.today = ()=>{
  const chip=(g,v,l,on)=>`<button class="chip" data-t="${g}" data-v="${esc(v)}" aria-pressed="${on}">${esc(l)}</button>`;
  return `<div class="wrap"><section style="padding-top:20px"><p class="label">Today's play</p><h1 style="font-size:26px;margin-bottom:8px">오늘의 놀이</h1>
  <p class="muted">교구와 오늘 놀 자리를 골라주세요. 조건에 맞는 놀이 하나를 골라드릴게요.</p>
  <div class="filter-group"><div class="gt">교구</div><div class="chips">${[['all','상관없어요'],['bead','비즈로드'],['acrylic','아크릴블록'],['combo','두 교구 다']].map(x=>chip('prod',x[0],x[1],todayPick.prod===x[0])).join('')}</div></div>
  <div class="filter-group"><div class="gt">놀 자리 (선택)</div><div class="chips">${chip('mat','','상관없어요',!todayPick.mat)}${PLACES.map(m=>chip('mat',m,m,todayPick.mat===m)).join('')}</div></div>
  <button class="btn full" data-act="pick" style="margin-top:12px">놀이 골라주세요</button>
  <div id="todayOut"></div></section></div>`;
};
function todayCandidates(){
  return PLAYS.filter(p=>{
    if(todayPick.prod!=='all' && p.p!==todayPick.prod) return false;
    if(todayPick.mat && !(p.place||[]).includes(todayPick.mat)) return false;
    return true;
  });
}
function renderToday(){
  const out=document.getElementById('todayOut'); if(!out) return;
  const p=byId[todayPick.id];
  if(!p){ out.innerHTML=''; return; }
  const n=todayCandidates().length;
  out.innerHTML=`<div class="today-card"><div>${visual(p.vis,p.t)}</div><div class="tb"><div class="pno">PLAY ${pad(p.no)} · ${esc(PROD[p.p])}</div><h2 style="margin:4px 0 8px">${esc(p.t)}</h2><p>${esc(p.s)}</p>
  <p class="small">이렇게 시작해요 · ${esc(p.start)}</p>
  <div class="btn-row"><a class="btn" href="#/play/${p.id}">놀이 방법 보기</a>${n>1?`<button class="btn ghost" data-act="pick">다른 놀이</button>`:''}</div></div></div>`;
}
function pick(){
  const c=todayCandidates();
  if(!c.length){ todayPick.id=''; sess.set('dpl.today',todayPick); document.getElementById('todayOut').innerHTML='<div class="empty">조건에 맞는 놀이가 없어요. 재료 조건을 빼고 다시 골라보세요.</div>'; return; }
  let p; do{ p=c[Math.floor(Math.random()*c.length)]; }while(c.length>1 && p.id===todayPick.id);
  todayPick.id=p.id; sess.set('dpl.today',todayPick); renderToday();
}

/* ---------- chapters ---------- */
V.ch = k=>{
  if(k==='prologue') return chPrologue();
  if(k==='1') return ch1();
  if(k==='2') return chProduct('bead');
  if(k==='3') return chProduct('acrylic');
  if(k==='4') return chProduct('combo');
  if(k==='5') { location.replace('#/best'); return ''; }
  if(k==='6') return ch7();
  if(k==='7') return ch8();
  if(k==='8') return ch9();
  if(k==='9') { location.replace('#/ch/8'); return ''; }
  if(k==='epilogue') return chEpilogue();
  return V.notfound();
};
const CH_ORDER=[['#/ch/prologue','프롤로그'],['#/ch/1','1장 · 우리 아이방 놀이감'],['#/ch/2','2장 · 비즈로드 놀이'],['#/ch/3','3장 · 아크릴블록 놀이'],['#/ch/4','4장 · 두 교구 함께'],['#/best','5장 · BEST 8'],['#/ch/6','6장 · 부모의 말'],['#/ch/7','7장 · 놀이 환경'],['#/ch/8','8장 · 51번째 놀이'],['#/ch/epilogue','에필로그 · 열린교구']];
function chNav(hash){
  const i=CH_ORDER.findIndex(c=>c[0]===hash); if(i<0) return '';
  const prev=CH_ORDER[i-1], next=CH_ORDER[i+1];
  return `<nav class="ch-nav no-print" aria-label="챕터 이동"><div class="wrap">
    ${prev?`<a class="cn prev" href="${prev[0]}"><span class="k">← 이전</span><span class="t">${esc(prev[1])}</span></a>`:'<span></span>'}
    ${next?`<a class="cn next" href="${next[0]}"><span class="k">다음 →</span><span class="t">${esc(next[1])}</span></a>`:`<a class="cn next" href="#/"><span class="k">처음으로 →</span><span class="t">홈</span></a>`}
  </div></nav>`;
}
const chHead = c=>`<div class="ch-hero"><p class="label">${c.label}</p><h1>${esc(c.title)}</h1></div>`;
function chPrologue(){ const c=G.prologue; return `<article class="wrap">${chHead(c)}<section style="padding-top:12px">${c.paras.map(p=>`<p>${esc(p)}</p>`).join('')}<p class="quote">${esc(c.quote)}</p><p>${esc(c.closing)}</p></section></article>`; }
function ch1(){
  const c=G.ch1; const checked=store.get('dpl.check',[]);
  return `<article class="wrap">${chHead(c)}<section style="padding-top:12px"><p>${esc(c.intro)}</p>
  <div class="compare">${[c.closed,c.open].map(x=>`<div><h3>${esc(x.name)}</h3><p class="small" style="color:var(--char)">${esc(x.desc)}</p><div class="k">예</div><div>${esc(x.ex)}</div><div class="k">아이가 하는 경험</div><div>${esc(x.exp)}</div></div>`).join('')}</div>
  <p>${esc(c.bridge)}</p><p class="quote">${esc(c.message)}</p></section>
  <section><p class="label">Checklist</p><h2 style="margin-bottom:12px">우리 아이방 열린놀이 환경</h2>
  <ul class="check">${c.checklist.map((q,i)=>`<li><label><input type="checkbox" data-check="${i}" ${checked.includes(i)?'checked':''}><span>${esc(q)}</span></label></li>`).join('')}</ul>
  <p class="small" style="margin-top:12px">${esc(c.checkNote)}</p><div id="tips"></div></section></article>`;
}
function renderTips(){
  const el=document.getElementById('tips'); if(!el) return;
  const checked=store.get('dpl.check',[]); const un=G.ch1.checklist.map((_,i)=>i).filter(i=>!checked.includes(i));
  el.innerHTML = un.length===G.ch1.checklist.length ? '' : un.length ? `<div class="tips"><b>체크하지 않은 항목에서 하나만 골라 시작해보세요</b><ul>${un.map(i=>`<li>${esc(G.ch1.tips[i])}</li>`).join('')}</ul></div>` : `<div class="tips">지금의 환경을 그대로 즐겨주세요. 아이가 새로 만드는 놀이를 9장에 기록해 보세요.</div>`;
}
function chProduct(prod){
  const intro={
    bead:{label:'CHAPTER 02',title:'트위스트 비즈로드\n놀이 20가지',img:['bead-components'],
      text:['트위스트 비즈로드의 핵심은 움직임, 연결, 흐름, 규칙, 시행착오예요. 구불구불한 길에 구슬을 굴리는 데서 끝나지 않고, 도미노를 세우고, 줄 세우고, 규칙을 만들고, 고장 난 길을 고치는 놀이로 이어져요.','구성품은 사진으로 확인한 것만 썼어요. 원형판 1개, 트위스트길 2개, 사람도미노 26개, 사각도미노 24개, 원목 큰구슬 15개, 원목 작은구슬 15개, 원목 정리 트레이. 사진 속 유리구슬은 이전 구성이고, 새로 제작된 세트는 모두 원목구슬이에요.','길 방향을 바꾸고 높이를 올리는 확장팩도 옵션으로 고를 수 있어요. 자세한 내용은 에필로그에 정리했어요. 확장팩 없이도 50가지 놀이는 모두 할 수 있어요.']},
    acrylic:{label:'CHAPTER 03',title:'리히트바우 아크릴블록\n놀이 20가지',img:['acr-shapes-light','a-wall-play2'],
      text:['리히트바우 아크릴블록의 핵심은 빛, 색, 공간, 도형, 구성, 상상이에요. 쌓기에서 멈추지 않고 그림자 그림, 색 실험, 건축 의뢰, 미술관 놀이로 넓혀가요.','빛과 그림자 놀이는 바닥과 벽에 생긴 그림자를 보는 간접 관찰로 안내해요. 해나 강한 조명을 직접 바라보지 않고, 블록을 직사광선 아래 오래 두지 않아요.']},
    combo:{label:'CHAPTER 04',title:'두 교구를 함께\n활용하는 놀이 10가지',img:[],
      text:['트위스트 비즈로드는 움직임과 흐름을 만들고, 리히트바우는 공간과 배경을 만들어요. 두 가지가 만나면 구슬이 지나가는 도시, 투명한 창고, 빛의 터널이 생겨요.','두 교구만 있으면 돼요. 받침은 사각도미노나 아크릴 블록으로, 빛은 창가 햇살로 만들어요.','두 교구를 함께 놓은 실제 사진은 아직 없어서, 놀이마다 설명용 그림으로 보여드려요. 두 교구의 크기가 맞는지는 놀이마다 직접 확인해 주세요.']}
  }[prod];
  const list=PLAYS.filter(p=>p.p===prod);
  const groups = prod==='combo'?[['',list]]:[['아이가 스스로 방향을 정하는 놀이',list.filter(p=>p.part==='child')],['부모와 함께 시작할 수 있는 놀이',list.filter(p=>p.part!=='child')]];
  return `<article class="wrap"><div class="ch-hero"><p class="label">${intro.label}</p><h1>${esc(intro.title)}</h1></div>
  <section style="padding-top:12px">${intro.text.map(t=>`<p>${esc(t)}</p>`).join('')}</section>
  <div class="gallery">${intro.img.map(v=>`<figure>${visual(v)}${v.startsWith('d-')?'<figcaption class="cap diagram">두 교구 조합 예시</figcaption>':`<figcaption>${esc(IMAGES[v].cap)}</figcaption>`}</figure>`).join('')}</div>
  ${prod!=='combo'?`<section style="padding-bottom:0">${shop(prod,'chapter')}</section>`:''}
  ${groups.map(g=>`<section>${g[0]?`<h2 style="margin-bottom:6px">${esc(g[0])}</h2>`:''}<ul class="plist">${g[1].map(item).join('')}</ul></section>`).join('')}
  </article>`;
}
function ch7text(){ return G.ch7.situations.map(s=>`[${s.s}]\n흔한 반응: ${s.usual}\n대신: ${s.instead}\n기다리기: ${s.wait}\n도움: ${s.help}`).join('\n\n'); }
function ch7(){ const c=G.ch7; return `<article class="wrap">${chHead(c)}<section style="padding-top:12px"><p>${esc(c.intro)}</p>
  <div class="btn-row no-print"><button class="btn small" data-act="copy-all7">전체 복사</button><button class="btn ghost small" data-act="save7">텍스트 파일로 저장</button></div>
  ${c.situations.map((s,i)=>`<div class="talk"><h3>${esc(s.s)}</h3><div class="usual">${esc(s.usual)}</div><div class="instead">${esc(s.instead)}</div><p class="sub"><b>기다리기</b>${esc(s.wait)}</p><p class="sub"><b>도움</b>${esc(s.help)}</p><button class="linkish no-print" data-copy7="${i}">이 말 복사</button></div>`).join('')}
  </section></article>`; }
function ch8(){ const c=G.ch8; return `<article class="wrap">${chHead(c)}<section style="padding-top:12px"><p>${esc(c.intro)}</p>
  ${c.elements.map((e,i)=>`<div class="env-item"><div class="no">${String(i+1).padStart(2,'0')}</div><div><h3>${esc(e.t)}</h3><p style="margin:0">${esc(e.d)}</p>${e.img?`<img src="${IMAGES[e.img].src}" alt="${esc(IMAGES[e.img].cap)}" loading="lazy"><p class="cap" style="padding:6px 0 0">${esc(IMAGES[e.img].cap)}</p>`:''}</div></div>`).join('')}
  </section><section><h2 style="margin-bottom:14px">${esc(c.threeTitle)}</h2><ol class="three">${c.three.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></section></article>`; }

/* ---------- ch9 records ---------- */
let recs = store.get('dpl.records',[]);
let pendingPhoto = '';
function ch9(){ const c=G.ch9; return `<article class="wrap">${chHead(c)}<section style="padding-top:12px"><p>${esc(c.intro)}</p><p class="notice">${esc(c.privacy)}</p>
  <form class="rec-form no-print" id="recForm" autocomplete="off">
    <label for="r-date">날짜</label><input id="r-date" type="date" required value="${new Date().toISOString().slice(0,10)}">
    <label for="r-name">놀이의 이름</label><input id="r-name" type="text" required maxlength="60" placeholder="아이가 붙인 이름 그대로">
    <label for="r-mat">사용한 재료</label><input id="r-mat" type="text" maxlength="120">
    <label for="r-first">아이가 처음 시도한 방법</label><textarea id="r-first" maxlength="600"></textarea>
    <label for="r-found">놀이하면서 새롭게 발견한 것</label><textarea id="r-found" maxlength="600"></textarea>
    <label for="r-word">기억하고 싶은 아이의 말</label><textarea id="r-word" maxlength="300"></textarea>
    <label for="r-photo">사진 또는 그림 (선택)</label><input id="r-photo" type="file" accept="image/*"><img id="r-prev" class="rec-photo-prev" alt="" hidden>
    <p class="small" style="margin-top:8px">아이 이름이나 생년월일은 적지 않아도 돼요.</p>
    <button class="btn full" type="submit" style="margin-top:8px">기록 저장</button>
  </form></section>
  <section><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h2>우리 아이 놀이 기록</h2>
  <div class="btn-row no-print"><button class="btn ghost small" data-act="exp-html">내보내기</button><button class="btn ghost small" data-act="exp-json">백업 파일</button><label class="btn ghost small" style="cursor:pointer">불러오기<input type="file" accept="application/json,.json" id="r-import" hidden></label></div></div>
  <div id="recList"></div></section>
  <p class="closing">${esc(c.closing)}</p></article>`; }
function renderRecs(){
  const el=document.getElementById('recList'); if(!el) return;
  if(!recs.length){ el.innerHTML='<div class="empty">아직 기록이 없어요.</div>'; return; }
  el.innerHTML = `<ul class="rec-list">${recs.map(r=>`<li class="rec" data-rec="${r.id}"><div class="small">${esc(r.date)}</div><h3>${esc(r.name)}</h3><dl>
    ${r.mat?`<dt>사용한 재료</dt><dd>${nl(r.mat)}</dd>`:''}${r.first?`<dt>처음 시도한 방법</dt><dd>${nl(r.first)}</dd>`:''}${r.found?`<dt>새롭게 발견한 것</dt><dd>${nl(r.found)}</dd>`:''}${r.word?`<dt>기억하고 싶은 아이의 말</dt><dd>“${nl(r.word)}”</dd>`:''}</dl>
    ${r.photo?`<img src="${r.photo}" alt="${esc(r.name)} 기록 사진">`:''}
    <div class="no-print"><button class="linkish" data-del="${r.id}">이 기록 삭제</button></div><div class="confirm" hidden data-confirm="${r.id}">이 기록을 지울까요? 지우면 되돌릴 수 없어요.<div class="btn-row" style="margin-top:8px"><button class="btn small" data-del-yes="${r.id}">삭제</button><button class="btn ghost small" data-del-no="${r.id}">취소</button></div></div></li>`).join('')}</ul>
    <div class="no-print" style="margin-top:12px"><button class="linkish" data-act="del-all">기록 모두 지우기</button><div class="confirm" hidden id="delAllBox">모든 기록을 지울까요? 먼저 '백업 파일'로 저장해 두는 걸 권해요.<div class="btn-row" style="margin-top:8px"><button class="btn small" data-act="del-all-yes">모두 삭제</button><button class="btn ghost small" data-act="del-all-no">취소</button></div></div></div>`;
}
function resizeImage(file){ return new Promise((res,rej)=>{ const fr=new FileReader(); fr.onload=()=>{ const img=new Image(); img.onload=()=>{ const max=900; let w=img.width,h=img.height; if(w>max||h>max){ const r=Math.min(max/w,max/h); w=Math.round(w*r); h=Math.round(h*r);} const c=document.createElement('canvas'); c.width=w;c.height=h; c.getContext('2d').drawImage(img,0,0,w,h); res(c.toDataURL('image/jpeg',0.72)); }; img.onerror=rej; img.src=fr.result; }; fr.onerror=rej; fr.readAsDataURL(file); }); }
function persistRecs(){ const ok=store.set('dpl.records',recs); if(!ok) toast('저장 공간이 부족해요. 사진 없이 저장하거나, 백업 후 이전 기록을 지워주세요.'); return ok; }
function exportHtml(){
  const body=recs.map(r=>`<article style="border-bottom:1px solid #ddd;padding:16px 0"><div style="color:#8A7765">${esc(r.date)}</div><h2 style="font-family:serif">${esc(r.name)}</h2>${r.mat?`<p><b>사용한 재료</b><br>${nl(r.mat)}</p>`:''}${r.first?`<p><b>처음 시도한 방법</b><br>${nl(r.first)}</p>`:''}${r.found?`<p><b>새롭게 발견한 것</b><br>${nl(r.found)}</p>`:''}${r.word?`<p><b>기억하고 싶은 아이의 말</b><br>“${nl(r.word)}”</p>`:''}${r.photo?`<img src="${r.photo}" style="max-width:100%;border-radius:8px">`:''}</article>`).join('');
  download(`51번째놀이_기록_${new Date().toISOString().slice(0,10)}.html`,`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>우리 아이가 발견한 51번째 놀이</title></head><body style="max-width:640px;margin:0 auto;padding:20px;font-family:sans-serif;line-height:1.7;background:#F7F3EB;color:#35332F"><p style="letter-spacing:.2em;color:#743D42">DINI TERRACE PLAY LAB</p><h1 style="font-family:serif">우리 아이가 발견한 51번째 놀이</h1>${body}</body></html>`,'text/html;charset=utf-8');
}

function chEpilogue(){
  const c=G.epilogue, b=CFG.products.bead, a=CFG.products.acrylic, mode=CFG.saleMode;
  const buy=(price,link,name,list)=> mode==='hidden'?'': mode==='closed'?`<p class="closed">${esc(CFG.closedMessage)}</p>`:`${price?priceHtml(price,list):''}${link?buyLink(name,link,'')+(CFG.salePeriod?`<p class="buy-period">공동구매 · ${esc(CFG.salePeriod)}</p>`:''):''}`;
  return `<article class="wrap">${chHead(c)}<section style="padding-top:12px"><p>${esc(c.intro)}</p>${CFG.salePeriod&&mode==='open'?`<p class="small">공동구매 기간: ${esc(CFG.salePeriod)}</p>`:''}</section>
  <div class="prod"><img src="${IMAGES[b.photo].src}" alt="${esc(b.name)}" loading="lazy" style="border-radius:12px"><p class="label" style="margin-top:16px">Twisted Beads Road</p><h2>${esc(b.name)}</h2>
    <h3>구성품</h3><ul>${b.components.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    ${b.addon?addonBox(b.addon):''}
    <h3>이런 놀이가 생겨요</h3><ul>${b.traits.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    <h3>이런 아이에게</h3><ul>${b.interests.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    <h3>수납과 관리</h3><ul>${b.care.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    <div style="margin-top:14px">${buy(b.price,b.link,b.name,b.listPrice)}</div></div>
  <div class="prod"><img src="${IMAGES[a.photo].src}" alt="${esc(a.name)}" loading="lazy" style="border-radius:12px"><p class="label" style="margin-top:16px">Lichtbau Acrylic Pastel Shape Blocks</p><h2>${esc(a.name)}</h2>
    <h3>30피스 · 49피스 비교</h3><div class="opts">${a.options.map(o=>`<div><img src="${IMAGES[o.photo].src}" alt="${esc(o.name)}" loading="lazy"><div class="ot"><b>${esc(o.name)}</b><br>${esc(o.pieces)}<br><span class="small">${esc(o.size)}</span>${mode==='open'&&o.price?`<div class="opt-price">${o.listPrice?`<s>${esc(o.listPrice)}</s>`:''}<b>공구가 ${esc(o.price)}</b></div>`:''}${mode==='open'&&o.link?`<a class="btn small" href="${esc(o.link)}" target="_blank" rel="noopener" style="margin-top:6px">자세히 보기</a>`:''}</div></div>`).join('')}</div>
    <p class="small">49피스는 같은 종류의 블록이 더 많아 큰 구조물과 가족 놀이에 여유가 있어요.</p>
    <h3>빛, 색, 공간 놀이</h3><ul>${a.traits.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    <h3>기존 블록과 다른 점</h3><p>${esc(a.difference)}</p>
    <h3>관리 방법</h3><ul>${a.care.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    <div style="margin-top:14px">${buy(priceText(a),a.link,a.name,'')}</div></div>
  <p class="small">이 가이드의 50가지 놀이는 모두 이 두 교구만으로 할 수 있어요. 바닥, 책상, 벽, 창가 햇살이면 충분해요.</p>
  <p class="closing">${esc(c.last)}</p></article>`;
}

V.print = ()=>`<div class="wrap"><section><div class="no-print"><p class="label">Print</p><h1 style="font-size:24px">인쇄 · PDF 저장용</h1><p class="muted">아래 버튼을 누른 뒤 인쇄 창에서 'PDF로 저장'을 고르면 파일로 저장돼요.</p><button class="btn" data-act="print">인쇄하기 / PDF 저장</button><hr class="thin"></div>
  <h1 class="print-only">DINI TERRACE PLAY LAB · 두 가지 교구, 50가지 놀이의 발견</h1>
  ${['bead','acrylic','combo'].map(pr=>`<h2 style="margin:24px 0 8px">${esc(PROD[pr])}</h2>${PLAYS.filter(p=>p.p===pr).map(p=>`<div class="pcard"><div class="pv">${visual(p.vis,p.t)}</div><div class="pno">PLAY ${pad(p.no)} · ${esc(PART_SHORT[p.part])} · ${esc(p.cat.join(', '))}</div><h3>${esc(p.t)}</h3><p>${esc(p.s)}</p><p><b>재료</b> ${esc(p.mat.join(', '))}${p.add.length?' / 추가: '+esc(p.add.join(', ')):''}</p><p><b>시작</b> ${esc(p.start)}</p><ol>${p.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p><b>한마디</b> ${esc(p.say.join(' / '))}</p><p><b>기다리기</b> ${esc(p.wait)}</p><p><b>도움</b> ${esc(p.help)}</p><p><b>확장</b> ${esc(p.ext)}</p><p><b>안전</b> ${esc([...(p.safe||[]),...COMMON_SAFE[p.p]].join(' '))}</p></div>`).join('')}`).join('')}
</section></div>`;

V.notfound = ()=>`<div class="wrap"><div class="empty">페이지를 찾을 수 없어요.<br><br><a class="btn ghost small" href="#/">홈으로</a></div></div>`;

/* ---------- router ---------- */
let lastHash = '';
function route(){
  const h = location.hash || '#/';
  if(lastHash) sess.set('dpl.scroll.'+lastHash, window.scrollY);
  const parts = h.replace(/^#\/?/,'').split('/');
  let html='', after=null, title='';
  switch(parts[0]){
    case '': html=V.home(); break;
    case 'toc': html=V.toc(); title='목차'; break;
    case 'find': html=V.find(); after=renderResults; title='놀이 찾기'; break;
    case 'play': html=V.play(parts[1]); title=(byId[parts[1]]||{}).t; break;
    case 'best': html=parts[1]?V.best(parts[1]):V.bestList()+chNav('#/best'); title='BEST 8'; break;
    case 'saved': html=V.saved(); title='저장한 놀이'; break;
    case 'today': html=V.today(); after=renderToday; title='오늘의 놀이'; break;
    case 'ch': html=V.ch(parts[1])+chNav('#/ch/'+parts[1]); after = parts[1]==='1'?renderTips: parts[1]==='8'?renderRecs:null; break;
    case 'print': html=V.print(); title='인쇄'; break;
    default: html=V.notfound();
  }
  app.innerHTML = html + footer(); if(after) after();
  document.title = (title?title+' · ':'') + 'DINI TERRACE PLAY LAB';
  const nav = {'':'home','find':'find','play':'find','best':'best','saved':'saved'}[parts[0]];
  document.querySelectorAll('.bnav a').forEach(a=>{ if(a.dataset.nav===nav) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  const y = sess.get('dpl.scroll.'+h, 0);
  window.scrollTo(0, (['find','saved','best','ch',''].includes(parts[0]) && !parts[1]) || parts[0]==='ch' ? y : 0);
  lastHash = h;
}
window.addEventListener('hashchange', route);
window.addEventListener('pagehide', ()=>{ if(lastHash) sess.set('dpl.scroll.'+lastHash, window.scrollY); });

/* ---------- events ---------- */
document.addEventListener('click', e=>{
  const t=e.target.closest('button,[data-search]'); if(!t) return;
  if(t.dataset.save){ e.preventDefault(); toggleSave(t.dataset.save); if(location.hash==='#/saved'){ app.innerHTML=V.saved()+footer(); } return; }
  if(t.dataset.f){
    const g=t.dataset.f, v=t.dataset.v;
    if(g==='prod') filters.prod=v; else { const arr=filters[g]; const i=arr.indexOf(v); if(i>=0) arr.splice(i,1); else arr.push(v); }
    if(g==='prod') t.parentElement.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===t)); else t.setAttribute('aria-pressed',filters[g].includes(v));
    saveFilters(); renderResults(); return;
  }
  if(t.dataset.t){ const g=t.dataset.t; todayPick[g]=t.dataset.v; t.parentElement.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===t)); sess.set('dpl.today',todayPick); return; }
  if(t.dataset.search!==undefined){ filters={q:t.dataset.search,prod:'all',cats:[],parts:[]}; saveFilters(); sess.set('dpl.scroll.#/find',0); location.hash='#/find'; return; }
  if(t.dataset.copy7!==undefined){ const s=G.ch7.situations[+t.dataset.copy7]; copyText(`[${s.s}]\n${s.instead}\n기다리기: ${s.wait}\n도움: ${s.help}`); return; }
  if(t.dataset.del){ document.querySelector(`[data-confirm="${t.dataset.del}"]`).hidden=false; return; }
  if(t.dataset.delNo){ document.querySelector(`[data-confirm="${t.dataset.delNo}"]`).hidden=true; return; }
  if(t.dataset.delYes){ recs=recs.filter(r=>r.id!==t.dataset.delYes); persistRecs(); renderRecs(); toast('기록을 지웠어요'); return; }
  switch(t.dataset.act){
    case 'clear-q': filters.q=''; saveFilters(); const q=document.getElementById('q'); q.value=''; q.focus(); renderResults(); break;
    case 'reset-f': filters={q:'',prod:'all',cats:[],parts:[]}; saveFilters(); app.innerHTML=V.find()+footer(); renderResults(); break;
    case 'pick': pick(); break;
    case 'copy-all7': copyText(ch7text()); break;
    case 'save7': download('디니테라스_부모의_놀이언어.txt', '아이의 놀이를 열어주는 부모의 말 — DINI TERRACE PLAY LAB\n\n'+ch7text()); break;
    case 'exp-html': if(!recs.length){toast('내보낼 기록이 없어요');break;} exportHtml(); break;
    case 'exp-json': if(!recs.length){toast('백업할 기록이 없어요');break;} download(`51번째놀이_백업_${new Date().toISOString().slice(0,10)}.json`, JSON.stringify({app:'dini-play-lab',v:1,records:recs}), 'application/json'); break;
    case 'del-all': document.getElementById('delAllBox').hidden=false; break;
    case 'del-all-no': document.getElementById('delAllBox').hidden=true; break;
    case 'del-all-yes': recs=[]; persistRecs(); renderRecs(); toast('기록을 모두 지웠어요'); break;
    case 'print': window.print(); break;
  }
});
let qT;
document.addEventListener('input', e=>{
  if(e.target.id==='q'){ clearTimeout(qT); qT=setTimeout(()=>{ filters.q=e.target.value.trim(); saveFilters(); renderResults(); },150); }
});
document.addEventListener('change', async e=>{
  const t=e.target;
  if(t.dataset.check!==undefined){ let c=store.get('dpl.check',[]); const i=+t.dataset.check; c=t.checked?[...new Set([...c,i])]:c.filter(x=>x!==i); store.set('dpl.check',c); renderTips(); }
  if(t.id==='r-photo'){ const f=t.files[0]; const prev=document.getElementById('r-prev'); if(!f){pendingPhoto='';prev.hidden=true;return;} try{ pendingPhoto=await resizeImage(f); prev.src=pendingPhoto; prev.hidden=false; }catch(err){ pendingPhoto=''; toast('사진을 읽지 못했어요'); } }
  if(t.id==='r-import'){ const f=t.files[0]; if(!f) return; try{ const data=JSON.parse(await f.text()); const list=Array.isArray(data)?data:data.records; if(!Array.isArray(list)) throw 0; const ids=new Set(recs.map(r=>r.id)); const add=list.filter(r=>r&&r.id&&r.name&&!ids.has(r.id)); recs=[...add,...recs]; persistRecs(); renderRecs(); toast(`${add.length}개 기록을 불러왔어요`); }catch(err){ toast('백업 파일을 읽지 못했어요'); } t.value=''; }
});
document.addEventListener('submit', e=>{
  if(e.target.id!=='recForm') return; e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  const r={id:'r'+Date.now().toString(36), date:v('r-date'), name:v('r-name'), mat:v('r-mat'), first:v('r-first'), found:v('r-found'), word:v('r-word'), photo:pendingPhoto};
  if(!r.name){ toast('놀이 이름을 적어주세요'); return; }
  recs.unshift(r);
  if(!persistRecs()){ recs.shift(); return; }
  pendingPhoto=''; e.target.reset(); document.getElementById('r-date').value=new Date().toISOString().slice(0,10); document.getElementById('r-prev').hidden=true;
  renderRecs(); toast('기록을 저장했어요');
});

route();
})();
