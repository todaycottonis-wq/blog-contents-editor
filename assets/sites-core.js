/* Layered Studio · 웹사이트 템플릿 — 렌더링 코어
   섹션 데이터 → HTML. 편집 화면(iframe), HTML 내보내기, PNG 내보내기가 모두 이 렌더러 하나를 씁니다. */
(function(){
'use strict';
const X=window.LSX=window.LSX||{};

/* ---------- 서체 ---------- */
const PRET_CDN='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
const FONTS={
  pretendard:{n:'프리텐다드',f:"'Pretendard Variable'",sans:1},
  noto:{n:'본고딕 (Noto Sans KR)',f:"'Noto Sans KR'",g:'Noto+Sans+KR:wght@300;400;500;700;900',sans:1},
  ibm:{n:'IBM Plex Sans KR',f:"'IBM Plex Sans KR'",g:'IBM+Plex+Sans+KR:wght@300;400;500;600;700',sans:1},
  grotesk:{n:'Space Grotesk (영문) + 프리텐다드',f:"'Space Grotesk','Pretendard Variable'",g:'Space+Grotesk:wght@400;500;600;700',sans:1},
  blackhan:{n:'검은고딕 (제목용)',f:"'Black Han Sans'",g:'Black+Han+Sans',sans:1},
  serif:{n:'본명조 (Noto Serif KR)',f:"'Noto Serif KR'",g:'Noto+Serif+KR:wght@300;400;500;600;700;900'},
  gowun:{n:'고운바탕',f:"'Gowun Batang'",g:'Gowun+Batang:wght@400;700'},
  playfair:{n:'Playfair (영문) + 본명조',f:"'Playfair Display','Noto Serif KR'",g:'Playfair+Display:ital,wght@0,400;0,600;0,700;1,400',also:'serif'},
};
function fam(k){const f=FONTS[k]||FONTS.pretendard;return f.f+(f.sans?(/Pretendard/.test(f.f)?'':",'Pretendard Variable'")+",system-ui,-apple-system,sans-serif":(/Noto Serif/.test(f.f)?'':",'Noto Serif KR'")+",serif")}
function fontKeys(t){const s=new Set([t.fh,t.fb]);[...s].forEach(k=>{const f=FONTS[k];if(f&&f.also)s.add(f.also);if(f&&!f.sans)s.add('serif')});return [...s].filter(k=>FONTS[k])}
/* mode: 'edit' | 'html' | 'png'  — html은 외부 CDN, 나머지는 같은 사이트의 로컬 프리텐다드 */
function fontHead(t,mode,text){
  const ks=fontKeys(t),g=ks.map(k=>FONTS[k].g).filter(Boolean);
  let h='';
  if(mode==='html')h+='<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin><link rel="stylesheet" href="'+PRET_CDN+'">';
  else h+='<style>@font-face{font-family:"Pretendard Variable";font-weight:45 920;font-style:normal;font-display:swap;src:url("'+location.origin+'/fonts/PretendardVariable.woff2") format("woff2")}</style>';
  if(g.length){
    let u='https://fonts.googleapis.com/css2?'+g.map(x=>'family='+x).join('&')+'&display=swap';
    if(text)u+='&text='+encodeURIComponent(text);
    h+='<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="'+u+'"'+(mode==='png'?' crossorigin="anonymous"':'')+'>';
  }
  return h;
}

/* ---------- 아이콘 (직접 그린 선 아이콘) ---------- */
const IC={
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  heart:'<path d="M12 20s-7-4.4-9-9a4.9 4.9 0 019-3 4.9 4.9 0 019 3c-2 4.6-9 9-9 9z"/>',
  star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone:'<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  cup:'<path d="M4 8h13v5a6 6 0 01-6 6h-1a6 6 0 01-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 010 5H17M8 2.5v2.5M12 2.5v2.5"/>',
  leaf:'<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19l7-7"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.3a6.5 6.5 0 013.5 5.7"/>',
  check:'<path d="M4 12.5l5 5L20 6.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  book:'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 21V5M8 7h7"/>',
  camera:'<rect x="3" y="6.5" width="18" height="13" rx="2.5"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6.5L10 4h4l1.5 2.5"/>',
  gift:'<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8C10 4 6.5 4.5 7.5 7c.6 1 4.5 1 4.5 1s3.9 0 4.5-1c1-2.5-2.5-3-4.5 1z"/>',
  code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 007 0M9 9.5h.01M15 9.5h.01"/>',
  wifi:'<path d="M2.5 9a14 14 0 0119 0M5.5 12.5a9.5 9.5 0 0113 0M8.5 16a5 5 0 017 0"/><circle cx="12" cy="19" r=".8"/>',
  car:'<path d="M5 16V11l2-5h10l2 5v5M3.5 16h17v3h-3v-1.5h-11V19h-3z"/><circle cx="7.5" cy="13.5" r=".8"/><circle cx="16.5" cy="13.5" r=".8"/>',
  fire:'<path d="M12 21a6 6 0 006-6c0-4-3-6-3.5-10-2.5 1.5-4 4-4 6.5C9.5 10 9 9 8.8 7.5 7 9 6 11.5 6 15a6 6 0 006 6z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/>',
};
const ICON_KEYS=Object.keys(IC);
function icon(k,cls){return '<svg class="'+(cls||'ic')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[k]||IC.spark)+'</svg>'}

/* ---------- 유틸 ---------- */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function tx(s){return esc(s).replace(/\n/g,'<br>')}
function safeHref(h){h=String(h||'#').trim();if(/^(javascript|data|vbscript):/i.test(h))return '#';return h}
function getP(o,p){return p.split('.').reduce((a,k)=>a==null?a:a[k],o)}
function setP(o,p,v){const ks=p.split('.');let a=o;for(let i=0;i<ks.length-1;i++)a=a[ks[i]];a[ks[ks.length-1]]=v}
const clone=o=>JSON.parse(JSON.stringify(o));
let ED=false; /* 편집 모드로 그리는 중인지 */

function E(path,val,tag,cls,sl){
  if(!ED&&(val==null||val===''))return '';
  return '<'+tag+(cls?' class="'+cls+'"':'')+(ED?' data-e="'+path+'"'+(sl?' data-sl':''):'')+'>'+tx(val)+'</'+tag+'>';
}
function B(path,o,kind){
  if(!o)return '';
  return '<a class="btn btn-'+(kind||'p')+'" href="'+esc(safeHref(o.href))+'"'+(ED?' data-e="'+path+'.label" data-sl data-link="'+path+'"':'')+'>'+esc(o.label)+'</a>';
}
function ph(v){const m=/^ph(\d)$/.exec(v||'');return '<div class="ph ph'+(m?m[1]:'1')+'"></div>'}
function IMG(path,val,cls,ratio){
  const real=typeof val==='string'&&/^(data:image\/|https?:\/\/)/.test(val);
  return '<div class="im'+(cls?' '+cls:'')+'"'+(ratio?' style="aspect-ratio:'+ratio+'"':'')+(ED?' data-img="'+path+'"':'')+'>'+(real?'<img src="'+esc(val)+'" alt="">':ph(val))+'</div>';
}
function head(p,center){
  if(!ED&&!p.eyebrow&&!p.title&&!p.sub)return '';
  return '<div class="hd'+(center?' c':'')+'">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+(p.sub!=null?E('sub',p.sub,'p','lead'):'')+'</div>';
}
const btns=(p)=>(p.cta1||p.cta2)?'<div class="bts">'+B('cta1',p.cta1,'p')+B('cta2',p.cta2,'s')+'</div>':'';

/* ---------- 섹션 ---------- */
/* opts: 켜고 끌 수 있는 요소 [키, 이름, 기본값]  vars: 모양 선택  cols: 열 수 선택 */
const S={};
S.nav={name:'상단 메뉴',
  vars:[['default','로고 왼쪽'],['centered','로고 가운데'],['minimal','간단하게']],
  opts:[['cta','오른쪽 버튼',{label:'시작하기',href:'#'}],['link','오른쪽 글자 링크',{label:'인스타그램',href:'#'}]],
  vdef:{centered:{link:{label:'인스타그램',href:'#'}}},
  r:p=>{const v=p.variant||'default',lk=(p.link&&v==='centered')?'<a class="nr-l" href="'+esc(safeHref(p.link.href))+'"'+(ED?' data-e="link.label" data-sl data-link="link"':'')+'>'+esc(p.link.label)+'</a>':'';
    return '<div class="wrap nav-in nav-'+v+'">'+E('brand',p.brand,'a','logo',1)+'<nav class="nl">'+p.links.map((l,i)=>'<a href="'+esc(safeHref(l.href))+'"'+(ED?' data-e="links.'+i+'.label" data-sl data-link="links.'+i+'"':'')+'>'+esc(l.label)+'</a>').join('')+'</nav><div class="nr">'+lk+(v==='minimal'?'':B('cta',p.cta,v==='centered'?'s sm':'p sm'))+'<button class="nav-tg" type="button" aria-label="메뉴 열기"><i></i><i></i></button></div></div>'}};
S.hero={name:'메인 소개',
  vars:[['center','가운데 정렬'],['split','글 + 이미지'],['phone','글 + 휴대폰 화면'],['app','앱 소개 (스토어 버튼)'],['full','큰 배경 이미지'],['minimal','큰 글씨만'],['editorial','에디토리얼 (큰 제목 + 사진 2장)'],['expressive','개성 있는 큰 글씨']],
  vdef:{app:{badges:[{small:'Download on the',label:'App Store',href:'#'},{small:'GET IT ON',label:'Google Play',href:'#'}],note:'★ 4.8 · 앱스토어 교육 1위'},editorial:{image2:'ph2'},expressive:{aside:'(2019 — 2027)',scroll:'스크롤 ↓',star:true}},
  toggles:[['star','큰 글씨 뒤에 별 모양 (개성 있는 큰 글씨)']],
  opts:[['eyebrow','윗줄 문구','NEW'],['sub','설명 글','설명을 적어주세요.'],['cta1','주 버튼',{label:'시작하기',href:'#'}],['cta2','보조 버튼',{label:'더 알아보기',href:'#'}],['note','작은 안내 문구','신용카드 없이 무료로 시작'],['image','이미지','ph1'],['form','이메일 입력칸',{ph:'이메일 주소',button:'구독하기'}]],
  r:p=>{
    const v=p.variant||'center';
    const form=p.form?'<form class="sub"><input type="email" placeholder="'+esc(p.form.ph)+'"'+(ED?' readonly tabindex="-1"':'')+'><button class="btn btn-p" type="submit"'+(ED?' data-e="form.button" data-sl':'')+'>'+esc(p.form.button)+'</button></form>':'';
    const txt=(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','pill',1):'')+E('title',p.title,'h1','h1')+(p.sub!=null?E('sub',p.sub,'p','lead'):'')+form+btns(p)+(p.note!=null?E('note',p.note,'p','note'):'');
    if(v==='app'){const bd=(p.badges||[]).map((b,i)=>'<a class="stb" href="'+esc(safeHref(b.href))+'"'+(ED?' data-link="badges.'+i+'"':'')+'>'+E('badges.'+i+'.small',b.small,'small','',1)+E('badges.'+i+'.label',b.label,'strong','',1)+'</a>').join('');
      return '<div class="wrap g2 hs"><div class="hs-t">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h1','h1')+(p.sub!=null?E('sub',p.sub,'p','lead'):'')+(bd?'<div class="stbs">'+bd+'</div>':'')+(p.note!=null?E('note',p.note,'p','note'):'')+'</div><div class="phw"><div class="phn">'+IMG('image',p.image||'ph4','phs','9/19.5')+'</div></div></div>'}
    if(v==='editorial')return '<div class="wrap hed">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','mu hed-e',1):'')+E('title',p.title,'h1','h1 hed-t')+'<div class="hed-r"><div>'+(p.sub!=null?E('sub',p.sub,'p','mu hed-s'):'')+'</div>'+B('cta1',p.cta1,'s')+'</div><div class="hed-g">'+IMG('image',p.image||'ph1','','16/10')+IMG('image2',p.image2||'ph2','','4/5')+'</div></div>';
    if(v==='expressive')return '<div class="wrap hex"><div class="hex-th">'+E('title',p.title,'h1','hex-t')+(p.star!==false?'<svg class="hex-st" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.9 6.8 5.2 11.1 12 12-6.8.9-11.1 5.2-12 12-.9-6.8-5.2-11.1-12-12 6.8-.9 11.1-5.2 12-12z"/></svg>':'')+'</div>'+'<div class="hex-b">'+(p.sub!=null?E('sub',p.sub,'p','hex-s'):'<span></span>')+(p.aside!=null?E('aside',p.aside,'span','mu',1):'<span></span>')+(p.scroll!=null?E('scroll',p.scroll,'span','mu',1):'<span></span>')+'</div></div>';
    if(v==='full')return '<div class="hf">'+IMG('image',p.image||'ph6','hf-bg')+'<div class="hf-sh"></div><div class="wrap hf-in">'+txt+'</div></div>';
    if(v==='split')return '<div class="wrap g2 hs"><div class="hs-t">'+txt+'</div>'+(p.image!=null?IMG('image',p.image,'hs-im','4/5'):'')+'</div>';
    if(v==='phone')return '<div class="wrap g2 hs"><div class="hs-t">'+txt+'</div><div class="phw"><div class="phn">'+IMG('image',p.image||'ph4','phs','9/19.5')+'</div></div></div>';
    if(v==='minimal')return '<div class="wrap hm">'+txt+(p.image!=null?IMG('image',p.image,'hm-im','21/9'):'')+'</div>';
    return '<div class="wrap hc">'+txt+(p.image!=null?IMG('image',p.image,'hc-im','16/8'):'')+'</div>';
  }};
