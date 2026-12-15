/* Layered Studio · 웹사이트 템플릿 — 갤러리 + 편집기 화면
   index.html 의 /sites 화면이 window.LSites.mount(요소,{toast,track}) 로 부릅니다. */
(function(){
'use strict';
const X=window.LSX;
const {S,DEF,esc,getP,setP,clone,icon}=X;
const DEV={desktop:1280,tablet:820,mobile:390};
const HTI='https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js';
let host=null,deps={toast:m=>alert(m),track:()=>{}};
let site=null,siteId=null,sel=null,device='desktop',hist=[],hi=-1,ed=null,ifr=null,idoc=null,typing=false,saveT=0,scale=1,catF='all';

/* ---------- 저장 (IndexedDB, 브라우저에만) ---------- */
const DB={db:null,
  open(){return this.db||(this.db=new Promise((res,rej)=>{const r=indexedDB.open('ls_sites',1);r.onupgradeneeded=()=>r.result.createObjectStore('s',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
  async tx(mode,fn){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('s',mode),st=t.objectStore('s');const r=fn(st);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})},
  all(){return this.tx('readonly',s=>s.getAll())},get(id){return this.tx('readonly',s=>s.get(id))},
  put(v){return this.tx('readwrite',s=>s.put(v))},del(id){return this.tx('readwrite',s=>s.delete(id))}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function ago(t){const m=Math.floor((Date.now()-t)/60000);if(m<1)return '방금 전';if(m<60)return m+'분 전';const h=Math.floor(m/60);if(h<24)return h+'시간 전';const d=Math.floor(h/24);if(d<7)return d+'일 전';return new Date(t).toLocaleDateString('ko-KR')}

/* ---------- 화면 스타일 ---------- */
const UI_CSS=`
.lsx-intro{color:#6b6b76;margin:-12px 0 28px;font-size:15px;line-height:1.6}
.lsx-h3{font-size:18px;font-weight:700;margin:8px 0 16px;letter-spacing:-.3px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.lsx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:26px 20px;margin-bottom:44px}
.lsx-card{display:block;text-align:left;border:0;background:none;padding:0;cursor:pointer;font:inherit;color:inherit;position:relative}
.lsx-th{position:relative;aspect-ratio:4/3;border-radius:14px;overflow:hidden;border:1px solid #e9e9ee;background:#f6f6f8;transition:transform .2s,box-shadow .2s}
.lsx-card:hover .lsx-th{transform:translateY(-3px);box-shadow:0 18px 40px -18px rgba(0,0,0,.28)}
.lsx-th iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0;pointer-events:none;background:#fff}
.lsx-th .lsx-go{position:absolute;inset:auto 12px 12px auto;background:#111;color:#fff;border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;opacity:0;transition:opacity .2s}
.lsx-card:hover .lsx-go{opacity:1}
.lsx-cn{font-weight:700;font-size:15.5px;margin-top:12px;letter-spacing:-.2px}.lsx-cd{color:#6b6b76;font-size:13.5px;margin-top:3px;line-height:1.5}
.lsx-x{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.92);box-shadow:0 1px 4px rgba(0,0,0,.15);cursor:pointer;font-size:15px;opacity:0;transition:opacity .15s;z-index:2}
.lsx-card:hover .lsx-x{opacity:1}
.lsx-blank .lsx-th{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;color:#6b6b76;border-style:dashed;background:#fff;font-weight:600}
.lsx-blank .lsx-th b{font-size:30px;font-weight:300;color:#111}
.lsx-ed *,.lsx-ed *::before,.lsx-ed *::after,.lsx-mod *{box-sizing:border-box}
.lsx-ed{position:fixed;inset:0;z-index:60;background:#ececf0;display:grid;grid-template-columns:250px minmax(0,1fr) 300px;grid-template-rows:60px minmax(0,1fr);font-family:'Pretendard','Noto Sans KR',system-ui,sans-serif;font-size:13.5px;color:#111114}
.lsx-ed button{font:inherit;color:inherit;cursor:pointer}
.lsx-ed input,.lsx-ed select,.lsx-ed textarea{font:inherit;color:inherit}
.lsx-top{grid-column:1/-1;display:flex;align-items:center;gap:10px;padding:0 14px;background:#fff;border-bottom:1px solid #e6e6ea}
.lsx-b{height:36px;padding:0 13px;border-radius:9px;border:1px solid #e3e3e8;background:#fff;font-weight:600;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}
.lsx-b:hover{background:#f4f4f6}.lsx-b:disabled{opacity:.35;cursor:default}
.lsx-b.pri{background:#111;border-color:#111;color:#fff}.lsx-b.pri:hover{background:#333}
.lsx-nm{border:0;font-size:16px;font-weight:700;padding:6px 8px;border-radius:8px;width:220px;outline:none;letter-spacing:-.3px}.lsx-nm:focus{background:#f3f3f6}
.lsx-sv{color:#8b8b95;font-size:12px;white-space:nowrap}
.lsx-sp{flex:1}
.lsx-seg{display:flex;background:#f1f1f4;border-radius:10px;padding:3px}.lsx-seg button{border:0;background:none;height:30px;padding:0 12px;border-radius:8px;font-weight:600;color:#6b6b76}.lsx-seg button.on{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.1)}
.lsx-dd{position:relative}.lsx-menu{position:absolute;right:0;top:44px;background:#fff;border:1px solid #e6e6ea;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.14);padding:6px;width:270px;z-index:5}
.lsx-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:10px 12px;border-radius:8px}.lsx-menu button:hover{background:#f4f4f6}.lsx-menu small{display:block;color:#8b8b95;font-size:12px;margin-top:2px}
.lsx-l,.lsx-r2{background:#fff;overflow:auto;min-height:0}.lsx-l{border-right:1px solid #e6e6ea;padding:14px 10px}.lsx-r2{border-left:1px solid #e6e6ea;padding:16px}
.lsx-lh{font-weight:700;font-size:12px;color:#8b8b95;padding:4px 8px 10px;letter-spacing:.02em}
.lsx-li{display:flex;align-items:center;gap:6px;padding:0 6px 0 10px;height:38px;border-radius:9px;cursor:pointer;font-weight:500}
.lsx-li:hover{background:#f4f4f6}.lsx-li.on{background:#efeaff;color:#5a3df0;font-weight:700}
.lsx-li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lsx-li em{font-style:normal;color:#a0a0aa;font-size:11px;width:18px}
.lsx-li .lsx-ib{display:none}.lsx-li:hover .lsx-ib,.lsx-li.on .lsx-ib{display:inline-flex}
.lsx-ib{width:24px;height:24px;border:0;background:none;border-radius:6px;font-size:12px;color:#6b6b76;display:inline-flex;align-items:center;justify-content:center;flex:none}.lsx-ib:hover{background:#e7e7ec;color:#111}
.lsx-add{width:100%;margin-top:10px;height:40px;border:1.5px dashed #d6d6de;border-radius:10px;background:none;font-weight:600;color:#55555f}.lsx-add:hover{border-color:#6d4aff;color:#6d4aff}
.lsx-c{overflow:auto;min-height:0;padding:32px;position:relative}
.lsx-fw{margin:0 auto;position:relative;box-shadow:0 10px 40px -10px rgba(0,0,0,.25);background:#fff;border-radius:4px;overflow:hidden}
.lsx-fw iframe{border:0;display:block;transform-origin:0 0;background:#fff}
.lsx-tip{max-width:560px;margin:0 auto 16px;text-align:center;color:#7a7a85;font-size:12.5px}
.lsx-r2 h4{margin:0 0 4px;font-size:15px;font-weight:700;letter-spacing:-.2px}
.lsx-r2 .lsx-sub{color:#8b8b95;font-size:12px;margin-bottom:16px;line-height:1.5}
.lsx-g{border-top:1px solid #efeff2;padding:14px 0 6px}.lsx-g:first-of-type{border-top:0;padding-top:4px}
.lsx-gl{font-size:11.5px;font-weight:700;color:#8b8b95;margin-bottom:10px;letter-spacing:.02em}
.lsx-f{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}.lsx-f>label{color:#44444c;flex:none}
.lsx-f input[type=text],.lsx-f select,.lsx-w input[type=text],.lsx-w textarea,.lsx-w select{width:100%;height:34px;border:1px solid #e3e3e8;border-radius:8px;padding:0 10px;background:#fff;outline:none}
.lsx-w textarea{height:64px;padding:8px 10px;resize:vertical}
.lsx-f select{width:150px}.lsx-w{margin-bottom:12px}.lsx-w>label{display:block;color:#44444c;margin-bottom:6px}
.lsx-f input[type=range]{width:130px;accent-color:#6d4aff}
.lsx-f input:focus,.lsx-w input:focus,.lsx-w textarea:focus,.lsx-f select:focus{border-color:#6d4aff}
.lsx-col{display:flex;align-items:center;gap:8px}.lsx-col input[type=color]{width:30px;height:30px;border:1px solid #e3e3e8;border-radius:8px;padding:2px;background:#fff;cursor:pointer}.lsx-col code{font-size:11.5px;color:#8b8b95;width:58px}
.lsx-chk{display:flex;align-items:center;gap:8px;margin-bottom:9px;cursor:pointer;color:#33333a}.lsx-chk input{accent-color:#6d4aff;width:15px;height:15px}
.lsx-pal{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
.lsx-pal button{height:34px;border-radius:9px;border:1px solid #e3e3e8;padding:0;overflow:hidden;display:flex}.lsx-pal button i{flex:1}
.lsx-phs{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:8px}.lsx-phs button{aspect-ratio:1;border-radius:7px;border:1px solid #e3e3e8;padding:0}
.lsx-ics{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.lsx-ics button{aspect-ratio:1;border:1px solid #e9e9ee;border-radius:8px;background:#fff;display:flex;align-items:center;justify-content:center}.lsx-ics button:hover{border-color:#6d4aff;color:#6d4aff}.lsx-ics svg{width:18px;height:18px}
.lsx-items{display:grid;gap:4px}.lsx-it{display:flex;align-items:center;gap:2px;padding:0 2px 0 10px;min-height:32px;border-radius:8px;background:#f6f6f8}.lsx-it span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px}
.lsx-it small{color:#8b8b95;font-size:11px;white-space:nowrap;margin-right:2px}
.lsx-pl{display:inline-flex;align-items:center;justify-content:center;height:30px;padding:0 12px;border-radius:8px;border:1px solid #e3e3e8;background:#fff;font-weight:600;font-size:12.5px;margin-top:6px}
.lsx-acts{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:4px}
.lsx-acts .lsx-b{justify-content:center;height:34px;font-size:12.5px}.lsx-b.del{color:#e5484d}
.lsx-back{border:0;background:none;color:#6d4aff;font-weight:600;padding:0;margin-bottom:12px}
.lsx-mod{position:fixed;inset:0;background:rgba(17,17,20,.42);z-index:70;display:flex;align-items:center;justify-content:center;padding:24px}
.lsx-mb{background:#fff;border-radius:18px;width:min(720px,100%);max-height:86vh;overflow:auto;padding:24px}
.lsx-mb h3{margin:0 0 4px;font-size:19px}.lsx-mb p{color:#6b6b76;margin:0 0 18px}
.lsx-sg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.lsx-sg button{border:1px solid #e6e6ea;background:#fff;border-radius:12px;padding:14px;text-align:left;font-weight:700}.lsx-sg button:hover{border-color:#6d4aff;background:#faf8ff}.lsx-sg small{display:block;font-weight:400;color:#8b8b95;margin-top:3px;font-size:12px}
.lsx-ai .lsx-mb{width:min(820px,100%)}.lsx-ai textarea{width:100%;height:46vh;border:1px solid #e3e3e8;border-radius:12px;padding:14px;font:12.5px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;color:#33333a;background:#fafafb;resize:vertical;outline:none}
.lsx-aio{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.lsx-aio button{height:36px;padding:0 14px;border-radius:999px;border:1px solid #e3e3e8;background:#fff;font-weight:600}.lsx-aio button.on{background:#111;border-color:#111;color:#fff}
.lsx-aif{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px}.lsx-aif .lsx-chk{margin:0 auto 0 0}
.lsx-busy{position:fixed;inset:0;z-index:80;background:rgba(255,255,255,.7);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;font-family:'Pretendard',sans-serif}
@media (max-width:1100px){.lsx-ed{grid-template-columns:210px minmax(0,1fr) 270px}.lsx-nm{width:150px}.lsx-tablet-hide{display:none}}
`;
function injectCSS(){if(document.getElementById('lsx-css'))return;const s=document.createElement('style');s.id='lsx-css';s.textContent=UI_CSS;document.head.appendChild(s)}

/* 편집 화면 iframe 안에서만 쓰는 스타일 */
const EDIT_CSS=`[data-s]{cursor:default}[data-s]:hover{box-shadow:inset 0 0 0 2px rgba(109,74,255,.35)}[data-s].lsx-on{box-shadow:inset 0 0 0 2px #6d4aff}
.s-nav{position:relative!important}
[data-e]{outline:none;cursor:text;border-radius:3px;min-width:12px}[data-e]:hover{box-shadow:0 0 0 1px rgba(109,74,255,.55)}[data-e]:focus{box-shadow:0 0 0 2px #6d4aff}
[data-e]:empty::before{content:'여기에 입력';opacity:.35}
[data-img]{cursor:pointer}[data-img]:hover::after{content:'클릭해서 사진 바꾸기';position:absolute;right:12px;bottom:12px;background:rgba(17,17,20,.82);color:#fff;font:600 12px/1 sans-serif;padding:8px 10px;border-radius:8px;z-index:3}
.hf-bg[data-img]:hover::after{top:96px;bottom:auto}
[data-icon]{cursor:pointer}[data-icon]:hover{box-shadow:0 0 0 2px rgba(109,74,255,.55)}
.lsx-pick{box-shadow:0 0 0 3px #6d4aff!important}`;

/* ---------- 갤러리 ---------- */
function thumbHTML(s){return '<div class="lsx-th"><iframe tabindex="-1" aria-hidden="true" loading="lazy" sandbox="allow-same-origin" srcdoc="'+esc(X.buildHTML(s,'edit'))+'"></iframe><span class="lsx-go">편집하기 →</span></div>'}
function fitThumbs(root){
  root.querySelectorAll('.lsx-th iframe').forEach(f=>{const th=f.parentNode,w=th.clientWidth;if(!w)return;const k=w/1280;f.style.width='1280px';f.style.height=(th.clientHeight/k)+'px';f.style.transform='scale('+k+')'});
}
async function renderGallery(){
  if(!host)return;
  let mine=[];try{mine=(await DB.all()).sort((a,b)=>b.updated-a.updated)}catch(e){}
  const tpls=X.TEMPLATES.filter(t=>catF==='all'||t.cat===catF);
  host.innerHTML='<div class="wh"><h2>웹사이트</h2><div style="display:flex;gap:8px"><button class="btn sm" data-lsx-blank>빈 페이지로 시작</button></div></div>'
   +'<p class="lsx-intro">템플릿을 고르고 글·사진·색을 바꾸면, 바로 올릴 수 있는 <b>HTML 파일</b>과 시안용 <b>전체 화면 PNG</b>로 내려받을 수 있어요.</p>'
   +(mine.length?'<div class="lsx-h3">내 웹사이트</div><div class="lsx-grid">'+mine.map(m=>'<div class="lsx-card" data-lsx-open="'+m.id+'" role="button" tabindex="0"><button class="lsx-x" data-lsx-del="'+m.id+'" title="삭제" aria-label="삭제">✕</button>'+thumbHTML(m.site)+'<div class="lsx-cn">'+esc(m.name||'이름 없음')+'</div><div class="lsx-cd">'+ago(m.updated)+' 수정</div></div>').join('')+'</div>':'')
   +'<div class="lsx-h3">템플릿 <span class="chips">'+X.CATS.map(c=>'<button class="chip2'+(catF===c[0]?' on':'')+'" data-lsx-cat="'+c[0]+'">'+c[1]+'</button>').join('')+'</span></div>'
   +'<div class="lsx-grid">'+tpls.map(t=>'<button class="lsx-card" data-lsx-tpl="'+t.id+'">'+thumbHTML(t.site)+'<div class="lsx-cn">'+esc(t.name)+'</div><div class="lsx-cd">'+esc(t.desc)+'</div></button>').join('')
   +(catF==='all'?'<button class="lsx-card lsx-blank" data-lsx-blank><div class="lsx-th"><b>+</b>빈 페이지</div><div class="lsx-cn">처음부터 만들기</div><div class="lsx-cd">메뉴 · 메인 · 하단만 있는 빈 페이지</div></button>':'')+'</div>';
  requestAnimationFrame(()=>fitThumbs(host));
}
function onHostClick(e){
  const t=e.target;
  const c=t.closest('[data-lsx-cat]');if(c){catF=c.dataset.lsxCat;renderGallery();return}
  const d=t.closest('[data-lsx-del]');if(d){e.stopPropagation();if(confirm('이 웹사이트를 삭제할까요? 되돌릴 수 없어요.')){DB.del(d.dataset.lsxDel).then(renderGallery);deps.toast('삭제했어요')}return}
  const o=t.closest('[data-lsx-open]');if(o){DB.get(o.dataset.lsxOpen).then(r=>{if(r)openEditor(r.site,r.id)});return}
  const tp=t.closest('[data-lsx-tpl]');if(tp){const tpl=X.TEMPLATES.find(x=>x.id===tp.dataset.lsxTpl);const s=clone(tpl.site);s.tpl=tpl.id;deps.track('site_start',{tpl:tpl.id});openEditor(s,null);return}
  if(t.closest('[data-lsx-blank]')){const s=X.blankSite();s.tpl='blank';deps.track('site_start',{tpl:'blank'});openEditor(s,null)}
}

/* ---------- 편집기 ---------- */
function openEditor(s,id){
  site=s;siteId=id||uid();sel=null;hist=[JSON.stringify(site)];hi=0;device='desktop';
  if(ed)ed.remove();
  ed=document.createElement('div');ed.className='lsx-ed';
  ed.innerHTML='<header class="lsx-top"><button class="lsx-b" data-x="back" title="목록으로">← 목록</button><input class="lsx-nm" aria-label="웹사이트 이름" maxlength="60"><span class="lsx-sv"></span><span class="lsx-sp"></span>'
   +'<div class="lsx-seg" role="group" aria-label="화면 크기"><button data-dev="desktop" class="on">데스크톱</button><button data-dev="tablet">태블릿</button><button data-dev="mobile">모바일</button></div><span class="lsx-sp"></span>'
   +'<button class="lsx-b" data-x="undo" title="되돌리기 (Ctrl+Z)">↶</button><button class="lsx-b" data-x="redo" title="다시 실행 (Ctrl+Shift+Z)">↷</button><button class="lsx-b lsx-tablet-hide" data-x="preview">미리보기</button>'
   +'<div class="lsx-dd"><button class="lsx-b pri" data-x="expmenu">내보내기 ▾</button><div class="lsx-menu" hidden>'
   +'<button data-x="html">HTML 파일 다운로드<small>그대로 호스팅에 올리면 사이트가 돼요 (반응형)</small></button>'
   +'<button data-x="png-desktop">전체 화면 PNG · 데스크톱<small>가로 1440px, 디자인 시안·공유용</small></button>'
   +'<button data-x="png-mobile">전체 화면 PNG · 모바일<small>가로 390px</small></button><button data-x="ai">✦ AI에게 넘기기<small>디자인 설명 + 요청 문장 + HTML을 한 번에 복사</small></button></div></div></header>'
   +'<aside class="lsx-l"><div class="lsx-lh">섹션</div><div class="lsx-ls"></div><button class="lsx-add" data-x="add">+ 섹션 추가</button></aside>'
   +'<main class="lsx-c"><p class="lsx-tip">글자는 화면에서 바로 클릭해 고치고, 사진·버튼·색은 클릭한 뒤 오른쪽에서 바꿔요.</p><div class="lsx-fw"><iframe title="웹사이트 편집 화면"></iframe></div></main>'
   +'<aside class="lsx-r2"></aside>';
  (host.closest('.pv')||document.body).appendChild(ed);
  const nm=ed.querySelector('.lsx-nm');nm.value=site.name||'';
  nm.addEventListener('input',()=>{site.name=nm.value;queueSave()});nm.addEventListener('change',pushHist);
  ed.addEventListener('click',onEdClick);
  ed.querySelector('.lsx-r2').addEventListener('input',onPanelInput);
  ed.querySelector('.lsx-r2').addEventListener('change',onPanelChange);
  ifr=ed.querySelector('iframe');
  ifr.addEventListener('load',initFrame,{once:true});
  ifr.srcdoc='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+X.CSS+'</style><style id="lsx-th"></style><style>'+EDIT_CSS+'</style></head><body></body></html>';
  updSaved(id?'저장됨':'');renderLayers();renderPanel();setUndo();
  if(!id)saveNow();
}
function closeEditor(){if(!ed)return;flushSave();ed.remove();ed=null;ifr=null;idoc=null;site=null;renderGallery()}

function initFrame(){
  idoc=ifr.contentDocument;
  idoc.addEventListener('input',onFrameInput);
  idoc.addEventListener('click',onFrameClick,true);
  idoc.addEventListener('keydown',onFrameKey);
  idoc.addEventListener('focusout',()=>{if(typing){typing=false;pushHist()}});
  idoc.addEventListener('paste',e=>{const el=e.target.closest&&e.target.closest('[data-e]');if(!el)return;e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text/plain');idoc.execCommand('insertText',false,el.hasAttribute('data-sl')?t.replace(/\s*\n\s*/g,' '):t)});
  idoc.addEventListener('submit',e=>e.preventDefault(),true);
  try{new ifr.contentWindow.ResizeObserver(()=>fit()).observe(idoc.body)}catch(e){}
  renderFrame();
}
const PTO=(()=>{const d=document.createElement('div');d.contentEditable='plaintext-only';return d.contentEditable==='plaintext-only'})();
function renderFrame(){
  if(!idoc)return;
  
  const fl=idoc.getElementById('lsx-fonts')||idoc.head.appendChild(Object.assign(idoc.createElement('div'),{id:'lsx-fonts'}));
  const nf=X.fontHead(site.theme,'edit');if(fl.dataset.k!==nf){fl.dataset.k=nf;fl.innerHTML=nf}
  idoc.getElementById('lsx-th').textContent=X.themeCSS(site.theme);
  idoc.body.innerHTML=X.renderBody(site,true);
  idoc.querySelectorAll('[data-e]').forEach(el=>el.setAttribute('contenteditable',PTO?'plaintext-only':'true'));
  idoc.querySelectorAll('img').forEach(im=>im.addEventListener('load',fit));
  markSel();fit();
}
function fit(){
  if(!ifr||!idoc||!ed)return;
  const W=DEV[device],c=ed.querySelector('.lsx-c'),avail=c.clientWidth-64;
  scale=Math.min(1,avail/W);
  ifr.style.width=W+'px';
  const H=Math.max(idoc.documentElement.scrollHeight,idoc.body.scrollHeight,400);
  ifr.style.height=H+'px';ifr.style.transform='scale('+scale+')';
  const fw=ed.querySelector('.lsx-fw');fw.style.width=(W*scale)+'px';fw.style.height=(H*scale)+'px';
}
function markSel(){
  if(!idoc)return;
  idoc.querySelectorAll('.lsx-on,.lsx-pick').forEach(e=>e.classList.remove('lsx-on','lsx-pick'));
  if(!sel)return;
  const se=idoc.querySelector('[data-s="'+sel.s+'"]');if(!se)return;se.classList.add('lsx-on');
  const q=sel.img?'[data-img="'+sel.img+'"]':sel.link?'[data-link="'+sel.link+'"]':sel.icon?'[data-icon="'+sel.icon+'"]':null;
  if(q){const p=se.querySelector(q);if(p)p.classList.add('lsx-pick')}
}

/* iframe 안 이벤트 */
function onFrameInput(e){
  const el=e.target.closest&&e.target.closest('[data-e]');if(!el)return;
  const se=el.closest('[data-s]');if(!se)return;
  let v=el.innerText.replace(/ /g,' ');if(el.hasAttribute('data-sl'))v=v.replace(/\n/g,' ');else v=v.replace(/\n$/,'');
  setP(site.sections[+se.dataset.s],el.dataset.e,v);typing=true;queueSave();
  if(sel&&+se.dataset.s===sel.s&&ed)renderLayers();
}
function onFrameKey(e){
  const el=e.target.closest&&e.target.closest('[data-e]');
  if(el&&e.key==='Enter'&&el.hasAttribute('data-sl')){e.preventDefault();return}
  if(el&&e.key==='Escape'){el.blur();return}
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!el){e.preventDefault();e.shiftKey?redo():undo()}
}
function onFrameClick(e){
  const t=e.target;
  if(t.closest('a,button,summary'))e.preventDefault();
  const se=t.closest('[data-s]');if(!se){select(null);return}
  const img=t.closest('[data-img]'),lk=t.closest('[data-link]'),ic=t.closest('[data-icon]');
  select({s:+se.dataset.s,img:img?img.dataset.img:null,link:lk?lk.dataset.link:null,icon:ic?ic.dataset.icon:null});
}
function select(s){sel=s;markSel();renderLayers();renderPanel()}

/* ---------- 왼쪽: 섹션 목록 ---------- */
function secLabel(s){const n=(S[s.type]||{}).name||s.type;return n}
function renderLayers(){
  if(!ed)return;
  ed.querySelector('.lsx-ls').innerHTML=site.sections.map((s,i)=>'<div class="lsx-li'+(sel&&sel.s===i?' on':'')+'" data-li="'+i+'"><em>'+(i+1)+'</em><span>'+esc(secLabel(s))+'</span><button class="lsx-ib" data-x="up" data-i="'+i+'" title="위로">↑</button><button class="lsx-ib" data-x="down" data-i="'+i+'" title="아래로">↓</button><button class="lsx-ib" data-x="dup" data-i="'+i+'" title="복제">⧉</button><button class="lsx-ib" data-x="del" data-i="'+i+'" title="삭제">✕</button></div>').join('');
}
function scrollToSec(i){if(!idoc)return;const se=idoc.querySelector('[data-s="'+i+'"]');if(!se)return;const c=ed.querySelector('.lsx-c'),fw=ed.querySelector('.lsx-fw');c.scrollTo({top:fw.offsetTop+se.offsetTop*scale-20,behavior:'smooth'})}
function moveSec(i,d){const j=i+d;if(j<0||j>=site.sections.length)return;const a=site.sections;[a[i],a[j]]=[a[j],a[i]];sel={s:j};commit()}

/* ---------- 오른쪽: 속성 패널 ---------- */
const PALS=[
 ['흑백',{bg:'#ffffff',fg:'#111114',acc:'#111114',accfg:'#ffffff',alt:'#f4f4f5',dark:'#111114',darkfg:'#ffffff'}],
 ['인디고',{bg:'#ffffff',fg:'#10122b',acc:'#4f46e5',accfg:'#ffffff',alt:'#f4f5fb',dark:'#10122b',darkfg:'#ffffff'}],
 ['연두',{bg:'#ffffff',fg:'#141414',acc:'#141414',accfg:'#e0ffba',alt:'#f3fbe8',dark:'#141414',darkfg:'#e0ffba'}],
 ['테라코타',{bg:'#fbf6ee',fg:'#3a2a1d',acc:'#c2622f',accfg:'#fffaf2',alt:'#f3e7d6',dark:'#2a1d13',darkfg:'#fbf6ee'}],
 ['숲',{bg:'#f2efe8',fg:'#1f241f',acc:'#2f4a3a',accfg:'#f2efe8',alt:'#e6e1d6',dark:'#1f241f',darkfg:'#f2efe8'}],
 ['나이트',{bg:'#0b0b12',fg:'#f4f4f7',acc:'#c6ff3d',accfg:'#0b0b12',alt:'#15151f',dark:'#000000',darkfg:'#f4f4f7'}],
 ['코랄',{bg:'#ffffff',fg:'#1c1b22',acc:'#ff6b4a',accfg:'#ffffff',alt:'#fff3ee',dark:'#1c1b22',darkfg:'#ffffff'}],
 ['라벤더',{bg:'#ece7ff',fg:'#1f1538',acc:'#1f1538',accfg:'#ffffff',alt:'#e0d8ff',dark:'#1f1538',darkfg:'#ffffff'}]];
const COLS=[['bg','배경'],['fg','글자'],['acc','강조색'],['accfg','강조색 위 글자'],['alt','보조 배경'],['dark','어두운 배경'],['darkfg','어두운 배경 글자']];
const BGS=[['d','기본'],['alt','보조'],['acc','강조색'],['dark','어둡게']];
const ARRN={items:'항목',plans:'요금제',groups:'분류',links:'링크',bullets:'체크 목록',socials:'SNS 링크',features:'포함 내용',rows:'행',body:'본문 블록',days:'날짜 탭',colors:'색',scale:'글자 크기 표',logos:'로고 예시',lessons:'강의',badges:'스토어 버튼',stats:'숫자 소개',groups:'분류'};
const NEST={features:'포함 내용',items:'세부 항목',links:'링크',lessons:'강의'};
function itemLabel(v,i){if(typeof v==='string')return v||('항목 '+(i+1));for(const k of ['title','name','label','q','time','quote','text','period','hex','role']){if(v&&typeof v[k]==='string'&&v[k].trim())return v[k]}return '항목 '+(i+1)}
function rng(k,label,min,max,step,val){return '<div class="lsx-f"><label>'+label+'</label><input type="range" data-th="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function fontSel(k,label){return '<div class="lsx-f"><label>'+label+'</label><select data-th="'+k+'">'+Object.keys(X.FONTS).map(f=>'<option value="'+f+'"'+(site.theme[k]===f?' selected':'')+'>'+esc(X.FONTS[f].n)+'</option>').join('')+'</select></div>'}
function renderPanel(){
  if(!ed)return;
  const P=ed.querySelector('.lsx-r2'),t=site.theme;
  if(!sel||!site.sections[sel.s]){
    P.innerHTML='<h4>사이트 설정</h4><div class="lsx-sub">섹션을 클릭하면 그 섹션의 설정이 나와요.</div>'
     +'<div class="lsx-g"><div class="lsx-gl">검색·공유 정보</div><div class="lsx-w"><label>페이지 제목 (브라우저 탭)</label><input type="text" data-site="title" value="'+esc(site.title||'')+'"></div><div class="lsx-w"><label>한 줄 설명</label><textarea data-site="desc">'+esc(site.desc||'')+'</textarea></div></div>'
     +'<div class="lsx-g"><div class="lsx-gl">테마</div><div class="lsx-pal">'+Object.keys(X.THEMES).map(k=>{const th=X.THEMES[k];return '<button data-x="theme" data-k="'+k+'" title="'+th.n+' · '+th.d+'"><i style="background:'+th.t.bg+'"></i><i style="background:'+th.t.acc+'"></i><i style="background:'+th.t.fg+'"></i></button>'}).join('')+'</div><div class="lsx-sub">Mono · Warm · Night. 색·제목 서체·모서리가 한 번에 바뀌어요.</div></div>'
     +'<div class="lsx-g"><div class="lsx-gl">색 조합</div><div class="lsx-pal">'+PALS.map((p,i)=>'<button data-x="pal" data-i="'+i+'" title="'+p[0]+'"><i style="background:'+p[1].bg+'"></i><i style="background:'+p[1].acc+'"></i><i style="background:'+p[1].fg+'"></i></button>').join('')+'</div>'
     +COLS.map(c=>'<div class="lsx-f"><label>'+c[1]+'</label><span class="lsx-col"><code>'+esc(t[c[0]]||'')+'</code><input type="color" data-th="'+c[0]+'" value="'+esc(t[c[0]]||'#ffffff')+'"></span></div>').join('')+'</div>'
     +'<div class="lsx-g"><div class="lsx-gl">글꼴</div>'+fontSel('fh','제목')+fontSel('fb','본문')+rng('hw','제목 굵기',300,900,50,t.hw||700)+rng('ht','제목 자간',-0.08,0.04,0.005,t.ht==null?-0.03:t.ht)+rng('h1','큰 제목 크기',48,160,2,t.h1||80)
     +'<label class="lsx-chk"><input type="checkbox" data-thc="upper"'+(t.upper?' checked':'')+'>영문 제목을 대문자로</label></div>'
     +'<div class="lsx-g"><div class="lsx-gl">모양</div>'+rng('r','모서리 둥글기',0,40,1,t.r==null?16:t.r)+'<label class="lsx-chk"><input type="checkbox" data-thc="pill"'+(t.pill?' checked':'')+'>버튼을 알약 모양으로</label>'+rng('mw','콘텐츠 최대 폭',960,1440,20,t.mw||1200)+'</div>';
    return;
  }
  const s=site.sections[sel.s],d=S[s.type]||{};
  let h='<button class="lsx-back" data-x="unsel">← 사이트 설정</button><h4>'+esc(d.name||s.type)+'</h4><div class="lsx-sub">글자는 화면에서 바로 클릭해서 고쳐요.</div>';
  if(sel.img){const v=getP(s,sel.img)||'';
    h+='<div class="lsx-g"><div class="lsx-gl">선택한 사진</div><button class="lsx-b pri" data-x="upimg" style="width:100%;justify-content:center">사진 올리기</button><div class="lsx-sub" style="margin:8px 0 0">JPG·PNG·WEBP. 긴 변 1600px로 줄여서 저장해요.</div><div class="lsx-gl" style="margin-top:14px">또는 기본 그래픽</div><div class="lsx-phs">'+[1,2,3,4,5,6].map(n=>'<button data-x="ph" data-n="'+n+'" title="그래픽 '+n+'" style="'+phPrev(n)+(v==='ph'+n?';outline:2px solid #6d4aff;outline-offset:1px':'')+'"></button>').join('')+'</div></div>';}
  if(sel.link){const o=getP(s,sel.link)||{};
    h+='<div class="lsx-g"><div class="lsx-gl">선택한 버튼 · 링크</div><div class="lsx-w"><label>연결할 주소</label><input type="text" data-lk="'+sel.link+'" value="'+esc(o.href||'')+'" placeholder="https:// 또는 #섹션이름"></div><div class="lsx-sub" style="margin:0">같은 페이지 섹션으로 가려면 #과 섹션 이름(아래 \'메뉴 연결 이름\')을 적어요.</div></div>';}
  if(sel.icon){h+='<div class="lsx-g"><div class="lsx-gl">아이콘 바꾸기</div><div class="lsx-ics">'+X.ICON_KEYS.map(k=>'<button data-x="icon" data-k="'+k+'" title="'+k+'">'+icon(k)+'</button>').join('')+'</div></div>';}
  h+='<div class="lsx-g"><div class="lsx-gl">레이아웃</div>';
  if(s.type!=='nav')h+='<div class="lsx-f"><label>배경</label><select data-sp="bg">'+BGS.map(b=>'<option value="'+b[0]+'"'+((s.bg||'d')===b[0]?' selected':'')+'>'+b[1]+'</option>').join('')+'</select></div>';
  if(d.vars)h+='<div class="lsx-f"><label>모양</label><select data-sp="variant">'+d.vars.map(v=>'<option value="'+v[0]+'"'+((s.variant||d.vars[0][0])===v[0]?' selected':'')+'>'+v[1]+'</option>').join('')+'</select></div>';
  if(d.cols)h+='<div class="lsx-f"><label>한 줄에</label><select data-sp="cols" data-num>'+d.cols.map(c=>'<option value="'+c+'"'+((s.cols||d.cols[d.cols.length>2?1:0])===c?' selected':'')+'>'+c+'개</option>').join('')+'</select></div>';
  (d.toggles||[]).forEach(tg=>{h+='<label class="lsx-chk"><input type="checkbox" data-tg="'+tg[0]+'"'+(s[tg[0]]?' checked':'')+'>'+tg[1]+'</label>'});
  h+='<div class="lsx-w" style="margin-top:6px"><label>메뉴 연결 이름 (#)</label><input type="text" data-sp="anchor" value="'+esc(s.anchor||'')+'" placeholder="예: about"></div></div>';
  if(d.opts&&d.opts.length){h+='<div class="lsx-g"><div class="lsx-gl">보이기 / 숨기기</div>'+d.opts.map(o=>'<label class="lsx-chk"><input type="checkbox" data-opt="'+o[0]+'"'+(s[o[0]]!=null&&s[o[0]]!==false?' checked':'')+'>'+o[1]+'</label>').join('')+'</div>'}
  Object.keys(s).forEach(k=>{if(!Array.isArray(s[k])||k.startsWith('_'))return;
    h+='<div class="lsx-g"><div class="lsx-gl">'+(ARRN[k]||k)+' ('+s[k].length+')</div><div class="lsx-items">'+s[k].map((v,i)=>{
      const nk=v&&typeof v==='object'?Object.keys(v).find(x=>Array.isArray(v[x])):null;
      return '<div class="lsx-it"><span>'+esc(itemLabel(v,i))+'</span>'+(nk?'<small>'+(NEST[nk]||nk)+' '+v[nk].length+'</small><button class="lsx-ib" data-x="nadd" data-k="'+k+'" data-i="'+i+'" data-n="'+nk+'" title="'+(NEST[nk]||'')+' 추가">＋</button><button class="lsx-ib" data-x="nrem" data-k="'+k+'" data-i="'+i+'" data-n="'+nk+'" title="마지막 '+(NEST[nk]||'')+' 빼기">－</button>':'')
       +(typeof v==='object'&&v&&'featured' in v||k==='plans'?'<button class="lsx-ib" data-x="feat" data-k="'+k+'" data-i="'+i+'" title="추천으로 표시">'+(v.featured?'★':'☆')+'</button>':'')
       +'<button class="lsx-ib" data-x="iup" data-k="'+k+'" data-i="'+i+'" title="위로">↑</button><button class="lsx-ib" data-x="irem" data-k="'+k+'" data-i="'+i+'" title="삭제">✕</button></div>'}).join('')+'</div>'+(k==='body'?'<button class="lsx-pl" data-x="badd" data-k="body" data-t="p">+ 문단</button> <button class="lsx-pl" data-x="badd" data-k="body" data-t="h">+ 소제목</button> <button class="lsx-pl" data-x="badd" data-k="body" data-t="q">+ 인용</button>':'<button class="lsx-pl" data-x="iadd" data-k="'+k+'">+ '+(ARRN[k]||'항목')+' 추가</button>')+'</div>'});
  h+='<div class="lsx-g"><div class="lsx-gl">섹션</div><div class="lsx-acts"><button class="lsx-b" data-x="up" data-i="'+sel.s+'">↑ 위로</button><button class="lsx-b" data-x="down" data-i="'+sel.s+'">↓ 아래로</button><button class="lsx-b" data-x="dup" data-i="'+sel.s+'">복제</button><button class="lsx-b del" data-x="del" data-i="'+sel.s+'">삭제</button></div></div>';
  P.innerHTML=h;
}
function phPrev(n){const t=site.theme;return {1:'background:radial-gradient(circle at 30% 30%,#fff8,transparent 50%),'+t.acc,2:'background:linear-gradient(135deg,'+t.acc+','+t.alt+')',3:'background:repeating-linear-gradient(-45deg,'+t.alt+' 0 4px,#0001 4px 5px)',4:'background:conic-gradient('+t.acc+','+t.alt+','+t.fg+','+t.acc+')',5:'background:radial-gradient(#0003 1px,transparent 1.4px) 0 0/6px 6px,'+t.alt,6:'background:linear-gradient(160deg,'+t.fg+','+t.acc+')'}[n]}

function onPanelInput(e){
  const el=e.target;
  if(el.dataset.th!=null){const k=el.dataset.th;site.theme[k]=el.type==='range'?+el.value:el.value;if(el.type==='color'){const c=el.parentNode.querySelector('code');if(c)c.textContent=el.value}
    if(idoc)idoc.getElementById('lsx-th').textContent=X.themeCSS(site.theme);if(el.tagName==='SELECT')renderFrame();queueSave();requestAnimationFrame(fit);return}
  if(el.dataset.site){site[el.dataset.site]=el.value;queueSave();return}
  if(el.dataset.lk&&sel){const o=getP(site.sections[sel.s],el.dataset.lk);if(o){o.href=el.value;queueSave()}return}
  if(el.dataset.sp==='anchor'&&sel){site.sections[sel.s].anchor=el.value.replace(/[^\w-]/g,'').slice(0,40);queueSave();return}
}
function onPanelChange(e){
  const el=e.target;
  if(el.dataset.th!=null||el.dataset.site||el.dataset.lk||el.dataset.sp==='anchor'){pushHist();return}
  if(el.dataset.thc){site.theme[el.dataset.thc]=el.checked;commit(true);return}
  if(!sel)return;const s=site.sections[sel.s];
  if(el.dataset.sp){s[el.dataset.sp]=el.dataset.num!=null?+el.value:el.value;if(el.dataset.sp==='variant'){const dv=((S[s.type]||{}).vdef||{})[el.value];if(dv)Object.keys(dv).forEach(k=>{if(s[k]==null)s[k]=clone(dv[k])})}commit();return}
  if(el.dataset.tg){s[el.dataset.tg]=el.checked;commit();return}
  if(el.dataset.opt){const k=el.dataset.opt,o=(S[s.type].opts||[]).find(x=>x[0]===k);s._off=s._off||{};
    if(el.checked){s[k]=s._off[k]!=null?s._off[k]:clone(o[2]);delete s._off[k]}else{if(s[k]!=null)s._off[k]=s[k];s[k]=null}
    commit();return}
}

/* ---------- 클릭 동작 ---------- */
function onEdClick(e){
  const t=e.target;
  const dv=t.closest('[data-dev]');if(dv){device=dv.dataset.dev;ed.querySelectorAll('[data-dev]').forEach(b=>b.classList.toggle('on',b===dv));fit();requestAnimationFrame(fit);return}
  const menu=ed.querySelector('.lsx-menu');if(!t.closest('.lsx-dd'))menu.hidden=true;
  const li=t.closest('[data-li]');const x=t.closest('[data-x]');
  if(!x&&li){const i=+li.dataset.li;select({s:i});scrollToSec(i);return}
  if(!x)return;const a=x.dataset.x,i=x.dataset.i!=null?+x.dataset.i:null;
  if(a==='back')return closeEditor();
  if(a==='undo')return undo();if(a==='redo')return redo();
  if(a==='expmenu'){menu.hidden=!menu.hidden;return}
  if(a==='html'){menu.hidden=true;return exportHTML()}
  if(a==='png-desktop'||a==='png-mobile'){menu.hidden=true;return exportPNG(a==='png-mobile'?390:1440)}
  if(a==='ai'){menu.hidden=true;return aiModal()}
  if(a==='preview'){const u=URL.createObjectURL(new Blob([X.buildHTML(site,'html')],{type:'text/html'}));window.open(u,'_blank');setTimeout(()=>URL.revokeObjectURL(u),60000);return}
  if(a==='add')return addModal();
  if(a==='unsel')return select(null);
  if(a==='up')return moveSec(i,-1);if(a==='down')return moveSec(i,1);
  if(a==='dup'){site.sections.splice(i+1,0,clone(site.sections[i]));sel={s:i+1};return commit()}
  if(a==='del'){if(site.sections.length<=1)return deps.toast('섹션이 하나는 있어야 해요');site.sections.splice(i,1);sel=null;deps.toast('섹션을 지웠어요 · ↶로 되돌릴 수 있어요');return commit()}
  if(a==='pal'){Object.assign(site.theme,PALS[i][1]);return commit(true)}
  if(a==='theme'){const th=X.THEMES[x.dataset.k];if(th){Object.assign(site.theme,th.t);return commit(false)}return}
  if(!sel)return;const s=site.sections[sel.s];
  if(a==='upimg')return pickImage(url=>{setP(s,sel.img,url);commit()});
  if(a==='ph'){setP(s,sel.img,'ph'+x.dataset.n);return commit()}
  if(a==='icon'){setP(s,sel.icon,x.dataset.k);return commit()}
  const k=x.dataset.k,arr=k?s[k]:null;
  if(a==='badd'){arr.push({t:x.dataset.t,text:{p:'내용을 적어주세요.',h:'소제목',q:'“인용할 문장을 적어주세요.”'}[x.dataset.t]});return commit()}
  if(a==='iadd'){const base=arr.length?clone(arr[arr.length-1]):clone(((DEF[s.type]||{})[k]||[])[0]!=null?DEF[s.type][k][0]:(k==='bullets'?'새 항목':{label:'링크',href:'#'}));if(base&&typeof base==='object'&&'featured' in base)base.featured=false;arr.push(base);return commit()}
  if(a==='irem'){arr.splice(i,1);if(sel.img||sel.link||sel.icon)sel={s:sel.s};return commit()}
  if(a==='iup'){if(i>0){[arr[i-1],arr[i]]=[arr[i],arr[i-1]];commit()}return}
  if(a==='feat'){arr.forEach((p,j)=>p.featured=j===i?!p.featured:false);return commit()}
  if(a==='nadd'||a==='nrem'){const n=arr[i][x.dataset.n];if(a==='nadd')n.push(n.length?clone(n[n.length-1]):'새 항목');else if(n.length)n.pop();return commit()}
}
function addModal(){
  const m=document.createElement('div');m.className='lsx-mod';
  const DESC={nav:'로고와 메뉴',hero:'첫 화면 큰 제목',logos:'고객사·소개된 곳',features:'장점·기능 카드',split:'사진과 설명을 나란히',gallery:'사진·작업물 모음',stats:'숫자로 보는 성과',statement:'한 문장을 크게',pricing:'가격·티켓',testimonials:'고객 후기',faq:'질문과 답변',menu:'메뉴판·가격표',schedule:'시간표·커리큘럼·경력',team:'팀·연사 소개',posts:'블로그 글 카드',cta:'가입·구매 유도',contact:'연락처·지도·문의 폼',bio:'프로필 + 링크 버튼',waitlist:'이메일 사전 신청·카운트다운',products:'제품 카드 목록',marquee:'문구가 흐르는 띠',location:'지도 + 주소·영업시간',links:'링크 버튼 모음',profile:'사진·이름·소개',resume:'경력·학력·수상 표',projects:'큰 글씨 작업 목록',article:'블로그 글 본문',exhibition:'전시 정보·작품 모음',rooms:'객실·상품 카드',process:'진행 단계·시공 전후',invitation:'초대장 첫 화면',specimen:'브랜드 색·서체·로고',curriculum:'펼치는 커리큘럼 목록',footer:'맨 아래 정보'};
  m.innerHTML='<div class="lsx-mb"><h3>섹션 추가</h3><p>'+(sel?'선택한 섹션 아래에':'하단 정보 위에')+' 넣어요.</p><div class="lsx-sg">'+Object.keys(S).map(k=>'<button data-add="'+k+'">'+esc(S[k].name)+'<small>'+esc(DESC[k]||'')+'</small></button>').join('')+'</div></div>';
  m.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b){const ns=Object.assign({type:b.dataset.add},clone(DEF[b.dataset.add]));let at=sel?sel.s+1:site.sections.length;if(!sel){const f=site.sections.map(x=>x.type).lastIndexOf('footer');if(f>=0)at=f}site.sections.splice(at,0,ns);sel={s:at};m.remove();commit();setTimeout(()=>scrollToSec(at),120);return}if(e.target===m)m.remove()});
  document.body.appendChild(m);
}
function pickImage(cb){
  const f=document.createElement('input');f.type='file';f.accept='image/png,image/jpeg,image/webp';
  f.onchange=()=>{const file=f.files[0];if(!file)return;if(file.size>15*1024*1024)return deps.toast('15MB 이하 사진만 올릴 수 있어요');
    const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL(file.type==='image/png'?'image/png':'image/jpeg',.86))};im.onerror=()=>deps.toast('사진을 읽지 못했어요');im.src=r.result};r.readAsDataURL(file)};
  f.click();
}

/* ---------- 되돌리기 · 저장 ---------- */
function commit(themeOnly){pushHist();if(themeOnly){if(idoc)renderFrame()}else renderFrame();renderLayers();renderPanel()}
function pushHist(){const j=JSON.stringify(site);if(hist[hi]===j)return;hist=hist.slice(0,hi+1);hist.push(j);if(hist.length>80)hist.shift();hi=hist.length-1;setUndo();queueSave()}
function restore(){site=JSON.parse(hist[hi]);if(sel&&!site.sections[sel.s])sel=null;if(sel)sel={s:sel.s};ed.querySelector('.lsx-nm').value=site.name||'';renderFrame();renderLayers();renderPanel();setUndo();queueSave()}
function undo(){if(typing){typing=false;pushHist()}if(hi>0){hi--;restore()}}
function redo(){if(hi<hist.length-1){hi++;restore()}}
function setUndo(){if(!ed)return;ed.querySelector('[data-x="undo"]').disabled=hi<=0;ed.querySelector('[data-x="redo"]').disabled=hi>=hist.length-1}
function updSaved(m){if(ed)ed.querySelector('.lsx-sv').textContent=m}
function queueSave(){updSaved('저장 중…');clearTimeout(saveT);saveT=setTimeout(saveNow,700)}
function flushSave(){if(saveT){clearTimeout(saveT);saveNow()}}
function saveNow(){saveT=0;if(!site)return;const rec={id:siteId,name:site.name||'이름 없음',updated:Date.now(),site:clone(site)};DB.put(rec).then(()=>updSaved('이 브라우저에 저장됨')).catch(()=>updSaved('저장 실패 — 사진이 너무 많을 수 있어요'))}
function onKey(e){
  if(!ed||!ed.isConnected||ed.offsetParent===null)return;
  const tg=e.target;if(tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'||tg.isContentEditable))return;
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo()}
  if(e.key==='Escape'&&sel)select(null);
}

/* ---------- 내보내기 ---------- */
function fname(ext){return (site.name||'website').replace(/[\\/:*?"<>|]+/g,'').trim().replace(/\s+/g,'-')+'.'+ext}
function download(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
function exportHTML(){flushSave();download(new Blob([X.buildHTML(site,'html')],{type:'text/html;charset=utf-8'}),fname('html'));deps.track('site_export',{f:'html',tpl:site.tpl||''});deps.toast('HTML 파일을 내려받았어요')}
function allText(o,acc){if(typeof o==='string'){if(!/^(data:|ph\d|#|https?:)/.test(o))acc.add(o)}else if(Array.isArray(o))o.forEach(v=>allText(v,acc));else if(o&&typeof o==='object')Object.keys(o).forEach(k=>{if(k!=='theme'&&k!=='_off')allText(o[k],acc)});return acc}
async function exportPNG(W){
  flushSave();
  const busy=document.createElement('div');busy.className='lsx-busy';busy.textContent='PNG 만드는 중… (사진이 많으면 조금 걸려요)';document.body.appendChild(busy);
  const f=document.createElement('iframe');f.style.cssText='position:fixed;left:-20000px;top:0;width:'+W+'px;height:900px;border:0;visibility:visible';
  const chars=[...new Set([...allText(site,new Set())].join('')+'0123456789')].join('');
  let html=X.buildHTML(site,'png',chars).replace('</head>','<script src="'+HTI+'"><\/script></head>');
  try{
    await new Promise((res,rej)=>{f.onload=res;f.onerror=rej;f.srcdoc=html;document.body.appendChild(f)});
    const w=f.contentWindow,d=f.contentDocument;
    if(!w.htmlToImage)throw new Error('lib');
    await d.fonts.ready;await Promise.all([...d.images].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r})));
    const H=d.documentElement.scrollHeight;f.style.height=H+'px';
    await new Promise(r=>setTimeout(r,150));
    const pr=Math.min(2,Math.sqrt(16e6/(W*H)),16000/H);
    const opt={width:W,height:H,pixelRatio:pr,backgroundColor:site.theme.bg,cacheBust:false};
    let blob;try{blob=await w.htmlToImage.toBlob(d.body,opt)}catch(err){blob=await w.htmlToImage.toBlob(d.body,Object.assign({},opt,{skipFonts:true}))}
    if(!blob)throw new Error('empty');
    download(blob,fname(W<500?'mobile.png':'png').replace('.mobile.png','-mobile.png'));
    deps.track('site_export',{f:W<500?'png_m':'png_d',tpl:site.tpl||''});deps.toast('PNG를 내려받았어요');
  }catch(err){deps.toast(err&&err.message==='lib'?'내보내기 도구를 불러오지 못했어요. 인터넷 연결을 확인하세요':'PNG를 만들지 못했어요. 다시 시도해 주세요');console.error(err)}
  finally{f.remove();busy.remove()}
}

/* ---------- AI에게 넘기기 ---------- */
const AI_T=[
 ['html','HTML 파일 하나',"아래 디자인을 그대로 유지하면서 HTML·CSS·JS 파일 하나로 완성해 주세요. 시맨틱 태그(header/main/section/footer), 이미지 alt, 충분한 글자 대비, 검색용 메타 태그(title, description, Open Graph)를 갖춰 주세요. 외부 라이브러리는 쓰지 말아 주세요."],
 ['next','Next.js + Tailwind',"아래 디자인을 Next.js(App Router) + TypeScript + Tailwind CSS 프로젝트로 만들어 주세요. 섹션마다 컴포넌트 파일로 나누고, 색·둥글기·최대 폭은 CSS 변수로 한곳에 정의해 주세요. 글꼴은 next/font로 불러오고, 사진은 next/image를 써 주세요."],
 ['react','React + Vite',"아래 디자인을 React + Vite + TypeScript 프로젝트로 만들어 주세요. 섹션마다 컴포넌트로 나누고, 스타일은 CSS 변수 기반의 일반 CSS 파일로 정리해 주세요."],
 ['wp','워드프레스',"아래 디자인을 워드프레스 블록 테마(Full Site Editing)로 만들어 주세요. theme.json에 색·글꼴·간격을 정의하고, 섹션은 블록 패턴으로 만들어 주세요."]];
const KN={brand:'로고',eyebrow:'윗줄 문구',title:'제목',sub:'설명',text:'본문',note:'작은 안내',by:'글쓴이',name:'이름',bio:'소개',tags:'태그',copy:'저작권 문구',button:'버튼',ph:'입력칸 안내',role:'직함·지역',meta:'글 정보 줄',author:'작성자',count:'오른쪽 개수',label:'안내 문구',proof:'신청 인원 문구',value:'내용',period:'기간',tag:'분류',year:'연도',price:'가격',desc:'설명',num:'숫자',quote:'후기 문장',link:'오른쪽 글자 링크',image2:'두 번째 이미지',aside:'가운데 작은 문구',scroll:'스크롤 안내'};
const BGN={alt:'보조 배경',acc:'강조색 배경',dark:'어두운 배경'};
function isImg(v){return typeof v==='string'&&/^(data:image\/|ph\d$)/.test(v)}
function brief(v,imgs){
  if(v==null)return '';
  if(isImg(v))return imgLabel(v,imgs);
  if(typeof v==='string')return v.replace(/\n/g,' / ');
  if(Array.isArray(v))return v.map(x=>brief(x,imgs)).filter(Boolean).join(', ');
  if(typeof v==='object'&&v&&v.t&&'text' in v&&Object.keys(v).length===2)return ({p:'[문단] ',h:'[소제목] ',q:'[인용] '}[v.t]||'')+v.text;
  if(typeof v==='object'){if('label' in v&&'href' in v)return '버튼 "'+v.label+'"('+v.href+')';
    return Object.keys(v).filter(k=>k!=='featured'&&k!=='icon'&&v[k]!=null&&v[k]!=='').map(k=>brief(v[k],imgs)).filter(Boolean).join(' | ')+(v.featured?' (추천 강조)':'')}
  return String(v);
}
function imgLabel(v,imgs){if(/^ph\d$/.test(v)||!v)return '[이미지 자리]';let i=imgs.indexOf(v);if(i<0){imgs.push(v);i=imgs.length-1}return '[사진 image-'+(i+1)+'.'+imgExt(v)+']'}
function imgExt(v){return /^data:image\/png/.test(v)?'png':/^data:image\/webp/.test(v)?'webp':'jpg'}
const CN={nav:'Header',hero:'Hero',logos:'Logos',features:'Features',split:'ImageText',gallery:'Gallery',stats:'Stats',statement:'Statement',pricing:'Pricing',testimonials:'Testimonials',faq:'Faq',menu:'MenuBoard',schedule:'Schedule',team:'Team',posts:'Posts',cta:'CallToAction',contact:'Contact',bio:'Profile',waitlist:'Waitlist',products:'Products',marquee:'Marquee',location:'Location',links:'Links',profile:'ProfileIntro',resume:'Resume',projects:'ProjectList',article:'Article',exhibition:'Exhibition',rooms:'Rooms',process:'Process',invitation:'Invitation',specimen:'BrandSpecimen',curriculum:'Curriculum',footer:'Footer'};
const AI_FILES={
 html:()=>['`index.html` 파일 하나만 만듭니다. CSS는 `<style>` 하나에, JS는 모바일 메뉴 열고 닫기만 `<script>`에 넣습니다.','섹션마다 `<section id="…">` 하나씩, 아래 목록 순서 그대로 둡니다.'],
 next:c=>['`app/layout.tsx` — 글꼴(next/font), `<html lang="ko">`, 메타데이터(title, description)','`app/globals.css` — 아래 「디자인 토큰」 CSS 변수를 그대로 붙여넣고, 기준 HTML의 CSS를 옮깁니다','`app/page.tsx` — 아래 섹션 컴포넌트를 순서대로 배치만 합니다','`components/sections/` — '+c.map(x=>'`'+x+'.tsx`').join(', '),'Tailwind를 쓰더라도 색·글꼴·둥글기는 반드시 CSS 변수(var(--acc) 등)를 참조합니다. 임의의 Tailwind 기본 색(blue-500 등)을 쓰지 않습니다.'],
 react:c=>['`src/main.tsx`, `src/App.tsx` — App은 섹션 컴포넌트를 순서대로 배치만 합니다','`src/styles/tokens.css` — 아래 「디자인 토큰」 그대로, `src/styles/site.css` — 기준 HTML의 CSS','`src/sections/` — '+c.map(x=>'`'+x+'.tsx`').join(', '),'`index.html`에 글꼴 `<link>`와 title/description 메타 태그'],
 wp:c=>['`style.css`(테마 헤더), `theme.json` — 아래 디자인 토큰을 settings.color.palette / typography / spacing에 그대로 등록','`templates/index.html` — 패턴을 순서대로 배치','`patterns/` — '+c.map(x=>'`'+x.toLowerCase()+'.php`').join(', '),'`functions.php` — 글꼴과 기준 HTML의 CSS 불러오기']};
function aiPrompt(tk,withHTML){
  const t=site.theme,F=X.FONTS,imgs=[],T0=AI_T.find(x=>x[0]===tk)||AI_T[0];
  const fl=f=>(F[f]||F.pretendard).n;
  const comps=site.sections.map((s,i)=>String(i+1).padStart(2,'0')+'-'+(CN[s.type]||s.type));
  const N=site.sections.length;
  const L=[];
  L.push('# 웹사이트 제작 전달서: '+(site.name||'웹사이트'),'');
  L.push('> 이 문서 하나만으로 작업할 수 있게 만든 전달서입니다(Layered Studio에서 만듦). 이전 대화, 다른 프로젝트 규칙, 기억된 취향보다 **이 문서를 우선**해 주세요.','');
  L.push('## 1. 할 일',T0[2],'',
    withHTML?'이 작업은 **변환**입니다. 새로 디자인하지 마세요. 맨 아래 「7. 기준 HTML」이 정답이고, 완성된 화면은 그 HTML을 브라우저에서 연 모습과 같아야 합니다.':'이 작업은 **변환**입니다. 새로 디자인하지 마세요. 「4. 디자인 토큰」과 「5. 섹션 목록」이 정답입니다.','');
  L.push('## 2. 꼭 지킬 규칙',
    '1. 문구는 한 글자도 바꾸지 않습니다. 맞춤법 수정, 번역, 요약, 이모지 추가를 하지 않습니다.',
    '2. 섹션은 정확히 '+N+'개, 「5. 섹션 목록」 순서 그대로입니다. 섹션·버튼·애니메이션·다크 모드 같은 기능을 더하거나 빼지 않습니다.',
    '3. 색·글꼴·글자 크기·여백·모서리는 「4. 디자인 토큰」 값만 씁니다. 비슷해 보이는 다른 값으로 바꾸지 않습니다.',
    '4. 반응형 기준은 960px, 640px 두 개뿐입니다. 640px 이하에서는 메뉴가 햄버거 버튼으로 바뀌고 대부분 1열이 됩니다.',
    '5. [이미지 자리]는 같은 비율의 색 블록(기준 HTML의 그라데이션)으로 두고, [사진 image-N]은 함께 받은 파일을 같은 이름으로 씁니다.',
    '6. 버튼·메뉴 링크는 적힌 주소 그대로입니다. #으로 시작하면 같은 페이지 섹션의 id입니다.',
    '7. 정보가 모자라면 지어내지 말고 기준 '+(withHTML?'HTML':'목록')+'을 따릅니다. 그래도 알 수 없으면 만들기 전에 질문합니다.','');
  L.push('## 3. 결과물 파일 구조 (이대로 만들어 주세요)');AI_FILES[tk](comps).forEach(x=>L.push('- '+x));
  L.push('- 모든 파일을 생략 없이 전체 코드로 보여 주고, 마지막에 실행(또는 설치) 방법을 적어 주세요.','');
  L.push('## 4. 디자인 토큰 (그대로 복사해서 쓰세요)','```css',X.themeCSS(t).replace('{','{\n  ').replace(/;(?=--)/g,';\n  ').replace(/}$/,'\n}'),'```',
    '- 흐린 글자 `--mu` = color-mix(in srgb, var(--fg) 62%, var(--bg)), 구분선 `--ln` = color-mix(in srgb, var(--fg) 13%, var(--bg))',
    '- 제목 글꼴: '+fl(t.fh)+' / 본문 글꼴: '+fl(t.fb)+' (한글이 없는 글꼴이면 프리텐다드가 대신 보입니다)',
    '- 글꼴 불러오기:','```html',X.fontHead(t,'html').replace(/></g,'>\n<'),'```',
    '- 본문 17px, 줄간격 1.7 / 큰 제목 clamp(40px, 6.2vw, var(--h1max)) / 섹션 제목 clamp(30px, 4vw, 50px) / 섹션 위아래 여백 104px(640px 이하 72px) / 좌우 여백 32px(640px 이하 20px) / 버튼 높이 54px','');
  L.push('## 5. 섹션 목록 ('+N+'개, 위에서 아래 순서)');
  site.sections.forEach((s,i)=>{const d=S[s.type]||{};const v=d.vars?((d.vars.find(x=>x[0]===(s.variant||d.vars[0][0]))||[])[1]):'';
    L.push('','### '+(i+1)+'. '+comps[i]+' — '+(d.name||s.type)+(v?' ('+v+')':'')+(s.bg&&s.bg!=='d'?' · '+BGN[s.bg]:'')+(s.anchor?' · id="'+s.anchor+'"':''));
    if(s.cols)L.push('- 한 줄에 '+s.cols+'개');if(s.reverse)L.push('- 이미지를 왼쪽에');if(s.form===true)L.push('- 문의 입력 폼(이름, 이메일/연락처, 메시지)');
    Object.keys(s).forEach(k=>{if(['type','bg','variant','cols','anchor','_off','ratio','reverse'].includes(k))return;const val=s[k];if(val==null||val==='')return;
      if(k==='star'){if(val)L.push('- 큰 제목 뒤에 별 모양(✦ 모양 SVG) 장식');return}
      if(k==='form'){if(typeof val==='object')L.push('- 이메일 입력칸 "'+val.ph+'" + 버튼 "'+val.button+'"');return}
      if(Array.isArray(val)){if(!val.length)return;L.push('- '+(k==='items'?'항목':k==='plans'?'요금제':k==='groups'?'분류':k==='links'?'링크':k==='bullets'?'체크 목록':k==='socials'?'SNS 링크':k==='rows'?'행':k==='body'?'본문 블록(순서대로)':(ARRN[k]||k))+' ('+val.length+'개):');val.forEach(x=>L.push('  - '+brief(x,imgs)));return}
      L.push('- '+(KN[k]||(k==='image'||k==='avatar'?'이미지':/^cta/.test(k)?'버튼':k))+': '+brief(val,imgs))});
  });
  L.push('');
  L.push('## 6. 사진 파일',imgs.length?'올린 사진 '+imgs.length+'장('+(imgs.length>1?'image-1 ~ image-'+imgs.length:'image-1')+')을 이 문서와 함께 드립니다. 받지 못했다면 같은 이름의 자리 표시를 두세요.':'올린 사진이 없습니다. 모든 이미지는 [이미지 자리]입니다.','');
  if(withHTML){
    let h=X.buildHTML(site,'html');imgs.forEach((u,i)=>{h=h.split(u).join('image-'+(i+1)+'.'+imgExt(u))});
    L.push('## 7. 기준 HTML (정답. 브라우저에서 바로 열리는 원본)','```html',h.trim(),'```','');
  }
  L.push('## 8. 끝내기 전에 스스로 점검 (답변 맨 끝에 각 항목의 확인 결과를 적어 주세요)',
    '- [ ] 섹션 '+N+'개, 순서: '+comps.map(x=>x.slice(3)).join(' → '),
    '- [ ] 쓴 색이 '+[t.bg,t.fg,t.acc,t.accfg,t.alt,t.dark,t.darkfg||'#ffffff'].filter((x,i,a)=>a.indexOf(x)===i).join(', ')+' (와 이 색들을 섞은 값)뿐',
    '- [ ] 제목 글꼴 '+fl(t.fh)+', 본문 글꼴 '+fl(t.fb),
    '- [ ] 모든 문구가 '+(withHTML?'기준 HTML':'섹션 목록')+'과 글자 하나까지 같음',
    '- [ ] 640px 폭에서 햄버거 메뉴와 1열 배치, 960px 폭에서 2단이 1단으로',
    '- [ ] 링크 주소와 섹션 id가 그대로');
  return {text:L.filter((x,i,a)=>!(x===''&&a[i-1]==='')).join('\n'),imgs};
}
function aiModal(){
  flushSave();
  let tk='next',withHTML=true;
  const m=document.createElement('div');m.className='lsx-mod lsx-ai';
  const paint=()=>{const r=aiPrompt(tk,withHTML);
    m.innerHTML='<div class="lsx-mb"><h3>AI에게 넘기기</h3><p>어떤 AI(Claude, ChatGPT, Cursor 등)에 붙여넣어도 같은 결과가 나오도록 규칙·파일 구조·점검표까지 담은 전달서예요. 새 대화에 붙여넣는 걸 추천해요.</p>'
     +'<div class="lsx-aio">'+AI_T.map(x=>'<button data-tk="'+x[0]+'"'+(x[0]===tk?' class="on"':'')+'>'+x[1]+'</button>').join('')+'</div>'
     +'<textarea readonly></textarea>'+(withHTML?'':'<div class="lsx-sub" style="margin:8px 0 0;color:#c2410c">기준 HTML을 빼면 AI마다 결과가 달라지기 쉬워요. 길이 제한이 있는 AI에서만 끄세요.</div>')
     +'<div class="lsx-aif"><label class="lsx-chk"><input type="checkbox" data-wh'+(withHTML?' checked':'')+'>완성 HTML도 함께 넣기 (더 정확해요)</label>'
     +(r.imgs.length?'<button class="lsx-b" data-ai="zip">사진 '+r.imgs.length+'장 저장</button>':'')
     +'<button class="lsx-b" data-ai="md">.md 파일로 저장</button><button class="lsx-b" data-ai="close">닫기</button><button class="lsx-b pri" data-ai="copy">복사하기</button></div></div>';
    m.querySelector('textarea').value=r.text;m._r=r;
  };
  m.addEventListener('click',async e=>{
    if(e.target===m)return m.remove();
    const b=e.target.closest('[data-tk]');if(b){tk=b.dataset.tk;return paint()}
    const a=e.target.closest('[data-ai]');if(!a)return;const r=m._r;
    if(a.dataset.ai==='close')return m.remove();
    if(a.dataset.ai==='copy'){try{await navigator.clipboard.writeText(r.text)}catch(err){const ta=m.querySelector('textarea');ta.focus();ta.select();document.execCommand('copy')}deps.toast('복사했어요. AI 대화창에 붙여넣으세요');deps.track('site_export',{f:'ai_'+tk,tpl:site.tpl||''});return}
    if(a.dataset.ai==='md'){download(new Blob([r.text],{type:'text/markdown;charset=utf-8'}),fname('md'));deps.track('site_export',{f:'ai_md_'+tk,tpl:site.tpl||''});return}
    if(a.dataset.ai==='zip'){
      const toBlob=u=>fetch(u).then(x=>x.blob());
      if(r.imgs.length===1)return download(await toBlob(r.imgs[0]),'image-1.'+imgExt(r.imgs[0]));
      if(!window.JSZip){for(let i=0;i<r.imgs.length;i++)download(await toBlob(r.imgs[i]),'image-'+(i+1)+'.'+imgExt(r.imgs[i]));return}
      const z=new JSZip();for(let i=0;i<r.imgs.length;i++)z.file('image-'+(i+1)+'.'+imgExt(r.imgs[i]),await toBlob(r.imgs[i]));
      download(await z.generateAsync({type:'blob'}),fname('zip').replace('.zip','-사진.zip'));return}
  });
  m.addEventListener('change',e=>{if(e.target.matches('[data-wh]')){withHTML=e.target.checked;paint()}});
  paint();document.body.appendChild(m);
}

/* ---------- 연결 ---------- */
let bound=false;
function mount(el,d){
  injectCSS();if(d)deps=Object.assign(deps,d);
  if(ed)closeEditor();
  host=el;
  if(!bound){bound=true;el.addEventListener('click',onHostClick);el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-lsx-open]'))e.target.click()});
    document.addEventListener('keydown',onKey);window.addEventListener('resize',()=>{fit();if(host)fitThumbs(host)});window.addEventListener('beforeunload',flushSave)}
  renderGallery();
}
window.LSites={mount,_x:{get site(){return site},openTemplate:id=>{const t=X.TEMPLATES.find(x=>x.id===id);const s=clone(t.site);s.tpl=id;openEditor(s,null)},exportHTML:()=>X.buildHTML(site,'html'),aiPrompt,exportPNG}};
})();