S.logos={name:'함께하는 곳 (로고)',
  r:p=>'<div class="wrap">'+E('title',p.title,'p','lg-t',1)+'<div class="lgs">'+p.items.map((t,i)=>E('items.'+i,t,'span','lgo',1)).join('')+'</div></div>'};
S.features={name:'특징 목록',
  vars:[['cards','카드'],['bento','벤토 (큰 카드 + 작은 카드)'],['plain','아이콘 + 글'],['numbered','번호 매기기'],['list','가로 줄 목록']],cols:[2,3,4],
  vdef:{bento:{image:'ph1'}},
  opts:[['eyebrow','윗줄 문구','FEATURES'],['sub','설명 글','설명을 적어주세요.']],
  r:p=>{const v=p.variant||'cards';
    if(v==='bento'){const it=p.items||[];return '<div class="wrap">'+head(p,0)+'<div class="bn">'+it.map((x,i)=>'<div class="bn-c'+(i===0?' bn-big':'')+(i===it.length-1&&i>1?' bn-dk':'')+'">'+(x.num!=null&&i>0?E('items.'+i+'.num',x.num,'strong','bn-n',1):E('items.'+i+'.title',x.title,'h3','h3',1))+E('items.'+i+'.text',x.text,'p','mu')+(i===0?IMG('image',p.image||'ph1','bn-im','16/9'):'')+'</div>').join('')+'</div></div>'}
    return '<div class="wrap">'+head(p,v!=='list')+'<div class="fs fs-'+v+' cols'+(p.cols||3)+'">'+p.items.map((it,i)=>'<div class="fi">'+(v==='numbered'?'<span class="fn">'+String(i+1).padStart(2,'0')+'</span>':v==='list'?'':'<span class="fic"'+(ED?' data-icon="items.'+i+'.icon"':'')+'>'+icon(it.icon)+'</span>')+'<div>'+E('items.'+i+'.title',it.title,'h3','h3')+E('items.'+i+'.text',it.text,'p','mu')+'</div></div>').join('')+'</div></div>'}};
S.split={name:'이미지 + 설명',
  opts:[['eyebrow','윗줄 문구','ABOUT'],['cta1','버튼',{label:'자세히 보기',href:'#'}]],toggles:[['reverse','이미지를 왼쪽에']],
  r:p=>'<div class="wrap g2 sp'+(p.reverse?' rev':'')+'"><div class="sp-t">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+E('text',p.text,'p','lead')+(p.bullets&&p.bullets.length?'<ul class="ck">'+p.bullets.map((b,i)=>'<li>'+icon('check')+E('bullets.'+i,b,'span','',1)+'</li>').join('')+'</ul>':'')+btns(p)+'</div>'+IMG('image',p.image,'sp-im',p.ratio||'5/4')+'</div>'};
S.gallery={name:'사진 · 작업물',
  vars:[['grid','바둑판'],['masonry','엇갈린 배치'],['wide','큰 사진 + 작은 사진']],cols:[2,3,4],
  opts:[['eyebrow','윗줄 문구','WORKS'],['sub','설명 글','설명을 적어주세요.']],
  r:p=>{const v=p.variant||'grid',rs=v==='masonry'?['4/5','1/1','4/3','1/1','4/5','4/3']:null;
    return '<div class="wrap">'+head(p)+'<div class="gl gl-'+v+' cols'+(p.cols||3)+'">'+p.items.map((it,i)=>'<figure class="gi">'+IMG('items.'+i+'.image',it.image,'',v==='wide'?(i===0?'16/10':'4/3'):rs?rs[i%rs.length]:(p.ratio||'4/3'))+((ED||it.title||it.meta)&&(it.title!=null)?'<figcaption>'+E('items.'+i+'.title',it.title,'strong','',1)+E('items.'+i+'.meta',it.meta,'span','mu',1)+'</figcaption>':'')+'</figure>').join('')+'</div></div>'}};
S.stats={name:'숫자로 보기',
  opts:[['title','제목','숫자로 보는 성과']],
  r:p=>'<div class="wrap">'+(p.title!=null?'<div class="hd c">'+E('title',p.title,'h2','h2')+'</div>':'')+'<div class="st">'+p.items.map((it,i)=>'<div class="sti">'+E('items.'+i+'.num',it.num,'strong','stn',1)+E('items.'+i+'.label',it.label,'span','mu',1)+'</div>').join('')+'</div></div>'};
S.statement={name:'큰 문장',
  opts:[['eyebrow','윗줄 문구','OUR STORY'],['by','글쓴이','— 이름']],
  r:p=>'<div class="wrap stm">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('text',p.text,'p','stt')+(p.by!=null?E('by',p.by,'p','mu',1):'')+'</div>'};
S.pricing={name:'요금제',
  opts:[['eyebrow','윗줄 문구','PRICING'],['sub','설명 글','설명을 적어주세요.']],
  r:p=>'<div class="wrap">'+head(p,1)+'<div class="pr n'+p.plans.length+'">'+p.plans.map((pl,i)=>'<div class="pc'+(pl.featured?' pft':'')+'">'+(pl.featured?'<span class="pbd">추천</span>':'')+E('plans.'+i+'.name',pl.name,'h3','h3',1)+'<div class="pp">'+E('plans.'+i+'.price',pl.price,'strong','',1)+E('plans.'+i+'.period',pl.period,'span','mu',1)+'</div>'+E('plans.'+i+'.desc',pl.desc,'p','mu')+'<ul class="ck">'+pl.features.map((f,j)=>'<li>'+icon('check')+E('plans.'+i+'.features.'+j,f,'span','',1)+'</li>').join('')+'</ul>'+B('plans.'+i+'.cta',pl.cta,pl.featured?'p':'s')+'</div>').join('')+'</div></div>'};
S.testimonials={name:'후기',
  vars:[['cards','카드 여러 장'],['quote','큰 인용 한 장']],
  opts:[['eyebrow','윗줄 문구','REVIEWS']],
  r:p=>{const v=p.variant||'cards';
    if(v==='quote'){const it=(p.items||[])[0]||{};return '<div class="wrap tq">'+E('items.0.quote',it.quote,'blockquote','tq-q')+'<div class="tq-a"><span class="av">'+esc((it.name||'?').trim().charAt(0))+'</span><span>'+E('items.0.name',it.name,'strong','',1)+E('items.0.role',it.role,'span','mu',1)+'</span></div></div>'}
    return '<div class="wrap">'+head(p,1)+'<div class="ts n'+Math.min(p.items.length,3)+'">'+p.items.map((it,i)=>'<figure class="tc"><div class="stars">'+icon('star','sti2').repeat(5)+'</div>'+E('items.'+i+'.quote',it.quote,'blockquote','')+'<figcaption><span class="av">'+esc((it.name||'?').trim().charAt(0))+'</span><span>'+E('items.'+i+'.name',it.name,'strong','',1)+E('items.'+i+'.role',it.role,'span','mu',1)+'</span></figcaption></figure>').join('')+'</div></div>'}};
S.faq={name:'자주 묻는 질문',
  opts:[['sub','설명 글','더 궁금한 점은 언제든 문의해 주세요.']],
  r:p=>'<div class="wrap fq-w">'+head(p)+'<div class="fq">'+p.items.map((it,i)=>ED?'<div class="fqi open"><div class="fqq">'+E('items.'+i+'.q',it.q,'span','',1)+'<b>+</b></div>'+E('items.'+i+'.a',it.a,'p','mu')+'</div>':'<details class="fqi"'+(i===0?' open':'')+'><summary class="fqq"><span>'+tx(it.q)+'</span><b>+</b></summary><p class="mu">'+tx(it.a)+'</p></details>').join('')+'</div></div>'};
S.menu={name:'메뉴판 · 가격표',
  opts:[['eyebrow','윗줄 문구','MENU'],['sub','설명 글','설명을 적어주세요.']],
  r:p=>'<div class="wrap">'+head(p,1)+'<div class="mn">'+p.groups.map((g,i)=>'<div class="mg">'+E('groups.'+i+'.name',g.name,'h3','mgh',1)+g.items.map((it,j)=>'<div class="mi"><div class="mit">'+E('groups.'+i+'.items.'+j+'.name',it.name,'strong','',1)+'<i></i>'+E('groups.'+i+'.items.'+j+'.price',it.price,'span','mpr',1)+'</div>'+E('groups.'+i+'.items.'+j+'.desc',it.desc,'p','mu')+'</div>').join('')+'</div>').join('')+'</div></div>'};
S.schedule={name:'일정 · 시간표',
  vars:[['list','시간 + 내용'],['timetable','시간표 (장소 표시)']],
  opts:[['eyebrow','윗줄 문구','SCHEDULE'],['sub','설명 글','설명을 적어주세요.']],
  r:p=>{const v=p.variant||'list';
    if(v==='timetable')return '<div class="wrap"><div class="hd tt-h"><div>'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+'</div>'+((p.days&&p.days.length)?'<div class="tt-d">'+p.days.map((d,i)=>E('days.'+i,d,'span','tt-p'+(i===0?' on':''),1)).join('')+'</div>':'')+'</div><ol class="tt">'+p.items.map((it,i)=>'<li>'+E('items.'+i+'.time',it.time,'span','mu tt-t',1)+'<div>'+E('items.'+i+'.title',it.title,'strong','',1)+E('items.'+i+'.text',it.text,'span','mu',1)+'</div>'+(it.place!=null?E('items.'+i+'.place',it.place,'span','tt-pl',1):'')+'</li>').join('')+'</ol></div>';
    return '<div class="wrap">'+head(p)+'<ol class="tl">'+p.items.map((it,i)=>'<li>'+E('items.'+i+'.time',it.time,'span','tlt',1)+'<div>'+E('items.'+i+'.title',it.title,'h3','h3')+E('items.'+i+'.text',it.text,'p','mu')+'</div></li>').join('')+'</ol></div>'}};
S.team={name:'사람 소개',cols:[3,4],
  vars:[['grid','여러 명'],['instructor','한 명 (강사·대표 소개)']],
  vdef:{instructor:{image:'ph1',stats:[{num:'12,000명',label:'누적 수강생'},{num:'4.9',label:'평균 별점'},{num:'30곳',label:'협업 브랜드'}]}},
  opts:[['eyebrow','윗줄 문구','PEOPLE'],['sub','설명 글','설명을 적어주세요.']],
  r:p=>{if((p.variant||'grid')==='instructor')return '<div class="wrap g2 lc ins">'+IMG('image',p.image||'ph1','lc-im','4/5')+'<div class="lc-t">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+(p.sub!=null?E('sub',p.sub,'p','lead'):'')+((p.stats&&p.stats.length)?'<div class="ins-s">'+p.stats.map((x,i)=>'<div>'+E('stats.'+i+'.num',x.num,'strong','',1)+E('stats.'+i+'.label',x.label,'span','mu',1)+'</div>').join('')+'</div>':'')+'</div></div>';
    return '<div class="wrap">'+head(p,1)+'<div class="tm cols'+(p.cols||4)+'">'+p.items.map((it,i)=>'<div class="tmi">'+IMG('items.'+i+'.image',it.image,'',p.ratio||'1/1')+E('items.'+i+'.name',it.name,'h3','h3',1)+E('items.'+i+'.role',it.role,'p','mu',1)+'</div>').join('')+'</div></div>'}};
S.posts={name:'글 목록',cols:[2,3],
  opts:[['eyebrow','윗줄 문구','LATEST'],['sub','설명 글','설명을 적어주세요.']],
  r:p=>'<div class="wrap">'+head(p)+'<div class="ps cols'+(p.cols||3)+'">'+p.items.map((it,i)=>'<article class="pst">'+IMG('items.'+i+'.image',it.image,'','16/10')+'<div class="psm">'+E('items.'+i+'.tag',it.tag,'span','tag',1)+E('items.'+i+'.date',it.date,'span','mu',1)+'</div>'+E('items.'+i+'.title',it.title,'h3','h3')+E('items.'+i+'.text',it.text,'p','mu')+'</article>').join('')+'</div></div>'};
S.cta={name:'행동 유도 (CTA)',
  vars:[['box','박스'],['band','띠'],['subscribe','이메일 구독']],
  opts:[['sub','설명 글','설명을 적어주세요.'],['cta2','보조 버튼',{label:'문의하기',href:'#'}],['note','작은 안내 문구','언제든 해지할 수 있어요.']],
  r:p=>{const v=p.variant||'box';
    const form=(v==='subscribe'||(v==='band'&&p.ph))?'<form class="sub"><input type="email" placeholder="'+esc(p.ph||'이메일 주소')+'"'+(ED?' readonly tabindex="-1"':'')+'>'+(p.cta1?'<button class="btn btn-p" type="submit"'+(ED?' data-e="cta1.label" data-sl':'')+'>'+esc(p.cta1.label)+'</button>':'')+'</form>':btns(p);
    return '<div class="wrap"><div class="ctab ctab-'+v+'"><div>'+E('title',p.title,'h2','h2')+(p.sub!=null?E('sub',p.sub,'p','lead'):'')+'</div><div class="ctr">'+form+(p.note!=null?E('note',p.note,'p','note'):'')+'</div></div></div>'}};
S.contact={name:'연락처 · 오시는 길',
  opts:[['eyebrow','윗줄 문구','CONTACT'],['image','지도/사진 영역','ph5']],toggles:[['form','문의 입력 폼']],
  r:p=>'<div class="wrap g2 ct"><div>'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+E('text',p.text,'p','lead')+'<dl class="cti">'+p.items.map((it,i)=>'<div>'+E('items.'+i+'.label',it.label,'dt','',1)+E('items.'+i+'.value',it.value,'dd','')+'</div>').join('')+'</dl></div><div>'+(p.form?'<form class="cf"><input placeholder="이름"'+(ED?' readonly tabindex="-1"':'')+'><input placeholder="이메일 또는 연락처"'+(ED?' readonly tabindex="-1"':'')+'><textarea rows="5" placeholder="남기실 말씀"'+(ED?' readonly tabindex="-1"':'')+'></textarea><button class="btn btn-p" type="submit"'+(ED?' data-e="button" data-sl':'')+'>'+esc(p.button||'보내기')+'</button></form>':'')+(p.image!=null?IMG('image',p.image,'ct-im','4/3'):'')+'</div></div>'};
S.bio={name:'프로필 · 링크 모음',
  opts:[['tags','작은 태그','디자이너 · 서울']],
  r:p=>'<div class="bio">'+IMG('avatar',p.avatar,'bav','1/1')+E('name',p.name,'h1','bnm',1)+(p.tags!=null?E('tags',p.tags,'p','mu',1):'')+E('bio',p.bio,'p','bbi')+'<div class="bls">'+p.links.map((l,i)=>B('links.'+i,l,i===0?'p':'s')).join('')+'</div>'+(p.socials&&p.socials.length?'<div class="bso">'+p.socials.map((s,i)=>'<a href="'+esc(safeHref(s.href))+'"'+(ED?' data-e="socials.'+i+'.label" data-sl data-link="socials.'+i+'"':'')+'>'+esc(s.label)+'</a>').join('')+'</div>':'')+'</div>'};
S.waitlist={name:'사전 신청 · 카운트다운',
  vars:[['email','이메일 받기'],['countdown','카운트다운']],
  opts:[['eyebrow','윗줄 문구','출시 예정'],['sub','설명 글','설명을 적어주세요.'],['proof','신청 인원 문구','이미 1,240명이 신청했어요']],
  r:p=>{const v=p.variant||'email',f=p.form||{ph:'이메일',button:'신청'};
    const form='<form class="sub"><input type="email" placeholder="'+esc(f.ph)+'"'+(ED?' readonly tabindex="-1"':'')+'><button class="btn btn-p" type="submit"'+(ED?' data-e="form.button" data-sl':'')+'>'+esc(f.button)+'</button></form>';
    if(v==='countdown')return '<div class="wrap wl-cd"><div class="wl-t">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+form+'</div><div class="cds">'+(p.items||[]).map((it,i)=>'<div class="cd"><strong>'+(ED?'<span data-e="items.'+i+'.num" data-sl>'+esc(it.num)+'</span>':esc(it.num))+'</strong>'+E('items.'+i+'.label',it.label,'span','mu',1)+'</div>').join('')+'</div></div>';
    return '<div class="wrap wl-em">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','pill pdot',1):'')+E('title',p.title,'h1','h1')+(p.sub!=null?E('sub',p.sub,'p','lead'):'')+form+(p.proof!=null?'<div class="prf"><span class="pav"><i></i><i></i><i></i></span>'+E('proof',p.proof,'span','mu',1)+'</div>':'')+'</div>'}};
S.products={name:'제품 목록',cols:[2,3,4],
  opts:[['eyebrow','윗줄 문구','제품'],['cta1','오른쪽 버튼',{label:'전체 보기',href:'#'}]],
  r:p=>'<div class="wrap"><div class="hd pr-h"><div>'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+'</div>'+B('cta1',p.cta1,'s')+'</div><div class="prs cols'+(p.cols||4)+'">'+(p.items||[]).map((it,i)=>'<div class="pri">'+IMG('items.'+i+'.image',it.image,'',p.ratio||'4/5')+E('items.'+i+'.name',it.name,'strong','prn',1)+E('items.'+i+'.desc',it.desc,'span','mu',1)+E('items.'+i+'.price',it.price,'b','prp',1)+'</div>').join('')+'</div></div>'};
S.marquee={name:'흐르는 띠',
  r:p=>{const set=(ed)=>(p.items||[]).map((t,i)=>(ed?E('items.'+i,t,'span','mq-i',1):'<span class="mq-i">'+esc(t)+'</span>')+'<span class="mq-s" aria-hidden="true">✦</span>').join('');
    return '<div class="mq'+(ED?' mq-ed':'')+'"><div class="mq-tr">'+set(true)+(ED?'':set(false)+set(false)+set(false))+'</div></div>'}};
S.location={name:'오시는 길 · 영업시간',
  opts:[['eyebrow','윗줄 문구','오시는 길'],['cta1','주 버튼',{label:'지도 앱으로 보기',href:'#'}],['cta2','보조 버튼',{label:'전화 걸기',href:'tel:'}]],toggles:[['reverse','지도를 오른쪽에']],
  r:p=>'<div class="wrap g2 lc'+(p.reverse?' rev':'')+'">'+IMG('image',p.image,'lc-im','4/3')+'<div class="lc-t">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+'<dl class="rows">'+(p.rows||[]).map((r,i)=>'<div class="rw">'+E('rows.'+i+'.label',r.label,'dt','mu',1)+E('rows.'+i+'.value',r.value,'dd','',1)+'</div>').join('')+'</dl>'+btns(p)+'</div></div>'};
S.links={name:'링크 버튼 모음',
  r:p=>'<div class="wrap lk-w">'+(p.title!=null?'<div class="hd c">'+E('title',p.title,'h2','h2')+'</div>':'')+'<div class="lks">'+(p.items||[]).map((l,i)=>'<a class="lk'+(i===0?' lk-p':'')+'" href="'+esc(safeHref(l.href))+'"'+(ED?' data-e="items.'+i+'.label" data-sl data-link="items.'+i+'"':'')+'>'+esc(l.label)+'</a>').join('')+'</div></div>'};
S.profile={name:'프로필 소개',
  vars:[['compact','가운데 정렬'],['left','왼쪽 정렬']],
  opts:[['role','직함 · 지역','디자이너 · 서울'],['socials','링크 목록',[{label:'Instagram',href:'#'}]]],
  r:p=>{const v=p.variant||'compact',so=(p.socials&&p.socials.length)?'<div class="pf-so">'+p.socials.map((l,i)=>'<a href="'+esc(safeHref(l.href))+'"'+(ED?' data-e="socials.'+i+'.label" data-sl data-link="socials.'+i+'"':'')+'>'+esc(l.label)+'</a>').join('')+'</div>':'';
    if(v==='left')return '<div class="wrap pf pf-l"><div class="pf-h">'+IMG('avatar',p.avatar,'pf-av','1/1')+'<div>'+E('name',p.name,'h3','pf-n',1)+E('role',p.role,'p','mu',1)+'</div></div>'+E('bio',p.bio,'p','pf-b')+so+'</div>';
    return '<div class="wrap pf pf-c">'+IMG('avatar',p.avatar,'pf-av','1/1')+E('name',p.name,'h2','pf-n',1)+E('role',p.role,'p','mu',1)+E('bio',p.bio,'p','pf-b')+so+'</div>'}};
S.resume={name:'이력서 · 경력',
  r:p=>'<div class="wrap rs">'+(p.groups||[]).map((g,gi)=>'<div class="rsg">'+E('groups.'+gi+'.name',g.name,'h3','rsn mu',1)+'<div class="rsl">'+(g.items||[]).map((it,i)=>'<div class="rsi">'+E('groups.'+gi+'.items.'+i+'.period',it.period,'span','rsp mu',1)+'<div>'+E('groups.'+gi+'.items.'+i+'.title',it.title,'strong','',1)+E('groups.'+gi+'.items.'+i+'.text',it.text,'span','mu',1)+'</div></div>').join('')+'</div></div>').join('')+'</div>'};
S.projects={name:'프로젝트 목록',
  opts:[['count','오른쪽 개수','12개']],
  r:p=>'<div class="wrap pj"><div class="pj-h">'+E('label',p.label,'span','mu',1)+(p.count!=null?E('count',p.count,'span','mu',1):'')+'</div>'+(p.items||[]).map((it,i)=>'<a class="pj-r" href="'+esc(safeHref(it.href))+'"'+(ED?' data-link="items.'+i+'"':'')+'>'+E('items.'+i+'.title',it.title,'span','pj-t',1)+E('items.'+i+'.tag',it.tag,'span','pj-g mu',1)+E('items.'+i+'.year',it.year,'span','pj-y mu',1)+'</a>').join('')+'</div>'};
S.article={name:'글 상세',
  opts:[['image','대표 이미지','ph2'],['author','작성자','작성자 · 직함']],
  r:p=>'<div class="wrap ar">'+E('meta',p.meta,'p','mu ar-m',1)+E('title',p.title,'h1','ar-t')+(p.author!=null?'<div class="ar-a">'+IMG('avatar',p.avatar||'ph1','ar-av','1/1')+E('author',p.author,'span','',1)+'</div>':'')+(p.image!=null?IMG('image',p.image,'ar-im','16/9'):'')+'<div class="ar-b">'+(p.body||[]).map((b,i)=>b.t==='h'?E('body.'+i+'.text',b.text,'h3','ar-h'):b.t==='q'?E('body.'+i+'.text',b.text,'blockquote','ar-q'):E('body.'+i+'.text',b.text,'p','ar-p')).join('')+'</div></div>'};
S.exhibition={name:'전시 소개 · 작품',
  vars:[['info','전시 정보'],['artworks','작품 모음']],cols:[2,3,4],
  opts:[['eyebrow','윗줄 문구','전시'],['sub','설명 글','설명을 적어주세요.'],['cta1','버튼',{label:'관람 예약하기',href:'#'}]],toggles:[['reverse','사진을 오른쪽에']],
  r:p=>{const v=p.variant||'info';
    if(v==='artworks')return '<div class="wrap">'+head(p)+'<div class="prs cols'+(p.cols||3)+'">'+(p.items||[]).map((it,i)=>'<div class="pri">'+IMG('items.'+i+'.image',it.image,'',p.ratio||'4/5')+E('items.'+i+'.name',it.name,'strong','prn',1)+E('items.'+i+'.desc',it.desc,'span','mu',1)+'</div>').join('')+'</div></div>';
    return '<div class="wrap g2 lc ex'+(p.reverse?' rev':'')+'">'+IMG('image',p.image,'lc-im','4/5')+'<div class="lc-t">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h1 ex-t')+(p.sub!=null?E('sub',p.sub,'p','lead'):'')+'<dl class="rows">'+(p.rows||[]).map((r,i)=>'<div class="rw">'+E('rows.'+i+'.label',r.label,'dt','mu',1)+E('rows.'+i+'.value',r.value,'dd','',1)+'</div>').join('')+'</dl>'+btns(p)+'</div></div>'}};
S.rooms={name:'객실 · 상품 카드',cols:[2,3],
  opts:[['eyebrow','윗줄 문구','객실']],
  r:p=>'<div class="wrap">'+head(p)+'<div class="rms cols'+(p.cols||3)+'">'+(p.items||[]).map((it,i)=>'<div class="rm">'+IMG('items.'+i+'.image',it.image,'',p.ratio||'16/10')+E('items.'+i+'.name',it.name,'h3','h3 rm-n',1)+E('items.'+i+'.desc',it.desc,'p','mu rm-d',1)+'<div class="rm-f">'+E('items.'+i+'.price',it.price,'b','rm-p',1)+B('items.'+i+'.cta',it.cta,'s sm')+'</div></div>').join('')+'</div></div>'};
S.process={name:'진행 과정 · 시공 전후',
  vars:[['steps','단계 안내'],['ba','전후 비교']],cols:[3,4],
  opts:[['eyebrow','윗줄 문구','진행 과정'],['caption','아래 설명','기간 · 비용 · 내용']],
  r:p=>{const v=p.variant||'steps';
    if(v==='ba')return '<div class="wrap">'+head(p)+'<div class="ba"><div>'+E('beforeLabel',p.beforeLabel,'span','ba-l',1)+IMG('before',p.before,'','4/3')+'</div><div>'+E('afterLabel',p.afterLabel,'span','ba-l ba-a',1)+IMG('after',p.after,'','4/3')+'</div></div>'+(p.caption!=null?E('caption',p.caption,'p','mu ba-c',1):'')+'</div>';
    return '<div class="wrap">'+head(p)+'<ol class="stp cols'+(p.cols||4)+'">'+(p.items||[]).map((it,i)=>'<li><span class="stn">'+String(i+1).padStart(2,'0')+'</span>'+E('items.'+i+'.title',it.title,'h3','h3',1)+E('items.'+i+'.text',it.text,'p','mu')+'</li>').join('')+'</ol></div>'}};
S.invitation={name:'초대장 · 청첩장',
  opts:[['eyebrow','윗줄 문구','WEDDING INVITATION'],['date','날짜·시간','2027년 5월 22일'],['place','장소','장소 이름'],['text','인사말','인사말을 적어주세요.'],['cta1','주 버튼',{label:'참석 여부 알려주기',href:'#'}],['cta2','보조 버튼',{label:'마음 전하실 곳',href:'#'}]],
  r:p=>'<div class="wrap inv">'+IMG('image',p.image,'inv-im','5/6')+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','inv-e mu',1):'')+E('title',p.title,'h1','h1 inv-t')+(p.date!=null?E('date',p.date,'p','inv-d',1):'')+(p.place!=null?E('place',p.place,'p','mu inv-p',1):'')+(p.text!=null?E('text',p.text,'p','lead inv-x'):'')+btns(p)+'</div>'};
S.specimen={name:'브랜드 가이드 (색·서체·로고)',
  vars:[['colors','색'],['type','서체'],['logo','로고 사용법']],
  opts:[['sub','설명 글','설명을 적어주세요.']],
  r:p=>{const v=p.variant||'colors';
    if(v==='type')return '<div class="wrap g2 spt"><div>'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('sample','Aa 가'===p.sample||p.sample?p.sample:'Aa 가','h2','spt-a',1)+(p.notes||[]).map((n,i)=>E('notes.'+i,n,'p','mu spt-n',1)).join('')+'</div><div class="spt-l">'+(p.scale||[]).map((r,i)=>'<div class="spt-r">'+'<span class="mu spt-m">'+(ED?'<span data-e="scale.'+i+'.size" data-sl>'+esc(r.size)+'</span> / <span data-e="scale.'+i+'.role" data-sl>'+esc(r.role)+'</span>':esc(r.size)+' / '+esc(r.role))+'</span><span class="spt-s" style="font-size:'+(+r.px||16)+'px">'+esc(p.sampleText||'다람쥐 헌 쳇바퀴')+'</span></div>').join('')+'</div></div>';
    if(v==='logo')return '<div class="wrap">'+head(p)+'<div class="lgu">'+(p.logos||[]).map((l,i)=>'<div><div class="lgu-c lgu-'+(l.mode||'light')+'"><span class="lgu-m"></span>'+E('brand',p.brand,'b','',1)+'</div><p class="lgu-n mu">'+(l.ok?icon('check','ic lgu-ok'):'<svg class="ic lgu-no" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>')+E('logos.'+i+'.note',l.note,'span','',1)+'</p></div>').join('')+'</div></div>';
    return '<div class="wrap">'+head(p)+'<div class="swt">'+(p.colors||[]).map((c,i)=>'<div class="sw"><span class="sw-c" style="background:'+esc(c.hex)+'"'+(ED?' data-color="colors.'+i+'.hex"':'')+'></span>'+E('colors.'+i+'.name',c.name,'strong','',1)+E('colors.'+i+'.hex',c.hex,'span','mu sw-h',1)+'</div>').join('')+'</div></div>'}};
S.curriculum={name:'커리큘럼 (펼치는 목록)',
  opts:[['eyebrow','윗줄 문구','커리큘럼'],['sub','설명 글','설명을 적어주세요.'],['cta1','버튼',{label:'수강 신청하기',href:'#'}]],
  r:p=>'<div class="wrap g2 cu"><div class="cu-h">'+(p.eyebrow!=null?E('eyebrow',p.eyebrow,'p','eb',1):'')+E('title',p.title,'h2','h2')+(p.sub!=null?E('sub',p.sub,'p','lead'):'')+btns(p)+'</div><div class="cu-l">'+(p.items||[]).map((it,i)=>'<details class="cu-i"'+(i===0||ED?' open':'')+'><summary><span class="cu-n">'+String(i+1).padStart(2,'0')+'</span>'+E('items.'+i+'.title',it.title,'span','cu-t',1)+E('items.'+i+'.meta',it.meta,'span','mu cu-m',1)+'<span class="cu-x" aria-hidden="true"></span></summary><ul class="cu-ls">'+(it.lessons||[]).map((l,j)=>'<li>'+E('items.'+i+'.lessons.'+j,l,'span','',1)+'</li>').join('')+'</ul></details>').join('')+'</div></div>'};
S.footer={name:'하단 정보',
  vars:[['basic','기본'],['columns','여러 열 (링크 묶음)'],['simple','한 줄']],
  vdef:{columns:{groups:[{name:'제품',links:[{label:'기능',href:'#'},{label:'요금제',href:'#'}]},{name:'회사',links:[{label:'소개',href:'#'},{label:'채용',href:'#'}]},{name:'지원',links:[{label:'문의',href:'#'},{label:'도움말',href:'#'}]}]}},
  r:p=>{const v=p.variant||'basic',lk=(arr,pre)=>(arr||[]).map((l,i)=>'<a href="'+esc(safeHref(l.href))+'"'+(ED?' data-e="'+pre+'.'+i+'.label" data-sl data-link="'+pre+'.'+i+'"':'')+'>'+esc(l.label)+'</a>').join('');
    if(v==='simple')return '<div class="wrap ft-s">'+E('copy',p.copy,'p','mu cp',1)+'<nav class="ft-n">'+lk(p.links,'links')+'</nav></div>';
    if(v==='columns')return '<div class="wrap ftc"><div class="ftc-t"><div class="ft-l">'+E('brand',p.brand,'strong','logo',1)+E('text',p.text,'p','mu')+'</div>'+(p.groups||[]).map((g,gi)=>'<div class="ftc-g">'+E('groups.'+gi+'.name',g.name,'strong','',1)+lk(g.links,'groups.'+gi+'.links')+'</div>').join('')+'</div><div class="ftc-b">'+E('copy',p.copy,'p','mu cp',1)+'<nav class="ft-n">'+lk(p.links,'links')+'</nav></div></div>';
    return '<div class="wrap ft"><div class="ft-l">'+E('brand',p.brand,'strong','logo',1)+E('text',p.text,'p','mu')+'</div><nav class="ft-n">'+lk(p.links,'links')+'</nav>'+E('copy',p.copy,'p','mu cp',1)+'</div>'}};

/* 새로 추가할 때 쓰는 기본 내용 */
const DEF={
  nav:{brand:'브랜드',links:[{label:'소개',href:'#'},{label:'서비스',href:'#'},{label:'문의',href:'#'}],cta:{label:'시작하기',href:'#'}},
  hero:{variant:'center',eyebrow:'새로운 시작',title:'한 줄로 말하는\n우리의 가치',sub:'무엇을, 누구를 위해 하는지 두세 문장으로 설명해 주세요.',cta1:{label:'시작하기',href:'#'},cta2:{label:'더 알아보기',href:'#'},image:'ph1'},
  logos:{title:'이런 곳들과 함께하고 있어요',items:['NORTHWAY','Meadow','kiln&co','PARALLEL','Bluebird']},
  features:{variant:'cards',cols:3,eyebrow:'특징',title:'이래서 좋아요',sub:'핵심 장점을 짧게 소개하세요.',items:[{icon:'bolt',title:'빠르게',text:'설명을 적어주세요.'},{icon:'shield',title:'안전하게',text:'설명을 적어주세요.'},{icon:'heart',title:'편안하게',text:'설명을 적어주세요.'}]},
  split:{eyebrow:'소개',title:'이야기를 들려주세요',text:'이미지와 함께 보여줄 내용을 적어주세요.',bullets:['첫 번째 장점','두 번째 장점'],image:'ph2'},
  gallery:{variant:'grid',cols:3,title:'갤러리',items:[{image:'ph1'},{image:'ph2'},{image:'ph4'},{image:'ph3'},{image:'ph6'},{image:'ph5'}]},
  stats:{items:[{num:'120+',label:'함께한 고객'},{num:'98%',label:'만족도'},{num:'24h',label:'평균 응답 시간'}]},
  statement:{text:'우리가 믿는 것을 한 문장으로 크게 적어보세요.'},
  pricing:{title:'요금제',plans:[{name:'기본',price:'무료',period:'',desc:'처음 시작할 때',features:['기능 하나','기능 둘'],cta:{label:'시작하기',href:'#'}},{name:'프로',price:'₩19,000',period:'/월',desc:'본격적으로',features:['기본 기능 전부','기능 셋','기능 넷'],cta:{label:'시작하기',href:'#'},featured:true}]},
  testimonials:{title:'고객 후기',items:[{quote:'정말 만족스러웠어요.',name:'김하나',role:'고객'},{quote:'다시 이용할 거예요.',name:'이두리',role:'고객'},{quote:'주변에 추천했어요.',name:'박세나',role:'고객'}]},
  faq:{title:'자주 묻는 질문',items:[{q:'질문을 적어주세요',a:'답변을 적어주세요.'},{q:'두 번째 질문',a:'답변을 적어주세요.'}]},
  menu:{title:'메뉴',groups:[{name:'분류',items:[{name:'메뉴 이름',desc:'짧은 설명',price:'5,000'}]}]},
  schedule:{title:'일정',items:[{time:'10:00',title:'일정 이름',text:'설명'},{time:'11:00',title:'일정 이름',text:'설명'}]},
  team:{cols:4,title:'함께하는 사람들',items:[{name:'이름',role:'역할',image:'ph1'},{name:'이름',role:'역할',image:'ph2'},{name:'이름',role:'역할',image:'ph4'},{name:'이름',role:'역할',image:'ph3'}]},
  posts:{cols:3,title:'최근 글',items:[{tag:'분류',date:'2026.12.01',title:'글 제목',text:'요약',image:'ph1'},{tag:'분류',date:'2026.11.24',title:'글 제목',text:'요약',image:'ph2'},{tag:'분류',date:'2026.11.17',title:'글 제목',text:'요약',image:'ph4'}]},
  cta:{variant:'box',title:'지금 바로 시작해 보세요',sub:'한 줄 설명을 적어주세요.',cta1:{label:'시작하기',href:'#'}},
  contact:{title:'문의하기',text:'편하게 연락 주세요.',items:[{label:'이메일',value:'hello@example.com'},{label:'전화',value:'02-000-0000'}],form:true,button:'보내기'},
  bio:{avatar:'ph1',name:'이름',bio:'나를 소개하는 한두 줄',links:[{label:'링크 하나',href:'#'},{label:'링크 둘',href:'#'}],socials:[]},
  waitlist:{variant:'email',eyebrow:'출시 예정 · 2027년 3월',title:'곧 만나요.\n먼저 신청하면 30% 할인',sub:'출시 소식과 얼리버드 혜택을 가장 먼저 보내드려요. 스팸은 보내지 않아요.',form:{ph:'이메일 주소를 입력하세요',button:'사전 신청'},proof:'이미 1,240명이 신청했어요',items:[{num:'42',label:'일'},{num:'08',label:'시간'},{num:'31',label:'분'},{num:'17',label:'초'}]},
  products:{cols:4,eyebrow:'제품',title:'이번 시즌 라인업',cta1:{label:'전체 보기',href:'#'},items:[{image:'ph1',name:'제품 이름',desc:'짧은 설명 · 용량',price:'3,500원'},{image:'ph2',name:'제품 이름',desc:'짧은 설명 · 용량',price:'4,200원'},{image:'ph3',name:'제품 이름',desc:'짧은 설명 · 용량',price:'3,800원'},{image:'ph4',name:'제품 이름',desc:'짧은 설명 · 용량',price:'12,000원'}]},
  marquee:{items:['첫 번째 문구','두 번째 문구','세 번째 문구','네 번째 문구']},
  location:{image:'ph5',eyebrow:'오시는 길',title:'가까운 역에서\n걸어서 4분',rows:[{label:'주소',value:'서울 성동구 성수이로 00, 2층'},{label:'평일',value:'09:00 – 21:00'},{label:'주말',value:'10:00 – 20:00'},{label:'휴무',value:'매주 월요일'}],cta1:{label:'지도 앱으로 보기',href:'#'},cta2:{label:'전화 걸기',href:'tel:'}},
  links:{items:[{label:'가장 먼저 보여줄 링크',href:'#'},{label:'두 번째 링크',href:'#'},{label:'세 번째 링크',href:'#'},{label:'네 번째 링크',href:'#'}]},
  profile:{variant:'compact',avatar:'ph1',name:'김서윤',role:'프로덕트 디자이너 · 서울',bio:'사람들이 덜 헤매는 화면을 만들어요. 지금은 핀테크 스타트업에서 결제 경험을 설계하고 있어요.',socials:[{label:'Instagram',href:'#'},{label:'LinkedIn',href:'#'},{label:'Email',href:'mailto:'}]},
  resume:{groups:[{name:'경력',items:[{period:'2022 — 지금',title:'프로덕트 디자이너',text:'페이 · 결제 경험 리드'},{period:'2019 — 2022',title:'UX 디자이너',text:'커머스랩 · 장바구니·주문 개편'}]},{name:'학력',items:[{period:'2013 — 2017',title:'시각디자인 학사',text:'한국대학교'}]},{name:'수상',items:[{period:'2023',title:'레드닷 디자인 어워드',text:'결제 앱 리디자인'}]}]},
  projects:{label:'선택한 작업 (2019 — 2027)',count:'12개',items:[{title:'프로젝트 이름',tag:'분류 · 종류',year:'2027',href:'#'},{title:'프로젝트 이름',tag:'분류',year:'2026',href:'#'},{title:'프로젝트 이름',tag:'분류',year:'2025',href:'#'}]},
  article:{meta:'가이드 · 5분 읽기 · 2027년 3월 2일',title:'글 제목을 두 줄 이내로\n적어주세요',author:'작성자 · 직함',avatar:'ph1',image:'ph2',body:[{t:'p',text:'첫 문단을 적어주세요. 독자가 가장 먼저 읽는 글이에요.'},{t:'h',text:'1. 소제목'},{t:'p',text:'본문을 이어서 적어주세요.'},{t:'q',text:'“기억에 남는 한 줄을 인용으로 넣을 수 있어요.”'}]},
  exhibition:{variant:'info',image:'ph1',eyebrow:'개인전',title:'전시 제목',sub:'전시를 한두 문장으로 소개해 주세요.',rows:[{label:'기간',value:'2027.04.03 – 05.18'},{label:'장소',value:'갤러리 이름, 서울'},{label:'관람',value:'화–일 11:00 – 19:00'},{label:'입장',value:'무료'}],cta1:{label:'관람 예약하기',href:'#'},items:[{image:'ph1',name:'작품 이름',desc:'재료, 크기, 연도'},{image:'ph2',name:'작품 이름',desc:'재료, 크기, 연도'},{image:'ph3',name:'작품 이름',desc:'재료, 크기, 연도'}]},
  rooms:{eyebrow:'객실',title:'머무는 방',items:[{image:'ph1',name:'객실 이름',desc:'기준 2인 · 최대 3인 · 침대',price:'1박 180,000원부터',cta:{label:'예약',href:'#'}},{image:'ph2',name:'객실 이름',desc:'기준 2인 · 최대 4인 · 온돌',price:'1박 160,000원부터',cta:{label:'예약',href:'#'}},{image:'ph3',name:'객실 이름',desc:'기준 4인 · 최대 6인 · 개별 마당',price:'1박 320,000원부터',cta:{label:'예약',href:'#'}}]},
  process:{variant:'steps',eyebrow:'진행 과정',title:'상담부터 입주까지 4단계',items:[{title:'현장 상담',text:'공간을 직접 보고 예산과 일정을 함께 정해요.'},{title:'디자인',text:'도면과 3D 이미지로 완성 모습을 미리 보여드려요.'},{title:'시공',text:'공정마다 사진으로 진행 상황을 공유해요.'},{title:'입주·관리',text:'입주 후 1년 동안 무상으로 점검해요.'}],before:'ph3',after:'ph2',beforeLabel:'Before',afterLabel:'After',caption:'기간 5주 · 비용 4,200만 원 · 철거, 목공, 전기, 타일, 도장'},
  invitation:{image:'ph1',eyebrow:'WEDDING INVITATION',title:'민준 그리고 서연',date:'2027년 5월 22일 토요일 오후 1시',place:'더 가든 하우스, 서울 성북구',text:'서로의 계절이 되어 주기로 했습니다.\n귀한 걸음으로 축복해 주시면 감사하겠습니다.',cta1:{label:'참석 여부 알려주기',href:'#'},cta2:{label:'마음 전하실 곳',href:'#'}},
  specimen:{variant:'colors',eyebrow:'02 — 색',title:'브랜드 색',sub:'주 색은 화면의 10%만 써요. 나머지는 바탕색과 글자색으로 채워요.',colors:[{name:'주 색',hex:'#2F5BFF'},{name:'글자',hex:'#0B0B0C'},{name:'보조 글자',hex:'#6B6B70'},{name:'면',hex:'#F5F5F3'},{name:'바탕',hex:'#FFFFFF'}],sample:'Aa 가',notes:['제목: 제목 글꼴','본문: Pretendard'],scale:[{size:'72',role:'큰 제목',px:72},{size:'40',role:'섹션 제목',px:40},{size:'24',role:'카드 제목',px:24},{size:'19',role:'강조 본문',px:19},{size:'16',role:'본문',px:16}],sampleText:'다람쥐 헌 쳇바퀴',logos:[{mode:'light',ok:true,note:'기본: 밝은 바탕 위 검정 로고, 여백은 로고 높이만큼'},{mode:'dark',ok:true,note:'어두운 바탕에서는 흰 로고'},{mode:'accent',ok:false,note:'주 색 바탕 위에는 쓰지 않아요'}],brand:'Brand'},
  curriculum:{eyebrow:'커리큘럼',title:'8주 동안 배우는 것',sub:'총 24강 · 8시간 30분 · 평생 소장',cta1:{label:'수강 신청하기',href:'#'},items:[{title:'시작하기',meta:'3강 · 32분',lessons:['수업 소개와 준비물','도구 설치하기','첫 결과물 만들어 보기']},{title:'기본 원리',meta:'5강 · 1시간 40분',lessons:['핵심 개념','따라 하기']},{title:'실전 프로젝트',meta:'8강 · 3시간 10분',lessons:['프로젝트 시작','마무리']},{title:'포트폴리오 정리',meta:'5강 · 1시간 50분',lessons:['정리하기']},{title:'보너스: 질의응답',meta:'3강 · 1시간 18분',lessons:['자주 받은 질문']}]},
  footer:{brand:'브랜드',text:'한 줄 소개',links:[{label:'이용약관',href:'#'},{label:'개인정보처리방침',href:'#'}],copy:'© 2026 브랜드'},
};

/* ---------- 공통 사이트 CSS ---------- */
const CSSX=`
.pdot::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--acc);display:inline-block}
.wl-em{text-align:center;max-width:860px}.wl-em .pill{background:var(--bg);border:1px solid var(--ln);color:var(--fg);font-weight:500}
.wl-em .sub{margin:36px auto 0}.prf{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:28px;font-size:14px}
.pav{display:inline-flex}.pav i{width:24px;height:24px;border-radius:50%;background:var(--ln);border:2px solid var(--bg);margin-left:-8px}.pav i:first-child{margin-left:0}
.sub{background:var(--pg,var(--bg));border:1px solid var(--ln);border-radius:var(--rb);padding:6px}
.sub input{border:0;background:transparent;height:46px;padding:0 16px}.sub input:focus{border-color:transparent}.sub .btn{height:46px}
.wl-cd{display:grid;grid-template-columns:1fr auto;gap:48px;align-items:center}.wl-t .sub{margin-top:28px;max-width:480px}
.cds{display:flex;gap:14px}.cd{width:112px;padding:26px 0 22px;border-radius:var(--r);background:var(--pg,var(--bg));display:flex;flex-direction:column;align-items:center;gap:6px}.cd strong{font-family:var(--fh);font-size:52px;font-weight:var(--hw);letter-spacing:-.04em;line-height:1}.cd .mu{font-size:14px}
.pr-h{max-width:none;display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:48px}.pr-h .h2{margin:0}
.prs{display:grid;gap:24px}.prs.cols2{grid-template-columns:repeat(2,minmax(0,1fr))}.prs.cols3{grid-template-columns:repeat(3,minmax(0,1fr))}.prs.cols4{grid-template-columns:repeat(4,minmax(0,1fr))}
.pri{display:flex;flex-direction:column;gap:4px}.pri .im{border-radius:var(--r);margin-bottom:10px}.prn{font-size:16px;font-weight:600}.pri .mu{font-size:14px}.prp{font-size:16px;margin-top:2px}
.mq{background:var(--acc);color:var(--accfg);overflow:hidden;padding:22px 0;white-space:nowrap}.mq-tr{display:inline-flex;align-items:center;gap:36px;animation:mqs 40s linear infinite;padding-right:36px}
.mq-ed .mq-tr{animation:none}.mq-i{font-size:18px;font-weight:600}.mq-s{font-size:16px}
@keyframes mqs{to{transform:translateX(-25%)}}@media(prefers-reduced-motion:reduce){.mq-tr{animation:none}}
.lc{align-items:center;gap:64px}.lc .lc-im{border-radius:var(--r)}.lc.rev .lc-im{order:2}.lc-t .h2{margin-bottom:28px}
.rows{margin:0 0 32px;border-top:0}.rw{display:grid;grid-template-columns:84px 1fr;gap:16px;align-items:center;padding:16px 0;border-bottom:1px solid var(--ln)}.rw:first-child{padding-top:4px}.rw dt,.rw dd{margin:0}.rw dt{font-size:14px}
.lk-w{max-width:560px}.lks{display:flex;flex-direction:column;gap:14px}
.lk{display:flex;align-items:center;justify-content:center;height:62px;border-radius:var(--rb);border:1px solid var(--ln);background:var(--bg);color:var(--fg);font-weight:600;font-size:16px;text-decoration:none;transition:transform .15s}.lk:hover{transform:translateY(-1px)}
.lk-p{background:var(--acc);color:var(--accfg);border-color:var(--acc)}
.pf{max-width:720px}.pf-c{text-align:center;display:flex;flex-direction:column;align-items:center}.pf-av{width:96px;border-radius:50%;margin-bottom:20px}.pf-n{margin:0;font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);font-size:36px;line-height:1.2}
.pf-c .mu{margin:6px 0 0;font-size:15px}.pf-b{margin:24px 0 0;font-size:18px;line-height:1.75;max-width:620px}.pf-so{display:flex;gap:20px;margin-top:22px;font-size:14px}.pf-so a{color:var(--mu);text-decoration:none}.pf-so a:hover{color:var(--fg)}
.pf-l{margin-left:auto;margin-right:auto;max-width:var(--mw)}.pf-h{display:flex;align-items:center;gap:18px}.pf-l .pf-av{width:64px;margin:0}.pf-l .pf-n{font-size:22px}.pf-l .mu{margin:2px 0 0;font-size:14px}.pf-l .pf-b{max-width:720px;margin-top:28px}
.rs{display:flex;flex-direction:column;gap:72px}.rsg{display:grid;grid-template-columns:207px 1fr;gap:0}.rsn{margin:0;font-size:14px;font-weight:500;font-family:var(--fb);letter-spacing:0}
.rsl{display:flex;flex-direction:column;gap:28px}.rsi{display:grid;grid-template-columns:172px 1fr;gap:0}.rsp{font-size:14px;padding-top:2px}.rsi strong{display:block;font-size:16px}.rsi .mu{font-size:15px}
.pj-h{display:flex;justify-content:space-between;font-size:14px;padding-bottom:20px;border-bottom:1px solid var(--ln)}
.pj-r{display:grid;grid-template-columns:1fr 200px 80px;align-items:center;gap:24px;padding:26px 0;border-bottom:1px solid var(--ln);color:var(--fg);text-decoration:none}
.pj-t{font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);font-size:clamp(34px,5vw,56px);line-height:1.15}.pj-y{text-align:right}.pj-g,.pj-y{font-size:14px}.pj-r:hover .pj-t{color:var(--acc)}
.ar{max-width:760px}.ar-m{font-size:14px;margin:0 0 20px}.ar-t{font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);font-size:clamp(34px,5vw,52px);line-height:1.18;margin:0 0 28px}
.ar-a{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:500;margin-bottom:40px}.ar-av{width:32px;border-radius:50%}.ar-im{border-radius:var(--r);margin-bottom:40px}
.ar-b{font-size:17px;line-height:1.85}.ar-p{margin:0 0 20px}.ar-h{font-size:22px;margin:40px 0 16px;font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht)}
.ar-q{margin:32px 0;padding:4px 0 4px 20px;border-left:3px solid var(--acc);color:var(--mu);font-size:18px}
@media(max-width:640px){.rsg{grid-template-columns:1fr;gap:16px}.rsi{grid-template-columns:1fr;gap:4px}.rs{gap:48px}.pj-r{grid-template-columns:1fr auto;gap:6px 16px;padding:20px 0}.pj-g{grid-column:1;grid-row:2}.pj-y{grid-column:2;grid-row:1}.pf-b{font-size:16px}}
.ex{align-items:center}.ex .lc-im{border-radius:var(--r)}.ex-t{font-size:clamp(40px,5.6vw,72px);margin-bottom:20px}.ex .lead{margin:0 0 32px}
.rms{display:grid;gap:24px}.rms.cols2{grid-template-columns:repeat(2,minmax(0,1fr))}.rms.cols3{grid-template-columns:repeat(3,minmax(0,1fr))}
.rm .im{border-radius:var(--r);margin-bottom:20px}.rm-n{margin:0 0 6px}.rm-d{margin:0;font-size:14px}.rm-f{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}.rm-p{font-size:15px}
.stp{display:grid;gap:24px;list-style:none;padding:0;margin:0}.stp.cols3{grid-template-columns:repeat(3,minmax(0,1fr))}.stp.cols4{grid-template-columns:repeat(4,minmax(0,1fr))}
.stp li{border-top:1px solid var(--fg);padding-top:18px}.stn{display:block;color:var(--acc);font-size:14px;font-weight:600;margin-bottom:14px}.stp .h3{margin:0 0 10px}.stp .mu{font-size:14px;margin:0}
.ba{display:grid;grid-template-columns:1fr 1fr;gap:24px}.ba .im{border-radius:var(--r)}.ba-l{display:inline-flex;align-items:center;height:34px;padding:0 16px;border-radius:999px;border:1px solid var(--ln);background:var(--pg,var(--bg));font-size:13px;font-weight:600;margin-bottom:12px}.ba-a{border-color:var(--acc)}.ba-c{margin:24px 0 0;font-size:14px}
.tt-h{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;max-width:none}.tt-h .h2{margin:0}.tt-d{display:flex;gap:10px}.tt-p{display:inline-flex;align-items:center;height:40px;padding:0 18px;border-radius:999px;border:1px solid var(--ln);font-size:14px;font-weight:600}.tt-p.on{background:var(--fg);color:var(--bg);border-color:var(--fg)}
.tt{list-style:none;padding:0;margin:0;border-top:1px solid var(--ln)}.tt li{display:grid;grid-template-columns:96px 1fr auto;gap:24px;align-items:center;padding:20px 0;border-bottom:1px solid var(--ln)}.tt li strong{display:block;font-size:16px}.tt li .mu{font-size:14px}.tt-t{font-size:15px}
.tt-pl{display:inline-flex;align-items:center;height:32px;padding:0 14px;border-radius:999px;border:1px solid var(--ln);font-size:13px;font-weight:600}
.inv{display:flex;flex-direction:column;align-items:center;text-align:center;max-width:720px}.inv-im{width:min(100%,320px);border-radius:999px 999px var(--r) var(--r);margin-bottom:36px}.inv-e{font-size:13px;letter-spacing:.08em;margin:0 0 14px}
.inv-t{margin:0 0 20px}.inv-d{margin:0 0 6px;font-size:17px;font-weight:500}.inv-p{margin:0 0 28px;font-size:15px}.inv-x{margin:0 0 36px;max-width:520px}.inv .bts{justify-content:center}
.swt{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}.sw{display:flex;flex-direction:column;gap:6px}.sw-c{display:block;aspect-ratio:4/3;border-radius:var(--r);border:1px solid var(--ln);margin-bottom:8px}.sw strong{font-size:14px}.sw-h{font-size:13px}
.g2.spt{gap:64px;align-items:start;grid-template-columns:minmax(0,.7fr) minmax(0,1.5fr)}.spt-a{font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);font-size:clamp(64px,9vw,112px);line-height:1;margin:0 0 24px}.spt-n{margin:0 0 4px;font-size:14px}
.spt-l{display:flex;flex-direction:column}.spt-r{display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid var(--ln)}.spt-r:first-child{padding-top:0}.spt-m{font-size:13px}.spt-s{white-space:nowrap;font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);line-height:1.2;overflow-wrap:anywhere}
.lgu{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.lgu-c{display:flex;align-items:center;justify-content:center;gap:10px;aspect-ratio:9/5;border-radius:var(--r);font-size:17px}.lgu-c b{font-weight:700}
.lgu-m{width:26px;height:26px;border-radius:8px;background:currentColor;position:relative}.lgu-m::after{content:"";position:absolute;inset:8px;border-radius:50%;background:var(--lgb)}
.lgu-light{--lgb:#fff;background:var(--alt);color:var(--fg)}.lgu-dark{--lgb:#000;background:var(--dark);color:var(--darkfg)}.lgu-accent{--lgb:var(--acc);background:var(--acc);color:var(--fg)}
.lgu-n{display:flex;gap:8px;align-items:flex-start;margin:14px 0 0;font-size:13px}.lgu-n .ic{width:16px;height:16px;flex:none;margin-top:1px}.lgu-ok{color:var(--fg)}.lgu-no{color:var(--acc)}
.cu{gap:80px;align-items:start}.cu-h .h2{margin-bottom:16px}.cu-h .lead{margin:0 0 28px}.cu-l{border-top:1px solid var(--ln)}.cu-i{border-bottom:1px solid var(--ln)}
.cu-i summary{list-style:none;display:grid;grid-template-columns:auto 1fr auto auto;gap:16px;align-items:center;padding:22px 0;cursor:pointer}.cu-i summary::-webkit-details-marker{display:none}
.cu-n{color:var(--acc);font-size:14px;font-weight:600}.cu-t{font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);font-size:22px}.cu-m{font-size:13px}
.cu-x{width:12px;height:12px;position:relative}.cu-x::before,.cu-x::after{content:"";position:absolute;background:currentColor;left:0;right:0;top:50%;height:1.5px;margin-top:-.75px}.cu-x::after{transform:rotate(90deg);transition:transform .15s}.cu-i[open] .cu-x::after{transform:none}
.cu-ls{list-style:none;margin:0;padding:0 0 22px 36px;display:grid;gap:12px;font-size:15px}.cu-ls li::before{content:"▸";color:var(--mu);margin-right:10px;font-size:11px}
@media(max-width:960px){.rms.cols3{grid-template-columns:repeat(2,minmax(0,1fr))}.stp.cols4{grid-template-columns:repeat(2,minmax(0,1fr))}.swt{grid-template-columns:repeat(3,minmax(0,1fr))}.lgu{grid-template-columns:1fr}.cu,.spt{gap:36px}}
@media(max-width:640px){.rms.cols2,.rms.cols3,.stp.cols3,.stp.cols4,.ba{grid-template-columns:1fr}.swt{grid-template-columns:repeat(2,minmax(0,1fr))}.tt-h{flex-direction:column;align-items:flex-start}.tt li{grid-template-columns:64px 1fr;gap:6px 16px}.tt-pl{grid-column:2;justify-self:start}.spt-r{grid-template-columns:1fr;gap:4px}.spt-s{white-space:normal}.g2.spt{grid-template-columns:1fr}.cu-i summary{grid-template-columns:auto 1fr auto}.cu-m{display:none}.inv-im{width:min(100%,260px)}}

.nav-centered{display:grid;grid-template-columns:1fr auto 1fr;gap:24px}.nav-centered .logo{grid-column:2;grid-row:1;justify-self:center}.nav-centered .nl{grid-column:1;grid-row:1;margin:0;justify-self:start}.nav-centered .nr{grid-column:3;grid-row:1;justify-self:end}.nr-l{font-size:14px;color:var(--mu);text-decoration:none;margin-right:8px}
.nav-minimal .nl{margin-left:auto}
.stbs{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px}.stb{display:flex;flex-direction:column;gap:2px;padding:10px 20px;border-radius:12px;background:var(--fg);color:var(--bg);text-decoration:none}.stb small{font-size:11px;opacity:.75}.stb strong{font-size:16px}
.hed{display:flex;flex-direction:column;gap:0}.hed-e{font-size:13px;margin:0 0 24px}.hed-t{font-size:clamp(44px,7vw,96px);line-height:1.04;margin:0 0 56px;max-width:none}
.hed-r{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:48px}.hed-s{margin:0;font-size:15px;line-height:1.7}.hed-g{display:grid;grid-template-columns:2fr 1fr;gap:20px}.hed-g .im{border-radius:var(--r);height:100%;aspect-ratio:auto!important;min-height:360px}
.hex{display:flex;flex-direction:column;gap:48px}.hex-th{display:flex;align-items:flex-end;gap:.08em;font-size:clamp(64px,13vw,168px)}.hex-st{width:.62em;height:.62em;flex:none;margin-bottom:.08em;color:var(--fg)}.hex-t{font-family:var(--fh);font-weight:var(--hw);letter-spacing:-.05em;font-size:1em;line-height:1;margin:0;max-width:none}
.hex-b{display:grid;grid-template-columns:1fr auto auto;gap:80px;align-items:end;font-size:14px}.hex-s{margin:0;font-size:15px;line-height:1.7;max-width:360px}
.bn{display:grid;grid-template-columns:1.4fr 1fr;grid-auto-rows:auto;gap:16px}.bn-c{background:var(--alt);border-radius:var(--r);padding:32px 36px}.sc-alt .bn-c{background:var(--pg,var(--bg))}
.bn-big{grid-row:span 3}.bn-c .h3{margin:0 0 10px}.bn-c .mu{margin:0;font-size:14px}.bn-big .bn-im{margin-top:28px;border-radius:calc(var(--r) * .7)}.bn-n{display:block;font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);font-size:44px;line-height:1.1;margin-bottom:8px}
.bn-dk{background:var(--dark);color:var(--darkfg);--mu:color-mix(in srgb,var(--darkfg) 70%,var(--dark))}
.tq{text-align:center;max-width:960px}.tq-q{margin:0 0 36px;font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);font-size:clamp(28px,4.2vw,48px);line-height:1.3}.tq-a{display:inline-flex;align-items:center;gap:14px;text-align:left}.tq-a strong{display:block}.tq-a .mu{font-size:14px}
.ins{align-items:center}.ins .lc-im{border-radius:var(--r)}.ins-s{display:flex;gap:44px;margin-top:36px;flex-wrap:wrap}.ins-s strong{display:block;font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);font-size:36px;line-height:1.1}.ins-s .mu{font-size:13px}.ins .lead{margin:0}
.ftc-t{display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:40px;padding-bottom:48px;border-bottom:1px solid var(--ln)}.ftc-g{display:flex;flex-direction:column;gap:10px;font-size:14px}.ftc-g strong{margin-bottom:6px;font-size:14px}.ftc-g a{color:var(--mu);text-decoration:none}.ftc-g a:hover{color:var(--fg)}
.ftc-b{display:flex;justify-content:space-between;gap:20px;padding-top:24px;font-size:14px}.ftc-b .cp,.ft-s .cp{margin:0;padding:0;border:0;grid-column:auto;font-size:14px}.ft-s{display:flex;justify-content:space-between;align-items:center;gap:20px;padding-top:8px;padding-bottom:8px}
@media(max-width:960px){.ftc-t{grid-template-columns:repeat(2,1fr)}.hex-b{grid-template-columns:1fr;gap:16px}.bn{grid-template-columns:1fr}.bn-big{grid-row:auto}}
@media(max-width:640px){.nav-centered{display:flex}.nav-centered .nl{margin-left:auto}.hed-r{flex-direction:column;align-items:flex-start}.hed-g{grid-template-columns:1fr}.ftc-b,.ft-s{flex-direction:column;align-items:flex-start}.ins-s{gap:28px}}

@media(max-width:960px){.prs.cols4,.prs.cols3{grid-template-columns:repeat(2,minmax(0,1fr))}.lc{gap:36px}.wl-cd{grid-template-columns:1fr;gap:32px}}
@media(max-width:640px){.pr-h{flex-direction:column;align-items:flex-start}.prs{gap:16px}.cds{gap:8px}.cd{width:auto;flex:1;padding:18px 0 14px}.cd strong{font-size:34px}.rw{grid-template-columns:64px 1fr}.mq-i{font-size:16px}.lk{height:56px}}
`;
const CSS=`*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--fg);font-family:var(--fb);font-size:17px;line-height:1.7;letter-spacing:-.01em;-webkit-font-smoothing:antialiased;word-break:keep-all;overflow-wrap:break-word}
h1,h2,h3,p,figure,blockquote,dl,dd,ol,ul{margin:0;padding:0}ul,ol{list-style:none}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%}
input,textarea,button{font:inherit;color:inherit}
body,.sec{--mu:color-mix(in srgb,var(--fg) 62%,var(--bg));--ln:color-mix(in srgb,var(--fg) 13%,var(--bg));--cd:color-mix(in srgb,var(--fg) 4.5%,var(--bg))}
.sec{background:var(--bg);color:var(--fg);padding:var(--pad,104px) 0;position:relative}
.sc-alt{--bg:var(--alt)}.sc-acc{--bg:var(--acc);--fg:var(--accfg)}.sc-dark{--bg:var(--dark);--fg:var(--darkfg)}
.sc-acc .btn-p,.sc-acc .pill{background:var(--fg);color:var(--bg)}
.wrap{max-width:var(--mw);margin:0 auto;padding:0 32px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.h1{font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);text-transform:var(--tt);font-size:clamp(40px,6.2vw,var(--h1max,80px));line-height:1.1;white-space:pre-line}
.h2{font-family:var(--fh);font-weight:var(--hw);letter-spacing:var(--ht);text-transform:var(--tt);font-size:clamp(30px,4vw,50px);line-height:1.18}
.h3{font-family:var(--fh);font-weight:calc(var(--hw) - 100);font-size:20px;line-height:1.4;letter-spacing:calc(var(--ht) / 2)}
.lead{font-size:clamp(17px,1.6vw,20px);color:var(--mu);margin-top:20px;max-width:620px}
.mu{color:var(--mu)}
.eb{font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);margin-bottom:16px}
.sc-acc .eb{color:var(--fg);opacity:.75}
.pill{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;background:color-mix(in srgb,var(--acc) 13%,var(--bg));color:var(--acc);font-size:14px;font-weight:600;margin-bottom:24px}
.note{font-size:14px;color:var(--mu);margin-top:16px}
.hd{margin-bottom:56px;max-width:760px}.hd.c{text-align:center;margin-left:auto;margin-right:auto}.hd.c .lead{margin-left:auto;margin-right:auto}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:54px;padding:0 28px;border-radius:var(--rb);font-weight:600;font-size:16px;border:1.5px solid transparent;cursor:pointer;white-space:nowrap;transition:transform .15s,opacity .15s}
.btn:hover{opacity:.88}.btn-p{background:var(--acc);color:var(--accfg)}.btn-s{border-color:var(--ln);background:transparent}
.btn.sm{height:42px;padding:0 18px;font-size:15px}
.bts{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}
.im{position:relative;overflow:hidden;border-radius:var(--r);background:var(--alt)}
.im img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}
.ph{position:absolute;inset:0}
.ph1{background:radial-gradient(circle at 28% 30%,color-mix(in srgb,var(--acc) 55%,#fff) 0,transparent 46%),radial-gradient(circle at 76% 72%,var(--acc) 0,transparent 52%),color-mix(in srgb,var(--acc) 18%,var(--alt))}
.ph2{background:linear-gradient(135deg,var(--acc),color-mix(in srgb,var(--acc) 35%,var(--bg)))}
.ph3{background:repeating-linear-gradient(-45deg,transparent 0 14px,color-mix(in srgb,var(--fg) 6%,transparent) 14px 15px),linear-gradient(180deg,color-mix(in srgb,var(--acc) 22%,var(--alt)),var(--alt))}
.ph4{background:radial-gradient(at 18% 82%,var(--acc) 0,transparent 55%),radial-gradient(at 82% 18%,color-mix(in srgb,var(--acc) 45%,#fff) 0,transparent 55%),radial-gradient(at 70% 75%,color-mix(in srgb,var(--acc) 65%,var(--fg)) 0,transparent 50%),color-mix(in srgb,var(--acc) 30%,var(--alt))}
.ph5{background:radial-gradient(color-mix(in srgb,var(--fg) 16%,transparent) 1.3px,transparent 1.6px) 0 0/18px 18px,color-mix(in srgb,var(--acc) 10%,var(--alt))}
.ph6{background:radial-gradient(circle at 70% 20%,color-mix(in srgb,var(--acc) 70%,transparent),transparent 55%),linear-gradient(160deg,color-mix(in srgb,var(--fg) 88%,var(--acc)),color-mix(in srgb,var(--fg) 70%,var(--acc)))}
.ic{width:24px;height:24px}
/* 메뉴 */
.s-nav{padding:0;position:sticky;top:0;z-index:20;border-bottom:1px solid var(--ln);background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(10px)}
.nav-in{display:flex;align-items:center;gap:32px;height:76px}
.logo{font-family:var(--fh);font-weight:var(--hw);font-size:21px;letter-spacing:var(--ht)}
.nl{display:flex;gap:30px;margin-left:auto;font-size:15.5px;color:var(--mu)}.nl a:hover{color:var(--fg)}
.nr{display:flex;align-items:center;gap:10px}
.nav-tg{display:none;width:42px;height:42px;border:0;background:transparent;flex-direction:column;justify-content:center;align-items:center;gap:6px;cursor:pointer}.nav-tg i{display:block;width:22px;height:2px;background:currentColor;border-radius:2px}
/* 메인 */
.s-hero{--pad:120px}
.hc{text-align:center;display:flex;flex-direction:column;align-items:center}.hc .lead{margin-left:auto;margin-right:auto}.hc .bts{justify-content:center}
.hc-im{width:100%;margin-top:72px;box-shadow:0 30px 80px -30px color-mix(in srgb,var(--fg) 35%,transparent)}
.hs-t .h1{font-size:clamp(38px,5vw,var(--h1max,72px))}.hs-im{width:100%}
.hm .h1{font-size:clamp(44px,8.4vw,var(--h1max,120px));line-height:1.02;max-width:1100px}.hm .lead{margin-top:32px}.hm-im{margin-top:72px}
.s-hero.v-full{padding:0}.hf{position:relative;min-height:720px;display:flex;align-items:flex-end;color:#fff}
.hf-bg{position:absolute;inset:0;border-radius:0}.hf-sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(0,0,0,.55))}
.hf-in{position:relative;width:100%;padding-top:140px;padding-bottom:88px}.hf .lead,.hf .note{color:rgba(255,255,255,.82)}.hf .btn-s{border-color:rgba(255,255,255,.6);color:#fff}.hf .pill{background:rgba(255,255,255,.18);color:#fff}
.phw{display:flex;justify-content:center}.phn{width:300px;padding:12px;border-radius:48px;background:var(--fg);box-shadow:0 40px 80px -30px color-mix(in srgb,var(--fg) 55%,transparent)}.phs{border-radius:38px}
.sub{display:flex;gap:8px;margin-top:32px;max-width:460px;width:100%}.hc .sub{margin-left:auto;margin-right:auto}
.sub input{flex:1;min-width:0;height:54px;padding:0 18px;border-radius:var(--rb);border:1.5px solid var(--ln);background:var(--bg);outline:none}.sub input:focus{border-color:var(--acc)}
/* 로고 */
.s-logos{--pad:56px}.lg-t{text-align:center;color:var(--mu);font-size:14px;margin-bottom:28px}
.lgs{display:flex;flex-wrap:wrap;justify-content:center;gap:18px 56px}.lgo{font-family:var(--fh);font-size:23px;font-weight:700;letter-spacing:-.02em;opacity:.45}
/* 특징 */
.fs{display:grid;gap:24px}.cols2{grid-template-columns:repeat(2,1fr)}.cols3{grid-template-columns:repeat(3,1fr)}.cols4{grid-template-columns:repeat(4,1fr)}
.fs-cards .fi{background:var(--cd);border:1px solid var(--ln);border-radius:var(--r);padding:32px}
.fic{display:inline-flex;width:52px;height:52px;border-radius:calc(var(--r) * .6 + 4px);align-items:center;justify-content:center;background:color-mix(in srgb,var(--acc) 14%,var(--bg));color:var(--acc);margin-bottom:24px}
.sc-acc .fic{background:color-mix(in srgb,var(--fg) 14%,var(--bg));color:var(--fg)}
.fi .mu{margin-top:8px;font-size:16px}
.fs-plain{gap:48px 40px}.fs-numbered{gap:0 40px}
.fs-numbered .fi{border-top:1px solid var(--ln);padding:28px 0 12px}.fn{display:block;font-family:var(--fh);font-size:15px;font-weight:700;color:var(--acc);margin-bottom:28px}
.fs-list{grid-template-columns:1fr!important;gap:0}.fs-list .fi{display:grid;grid-template-columns:1fr;border-top:1px solid var(--ln);padding:28px 0}.fs-list .fi>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:32px}.fs-list .fi .mu{margin:0}
/* 이미지+설명 */
.sp.rev .sp-im{order:-1}.sp-im{width:100%}
.ck{display:grid;gap:12px;margin-top:28px}.ck li{display:flex;gap:12px;align-items:flex-start}.ck .ic{width:20px;height:20px;color:var(--acc);flex:none;margin-top:4px}
.sc-acc .ck .ic{color:var(--fg)}
/* 갤러리 */
.gl{display:grid;gap:20px}.gi figcaption{display:flex;justify-content:space-between;gap:12px;margin-top:14px;font-size:16px}
.gl-masonry{display:block;columns:3;column-gap:20px}.gl-masonry.cols2{columns:2}.gl-masonry.cols4{columns:4}.gl-masonry .gi{break-inside:avoid;margin-bottom:20px}
.gl-wide{grid-template-columns:repeat(2,1fr)}.gl-wide .gi:first-child{grid-column:1/-1}
/* 숫자 */
.st{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:24px;text-align:center}
.stn{display:block;font-family:var(--fh);font-size:clamp(40px,5vw,64px);font-weight:var(--hw);letter-spacing:var(--ht);line-height:1.1;margin-bottom:8px;color:var(--acc)}.sc-acc .stn,.sc-dark .stn{color:inherit}
/* 큰 문장 */
.stm{max-width:1000px}.stt{font-family:var(--fh);font-size:clamp(28px,3.6vw,46px);line-height:1.45;letter-spacing:var(--ht);font-weight:calc(var(--hw) - 100);white-space:pre-line}.stm .mu{margin-top:28px}
/* 요금제 */
.pr{display:grid;gap:20px;grid-template-columns:repeat(3,1fr);align-items:stretch}.pr.n1{grid-template-columns:minmax(0,440px);justify-content:center}.pr.n2{grid-template-columns:repeat(2,minmax(0,400px));justify-content:center}.pr.n4{grid-template-columns:repeat(4,1fr)}
.pc{position:relative;display:flex;flex-direction:column;border:1px solid var(--ln);border-radius:var(--r);padding:36px 32px;background:var(--cd)}
.pc.pft{background:var(--fg);color:var(--bg);border-color:var(--fg);--mu:color-mix(in srgb,var(--bg) 65%,var(--fg));--ln:color-mix(in srgb,var(--bg) 20%,var(--fg))}
.pc.pft .btn-p{background:var(--acc);color:var(--accfg)}.pc.pft .ck .ic{color:var(--acc)}
.pbd{position:absolute;top:20px;right:20px;font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--acc);color:var(--accfg)}
.pp{display:flex;align-items:baseline;gap:4px;margin:20px 0 6px}.pp strong{font-family:var(--fh);font-size:44px;font-weight:var(--hw);letter-spacing:var(--ht)}
.pc .ck{flex:1;margin:24px 0 32px;font-size:15.5px}.pc .btn{width:100%}
/* 후기 */
.ts{display:grid;gap:20px;grid-template-columns:repeat(3,1fr)}.ts.n1{grid-template-columns:minmax(0,720px);justify-content:center}.ts.n2{grid-template-columns:repeat(2,1fr)}
.tc{display:flex;flex-direction:column;gap:20px;padding:32px;border-radius:var(--r);background:var(--cd);border:1px solid var(--ln)}
.stars{display:flex;gap:2px;color:var(--acc)}.sti2{width:17px;height:17px;fill:currentColor}
.tc blockquote{font-size:17.5px;line-height:1.7;flex:1}.tc figcaption{display:flex;align-items:center;gap:12px;font-size:15px}.tc figcaption>span:last-child{display:flex;flex-direction:column;line-height:1.4}
.av{width:42px;height:42px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--acc) 18%,var(--bg));color:var(--acc);font-weight:700}
/* FAQ */
.fq-w{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px;align-items:start}.fq-w .hd{margin:0}
.fqi{border-bottom:1px solid var(--ln);padding:6px 0}.fqi:first-child{border-top:1px solid var(--ln)}
.fqq{display:flex;justify-content:space-between;gap:16px;padding:20px 0;cursor:pointer;font-weight:600;font-size:18px;list-style:none}.fqq::-webkit-details-marker{display:none}
.fqq b{font-weight:400;font-size:24px;line-height:1;transition:transform .2s;color:var(--mu)}details[open] .fqq b,.fqi.open .fqq b{transform:rotate(45deg)}
.fqi p{padding:0 0 22px;max-width:640px}
/* 메뉴판 */
.mn{display:grid;grid-template-columns:repeat(2,1fr);gap:56px 72px}.mgh{font-family:var(--fh);font-size:24px;font-weight:var(--hw);padding-bottom:16px;border-bottom:2px solid var(--fg);margin-bottom:8px}
.mi{padding:16px 0;border-bottom:1px dashed var(--ln)}.mit{display:flex;align-items:baseline;gap:12px;font-size:17.5px}.mit i{flex:1;border-bottom:1px dotted var(--ln);transform:translateY(-4px)}.mpr{font-weight:600;color:var(--acc)}.mi .mu{font-size:15px;margin-top:4px}
/* 일정 */
.tl{display:grid;gap:0}.tl li{display:grid;grid-template-columns:200px 1fr;gap:32px;padding:28px 0;border-top:1px solid var(--ln)}.tl li:last-child{border-bottom:1px solid var(--ln)}
.tlt{font-family:var(--fh);font-weight:700;color:var(--acc);font-size:17px}.tl .mu{margin-top:6px}
/* 사람 */
.tm{display:grid;gap:28px 20px}.tmi .im{margin-bottom:16px}.tmi .mu{font-size:15px}
/* 글 목록 */
.ps{display:grid;gap:36px 24px}.pst .im{margin-bottom:18px}.psm{display:flex;gap:10px;align-items:center;font-size:14px;margin-bottom:8px}
.tag{font-weight:700;color:var(--acc)}.pst .mu{margin-top:8px;font-size:16px}
/* CTA */
.ctab{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:40px;align-items:center;padding:64px;border-radius:calc(var(--r) * 1.4);background:var(--acc);color:var(--accfg);--fg:var(--accfg);--bg:var(--acc);--mu:color-mix(in srgb,var(--accfg) 75%,var(--acc));--ln:color-mix(in srgb,var(--accfg) 30%,var(--acc))}
.ctab .btn-p{background:var(--accfg);color:var(--acc)}.ctab .btn-s{border-color:var(--ln)}.ctab .bts{margin-top:0;justify-content:flex-end}.ctab .sub{margin:0;max-width:none}.ctab .sub input{background:color-mix(in srgb,var(--accfg) 12%,var(--acc));border-color:var(--ln);color:var(--accfg)}.ctab .sub input::placeholder{color:var(--mu)}
.ctab-band{background:transparent;color:inherit;padding:0;--fg:inherit;border-radius:0}.sec .ctab-band{--mu:color-mix(in srgb,currentColor 62%,transparent)}.ctab-band .btn-p{background:var(--acc);color:var(--accfg)}
.sc-acc .ctab-band .btn-p{background:var(--accfg);color:var(--acc)}
.ctab-band .sub input{background:var(--pg,var(--bg));color:var(--fg);border-color:transparent}.sc-acc .ctab-band .sub input{background:color-mix(in srgb,var(--accfg) 12%,var(--acc));color:var(--accfg)}
.ctr .note{margin-top:12px}.ctab-box .ctr,.ctab-subscribe .ctr{text-align:right}.ctab-subscribe .ctr{text-align:left}
/* 연락처 */
.ct{align-items:start}.cti{display:grid;gap:20px;margin-top:40px}.cti div{display:grid;grid-template-columns:110px 1fr;gap:16px;padding-top:20px;border-top:1px solid var(--ln)}.cti dt{color:var(--mu);font-size:15px}.cti dd{white-space:pre-line}
.cf{display:grid;gap:12px;margin-bottom:20px}.cf input,.cf textarea{width:100%;padding:16px 18px;border-radius:calc(var(--r) * .6);border:1.5px solid var(--ln);background:var(--cd);outline:none;resize:vertical}.cf input:focus,.cf textarea:focus{border-color:var(--acc)}.cf .btn{justify-self:start}
/* 프로필 */
.s-bio{--pad:80px}.bio{max-width:520px;margin:0 auto;padding:0 24px;text-align:center;display:flex;flex-direction:column;align-items:center}
.bav{width:112px;border-radius:50%;margin-bottom:22px;box-shadow:0 0 0 6px color-mix(in srgb,var(--acc) 15%,var(--bg))}.bnm{font-family:var(--fh);font-weight:var(--hw);font-size:30px;letter-spacing:var(--ht)}.bio>.mu{margin-top:4px;font-size:15px}
.bbi{margin-top:16px;white-space:pre-line}.bls{display:grid;gap:12px;width:100%;margin-top:36px}.bls .btn{width:100%;height:60px;white-space:normal}
.bso{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 22px;margin-top:32px;font-size:15px;color:var(--mu)}.bso a{text-decoration:underline;text-underline-offset:4px}
/* 푸터 */
.s-footer{--pad:64px;border-top:1px solid var(--ln)}.ft{display:grid;grid-template-columns:1fr auto;gap:28px 40px}.ft-l .mu{margin-top:8px;font-size:15px;max-width:420px}
.ft-n{display:flex;flex-wrap:wrap;gap:12px 28px;font-size:15px;color:var(--mu);align-items:flex-start}.cp{grid-column:1/-1;font-size:13.5px;padding-top:28px;border-top:1px solid var(--ln)}
/* 반응형 */
@media (max-width:960px){
  .g2,.fq-w{grid-template-columns:1fr;gap:48px}.cols4{grid-template-columns:repeat(2,1fr)}.cols3{grid-template-columns:repeat(2,1fr)}
  .pr,.pr.n4{grid-template-columns:1fr 1fr}.ts{grid-template-columns:1fr 1fr}.ctab{grid-template-columns:1fr}.ctab .bts{justify-content:flex-start}.ctab-box .ctr{text-align:left}
  .gl-masonry,.gl-masonry.cols4{columns:2}.tl li{grid-template-columns:140px 1fr}.sp.rev .sp-im{order:0}
}
@media (max-width:640px){
  body{font-size:16px}.sec{--pad:72px}.s-hero{--pad:80px}.wrap{padding:0 20px}
  .nl,.nr .btn{display:none}.nav-tg{display:flex}.nav-in{height:64px}
  .s-nav.open .nl{display:flex;flex-direction:column;position:absolute;left:0;right:0;top:64px;background:var(--bg);padding:12px 20px 20px;gap:4px;border-bottom:1px solid var(--ln);font-size:17px}.s-nav.open .nl a{padding:10px 0}
  .cols2,.cols3,.cols4,.pr,.pr.n2,.pr.n4,.ts,.ts.n2,.mn{grid-template-columns:1fr}.tm.cols3,.tm.cols4,.gl.cols3,.gl.cols4{grid-template-columns:1fr 1fr}
  .fs-list .fi>div{grid-template-columns:1fr;gap:6px}.tl li{grid-template-columns:1fr;gap:8px}
  .ctab{padding:40px 28px}.ft{grid-template-columns:1fr}.hd{margin-bottom:40px}.hf{min-height:600px}.phn{width:250px}
  .sub{flex-direction:column}.sub .btn{width:100%}.bts .btn{flex:1}.hm .h1{font-size:44px}
}`+CSSX;

/* 피그마 'Theme' 변수 모드 3종 (Layered Studio 웹사이트 템플릿 초안과 같은 값)
   bg/fg/acc(accent)/accfg(on-accent)/alt(surface)/dark·darkfg(inverse-bg·fg)/fh·fb(font)/r(radius/card)/rb(radius/button)
   Warm은 피그마에 inverse 값이 없어 fg·bg를 맞바꿔 씀 */
const THEMES={
  mono:{n:'Mono',d:'흰 바탕 · 파랑',t:{bg:'#ffffff',fg:'#0b0b0c',acc:'#2f5bff',accfg:'#ffffff',alt:'#f5f5f3',dark:'#0b0b0c',darkfg:'#ffffff',fh:'pretendard',fb:'pretendard',hw:600,ht:-0.045,r:16,rb:999,pill:true,mw:1120,h1:56}},
  warm:{n:'Warm',d:'크림 · 브라운 · 명조 제목',t:{bg:'#f6f1e9',fg:'#2a211a',acc:'#a4532b',accfg:'#ffffff',alt:'#ede5d8',dark:'#2a211a',darkfg:'#f6f1e9',fh:'serif',fb:'pretendard',hw:600,ht:-0.045,r:4,rb:4,pill:false,mw:1120,h1:56}},
  night:{n:'Night',d:'검정 · 라임',t:{bg:'#0e0e10',fg:'#f4f4f2',acc:'#d7ff5a',accfg:'#0e0e10',alt:'#17171a',dark:'#f4f4f2',darkfg:'#0e0e10',fh:'pretendard',fb:'pretendard',hw:600,ht:-0.045,r:20,rb:12,pill:false,mw:1120,h1:56}}
};
function themeCSS(t){
  return ':root{--pg:'+t.bg+';--bg:'+t.bg+';--fg:'+t.fg+';--acc:'+t.acc+';--accfg:'+t.accfg+';--alt:'+t.alt+';--dark:'+t.dark+';--darkfg:'+(t.darkfg||'#fff')+';--fh:'+fam(t.fh)+';--fb:'+fam(t.fb)+';--hw:'+(t.hw||700)+';--ht:'+(t.ht==null?-0.03:t.ht)+'em;--tt:'+(t.upper?'uppercase':'none')+';--r:'+(t.r==null?16:t.r)+'px;--rb:'+(t.rb!=null?t.rb+'px':t.pill?'999px':Math.min(t.r==null?16:t.r,18)+'px')+';--mw:'+(t.mw||1200)+'px;--h1max:'+(t.h1||80)+'px}';
}
const NAV_JS='<script>document.querySelectorAll(".nav-tg").forEach(function(b){b.addEventListener("click",function(){b.closest(".s-nav").classList.toggle("open")})});document.querySelectorAll(".s-nav .nl a").forEach(function(a){a.addEventListener("click",function(){a.closest(".s-nav").classList.remove("open")})});document.querySelectorAll("form").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault()})})<\/script>';

function renderBody(site,edit){
  ED=!!edit;
  try{
    return site.sections.map((s,i)=>{const d=S[s.type];if(!d)return '';
      return '<section class="sec s-'+s.type+(s.variant?' v-'+s.variant:'')+(s.bg&&s.bg!=='d'?' sc-'+s.bg:'')+'"'+(ED?' data-s="'+i+'"':'')+(s.anchor?' id="'+esc(s.anchor)+'"':'')+'>'+d.r(s)+'</section>'}).join('\n');
  }finally{ED=false}
}
/* 완성된 HTML 한 장 (mode: html | png) */
function buildHTML(site,mode,text){
  const t=site.theme;
  return '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+esc(site.title||site.name||'웹사이트')+'</title>\n'+(site.desc?'<meta name="description" content="'+esc(site.desc)+'">\n':'')+'<meta name="generator" content="Layered Studio">\n'+fontHead(t,mode||'html',text)+'\n<style>\n'+themeCSS(t)+'\n'+CSS+'\n</style>\n</head>\n<body>\n'+renderBody(site,false)+'\n'+(mode==='html'?NAV_JS:'')+'\n</body>\n</html>\n';
}

Object.assign(X,{THEMES,FONTS,fam,fontHead,IC,ICON_KEYS,icon,esc,tx,getP,setP,clone,S,DEF,CSS,themeCSS,renderBody,buildHTML});
})();
