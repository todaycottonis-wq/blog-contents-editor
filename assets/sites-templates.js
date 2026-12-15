/* Layered Studio · 웹사이트 템플릿 19종 (피그마 섹션 라이브러리 기준 · 모두 직접 만든 오리지널 디자인·문구, 브랜드명은 가상) */
(function(){
'use strict';
const X=window.LSX=window.LSX||{};
const L=(label,href)=>({label,href:href||'#'});
const T=[];
const th=k=>JSON.parse(JSON.stringify(X.THEMES[k].t));
const ft=(variant,brand,text,copy,links)=>({type:'footer',variant,brand,text,links:links||(variant==='simple'?[L('Instagram'),L('Email'),L('Behance')]:[L('이용약관'),L('개인정보처리방침')]),copy});
const fcol=(brand,text)=>Object.assign(ft('columns',brand,text,'© 2027 '+brand+'. All rights reserved.'),{groups:JSON.parse(JSON.stringify(X.S.footer.vdef.columns.groups))});
const faq=(items,sub)=>({type:'faq',title:'자주 묻는 질문',sub:sub||'더 궁금한 건 언제든 물어보세요.',items:items.map(a=>({q:a[0],a:a[1]}))});
const nav=(brand,links,cta,variant,link)=>{const n={type:'nav',variant:variant||'default',brand,links:links.map(l=>L(l))};if(cta)n.cta=L(cta);if(link)n.link=L(link);return n};
const logos=t=>({type:'logos',title:t,items:['Northwind','Lumen','Oaktree','Parallel','Kiwi','Halcyon']});
const contact=(title,text,items,button,eyebrow)=>({type:'contact',eyebrow:eyebrow||'문의',title,text,items:items.map(a=>({label:a[0],value:a[1]})),form:true,button:button||'보내기',image:null});
const loc=(title,rows)=>({type:'location',image:'ph5',eyebrow:'오시는 길',title,rows:rows.map(a=>({label:a[0],value:a[1]})),cta1:L('지도 앱으로 보기'),cta2:L('전화 걸기','tel:')});
const rowsStd=addr=>[['주소',addr],['평일','09:00 – 21:00'],['주말','10:00 – 20:00'],['휴무','매주 월요일']];
const gallery=(variant,title,items)=>({type:'gallery',variant,cols:3,title:title||null,eyebrow:title?'작업':null,items:items||[{image:'ph1'},{image:'ph3'},{image:'ph2'},{image:'ph4'}]});
const works=[['오월 베이커리','브랜딩','ph1'],['해안 스테이','웹사이트','ph2'],['리브 매거진','편집','ph3'],['온도 커피','패키지','ph4'],['파도 페스티벌','캠페인','ph5'],['소소 가구','공간','ph6']];
const gridWorks=(title)=>({type:'gallery',variant:'grid',cols:3,eyebrow:'작업',title,items:works.map(w=>({image:w[2],title:w[0],meta:w[1]}))});
const projects=()=>({type:'projects',label:'선택한 작업 (2019 — 2027)',count:'12개',items:[['오월 베이커리','브랜딩 · 패키지','2027'],['해안 스테이','웹사이트','2026'],['리브 매거진','편집 디자인','2025'],['파도 페스티벌','캠페인','2024'],['소소 가구','공간 그래픽','2023']].map(a=>({title:a[0],tag:a[1],year:a[2],href:'#'}))});
const content=(rev,eyebrow,title,text,bullets,image)=>({type:'split',reverse:!!rev,eyebrow,title,text,bullets,image:image||'ph2'});
const subscribe=(title,sub)=>({type:'cta',variant:'band',title,sub,ph:'이메일 주소',cta1:L('구독하기')});
const tcards=[{quote:'주말 하루 만에 매장 홈페이지를 열었어요. 손님들이 예약 링크를 바로 찾아요.',name:'김하린',role:'온도 커피 대표'},{quote:'디자이너 없이도 브랜드 톤이 유지돼서 놀랐어요. 팀 전체가 쓰고 있어요.',name:'박준서',role:'Lumen 마케팅 리드'},{quote:'포트폴리오를 바꾼 뒤 문의가 두 배로 늘었어요. 정리가 다 됐으니까요.',name:'이수아',role:'프리랜서 디자이너'}];
const tquote=(quote,name,role)=>({type:'testimonials',variant:'quote',items:[{quote,name,role}]});
const team4=(eyebrow,title)=>({type:'team',variant:'grid',cols:4,eyebrow,title,items:[['한지우','대표 · 디렉터','ph1'],['오세린','브랜드 디자이너','ph2'],['문태오','웹 디자이너','ph4'],['강유나','프로젝트 매니저','ph3']].map(a=>({name:a[0],role:a[1],image:a[2]}))});
const tiers=(title,sub,plans)=>({type:'pricing',eyebrow:title,title,sub,plans});
const mk=(id,name,cat,desc,site,theme,sections)=>T.push({id,name,cat,desc,site:Object.assign({theme:th(theme),sections},site)});

/* 1. 제품 출시·사전 신청 */
mk('launch','제품 출시·사전 신청','biz','신제품 사전 신청과 출시 카운트다운에 맞는 어두운 랜딩',
 {name:'Halo',title:'Halo — 조용한 집을 위한 공기청정기',desc:'출시 예정 신제품 사전 신청 페이지'},'night',[
 nav('Halo',['제품','기능','스펙','FAQ','회사'],'사전 신청'),
 {type:'waitlist',variant:'email',eyebrow:'출시 예정 · 2027년 3월',title:'조용한 집을 위한\n첫 번째 공기청정기',sub:'책 한 권 크기, 도서관보다 조용한 소음. 사전 신청하면 출시가에서 30% 할인해 드려요.',form:{ph:'이메일 주소를 입력하세요',button:'사전 신청'},proof:'이미 1,240명이 신청했어요',items:[]},
 {type:'features',variant:'bento',eyebrow:'스펙',title:'작지만 거실 하나는\n충분히 맡아요',image:'ph1',items:[{title:'앱으로 공기 상태 확인',text:'미세먼지와 습도를 실시간으로 보여주고, 필터 교체 시기를 알려줘요.'},{num:'18dB',title:'잠잘 때 모드 소음',text:'잠잘 때 모드 소음'},{num:'33㎡',title:'한 대로 커버하는 면적',text:'한 대로 커버하는 면적'},{title:'필터 정기배송',text:'6개월마다 새 필터를 문 앞으로 보내드려요.'}]},
 {type:'waitlist',variant:'countdown',eyebrow:'오픈까지',title:'3월 2일 오전 10시,\n첫 판매를 시작해요',sub:'',form:{ph:'이메일 주소를 입력하세요',button:'알림 받기'},proof:'',items:[{num:'42',label:'일'},{num:'08',label:'시간'},{num:'31',label:'분'},{num:'17',label:'초'}]},
 faq([['사전 신청하면 바로 결제되나요?','아니요. 출시일에 할인 링크를 메일로 보내드리고, 그때 결제하시면 돼요.'],['배송은 언제 시작하나요?','3월 말부터 순차적으로 보내드려요. 사전 신청하신 분이 먼저 받아요.'],['필터는 얼마나 자주 바꾸나요?','평균 6개월에 한 번이에요. 교체 시기가 되면 앱이 알려드려요.'],['A/S 기간은 얼마인가요?','구매일로부터 2년 동안 무상 A/S를 제공해요.'],['환불 규정이 어떻게 되나요?','수령 후 14일 안에는 사유 없이 환불할 수 있어요.']]),
 ft('simple','','','© 2027 Halo')]);

/* 2. 앱 다운로드 */
mk('app','앱 다운로드','biz','모바일 앱 소개와 스토어 다운로드를 위한 랜딩',
 {name:'Daily10',title:'Daily10 — 하루 10분, 습관이 되는 영어',desc:'짧은 영어 회화 레슨 앱'},'mono',[
 nav('Daily10',['소개','기능','레슨','후기','문의'],'앱 받기'),
 {type:'hero',variant:'app',eyebrow:'iOS · Android',title:'하루 10분,\n습관이 되는 영어',sub:'출퇴근길에 듣고 말하는 짧은 레슨. 매일 알림으로 잊지 않게 챙겨드려요.',badges:[{small:'Download on the',label:'App Store',href:'#'},{small:'GET IT ON',label:'Google Play',href:'#'}],note:'★ 4.8 · 앱스토어 교육 1위',image:'ph4'},
 logos('이런 곳에 소개됐어요'),
 {type:'features',variant:'cards',cols:3,eyebrow:'기능',title:'10분이면 충분한 이유',sub:'짧게, 매일, 소리 내어. 이 세 가지만 지키면 돼요.',items:[{icon:'mic',title:'듣고 따라 말하기',text:'원어민 발음을 듣고 바로 녹음해 비교해요.'},{icon:'bell',title:'매일 알림',text:'정해둔 시간에 오늘의 레슨을 알려줘요.'},{icon:'chart',title:'기록 쌓기',text:'연속 학습일과 말한 문장 수가 쌓여요.'}]},
 {type:'stats',title:'숫자로 보는 Daily10',items:[{num:'12,000+',label:'누적 다운로드'},{num:'4.9',label:'평균 만족도'},{num:'1,200만',label:'말한 문장 수'},{num:'10분',label:'하루 레슨 시간'}]},
 {type:'testimonials',variant:'cards',eyebrow:'후기',title:'먼저 써본 사람들의 이야기',items:[{quote:'출근길 10분이 어느새 습관이 됐어요. 석 달째 하루도 안 빠졌어요.',name:'김하린',role:'직장인'},{quote:'소리 내어 말하게 해서 좋아요. 앱을 닫아도 입에 남아요.',name:'박준서',role:'대학생'},{quote:'알림이 부담스럽지 않게 와서 오래 쓰게 돼요.',name:'이수아',role:'프리랜서'}]},
 faq([['무료로 쓸 수 있나요?','네. 하루 1개 레슨은 무료예요. 모든 레슨은 월 9,900원 구독으로 열려요.'],['어떤 수준부터 시작하나요?','처음 시작할 때 간단한 테스트로 수준을 맞춰드려요.'],['오프라인에서도 되나요?','레슨을 미리 내려받으면 인터넷 없이도 들을 수 있어요.'],['가족과 같이 쓸 수 있나요?','가족 요금제로 최대 4명까지 함께 쓸 수 있어요.'],['환불 규정이 어떻게 되나요?','구독 후 7일 안에는 스토어를 통해 환불을 요청할 수 있어요.']]),
 {type:'cta',variant:'box',title:'오늘부터 10분,\n영어로 말해 보세요',sub:'첫 7일은 모든 레슨이 무료예요.',cta1:L('앱 받기')},
 fcol('Daily10','하루 10분, 말하는 영어.')]);

/* 3. SaaS */
mk('saas','SaaS 서비스 랜딩','biz','협업 툴·B2B 서비스 소개에 맞는 깔끔한 랜딩 페이지',
 {name:'Planit',title:'Planit — 팀의 일정을 한 화면에',desc:'AI 일정 정리 서비스'},'mono',[
 nav('Planit',['소개','기능','요금제','후기','문의'],'무료로 시작'),
 {type:'hero',variant:'center',eyebrow:'새 기능 · AI 일정 정리',title:'흩어진 팀 일정을\n한 화면에서 정리하세요',sub:'캘린더, 할 일, 회의록을 한곳에 모으고 반복되는 일정 조율은 Planit이 대신해요.',cta1:L('무료로 시작하기'),cta2:L('2분 데모 보기'),image:'ph1'},
 logos('이미 300개 이상의 팀이 함께하고 있어요'),
 {type:'features',variant:'cards',cols:3,eyebrow:'기능',title:'팀이 덜 바빠지는 세 가지 방법',sub:'일정 잡기에 쓰던 시간을 실제 일에 쓰세요.',items:[{icon:'clock',title:'자동 일정 조율',text:'모두가 비는 시간을 찾아 회의를 바로 잡아요.'},{icon:'doc',title:'회의록 요약',text:'회의가 끝나면 결정 사항과 할 일이 정리돼요.'},{icon:'link',title:'도구 연결',text:'슬랙, 노션, 구글 캘린더와 바로 이어져요.'}]},
 content(0,'작동 방식','연결 한 번이면\n나머지는 알아서','쓰던 캘린더를 연결하면 팀의 일정 패턴을 읽고, 집중 시간과 회의 시간을 나눠 제안해요.',['5분이면 끝나는 첫 설정','팀원별 집중 시간 보호','14일 무료 체험'],'ph2'),
 {type:'stats',title:'숫자로 보는 지난 1년',items:[{num:'12,000+',label:'만들어진 일정'},{num:'4.9',label:'평균 만족도'},{num:'38개국',label:'사용 중인 나라'},{num:'3분',label:'평균 설정 시간'}]},
 {type:'testimonials',variant:'cards',eyebrow:'후기',title:'먼저 써본 사람들의 이야기',items:tcards},
 tiers('요금제','언제든 바꾸거나 해지할 수 있어요.',[{name:'Free',price:'0원',period:'/ 월',desc:'개인·소규모 팀',features:['캘린더 3개 연결','기본 자동 조율','회의록 월 5회'],cta:L('선택하기')},{name:'Pro',price:'9,900원',period:'/ 월',desc:'일정이 많은 팀',features:['캘린더 무제한','AI 일정 정리','회의록 무제한','방문 통계'],cta:L('Pro 시작하기'),featured:true},{name:'Team',price:'29,000원',period:'/ 월',desc:'팀·에이전시',features:['Pro의 모든 기능','팀원 5명','고객용 공유 링크','우선 지원'],cta:L('선택하기')}]),
 faq([['무료로 계속 쓸 수 있나요?','네. Free 요금제는 기간 제한 없이 쓸 수 있고, 필요할 때 업그레이드하면 돼요.'],['내 도메인을 연결할 수 있나요?','Pro 요금제부터 내 도메인을 연결할 수 있어요.'],['데이터를 내려받을 수 있나요?','언제든 일정과 회의록을 파일로 내려받을 수 있어요.'],['팀원과 같이 편집할 수 있나요?','Team 요금제에서 팀원 5명까지 함께 편집해요.'],['환불 규정이 어떻게 되나요?','결제 후 7일 안에는 전액 환불해 드려요.']]),
 {type:'cta',variant:'box',title:'지금 바로 첫 일정을\n정리해 보세요',sub:'카드 등록 없이 무료로 시작할 수 있어요.',cta1:L('무료로 시작하기')},
 fcol('Planit','일정 조율은 Planit에게.')]);

/* 4. 음료·식품 */
mk('drink','음료·식품 브랜드','biz','음료, 식품, 디저트 브랜드의 제품 소개와 입점 안내',
 {name:'써니소다',title:'써니소다 — 할머니 가게의 맛, 그대로',desc:'옛날 동네 슈퍼의 맛을 담은 과일 소다'},'warm',[
 nav('써니소다',['제품','이야기','매장'],'구매하기','centered','@sunny.soda'),
 {type:'hero',variant:'split',eyebrow:'Since 1987',title:'할머니 가게의 맛,\n그대로 다시 병에 담았어요',sub:'설탕은 반으로 줄이고, 제철 과일은 두 배로. 옛날 동네 슈퍼에서 마시던 그 소다예요.',cta1:L('제품 보기'),cta2:L('파는 곳 찾기'),note:'★ 4.9 · 단골 2,400명',image:'ph1'},
 {type:'marquee',items:['제철 과일 100%','설탕 50% 줄임','유리병 회수 캠페인','전국 편의점 입점']},
 {type:'products',cols:4,eyebrow:'제품',title:'이번 시즌 라인업',cta1:L('전체 보기'),items:[['오렌지 스파클링','상큼한 탄산 · 330ml','3,500원','ph1'],['보리 라떼','고소한 곡물 · 250ml','4,200원','ph2'],['유자 에이드','제주 유자 · 330ml','3,800원','ph3'],['콜드브루 원액','6잔 분량 · 500ml','12,000원','ph4']].map(a=>({name:a[0],desc:a[1],price:a[2],image:a[3]}))},
 content(1,'우리의 방식','1987년 동네 슈퍼에서\n시작된 이야기','산지에서 제철 과일을 직접 받아 그날 바로 담가요. 달콤함은 과일에서만 얻고, 색과 향은 따로 넣지 않아요.',['합성 착색료 없음','국내산 과일만 사용','재활용 유리병'],'ph2'),
 gallery('wide',null),
 {type:'cta',variant:'band',title:'새 맛이 나오면 알려드릴게요',sub:'한 달에 한 번, 새 소식과 할인만 보내드려요.',ph:'이메일 주소',cta1:L('구독하기')},
 fcol('써니소다','할머니 가게의 맛 그대로.')]);

/* 5. 전문 서비스 */
mk('pro','전문 서비스','biz','법률·세무·의료 등 신뢰가 중요한 전문 서비스 소개',
 {name:'한결 법률사무소',title:'한결 법률사무소 — 첫 상담이 중요해요',desc:'가사·부동산·기업 법무 전문 법률사무소'},'mono',[
 nav('한결 법률사무소',['사무소 소개','업무 분야','변호사','상담 후기','오시는 길'],'상담 예약'),
 {type:'hero',variant:'split',eyebrow:'가사 · 부동산 · 기업 법무',title:'복잡한 문제일수록\n처음 상담이 중요해요',sub:'15년 경력 변호사가 첫 상담부터 끝까지 직접 맡아요. 첫 30분 상담은 무료예요.',cta1:L('상담 예약하기'),cta2:L('전화 상담'),note:'★ 4.9 · 상담 후기 380건',image:'ph1'},
 {type:'features',variant:'list',eyebrow:'업무 분야',title:'이런 일을 도와드려요',sub:'사건의 성격에 맞춰 필요한 단계만 정리해 드려요.',items:[{title:'이혼·상속',text:'재산 분할과 양육, 상속 분쟁까지 가족 사이의 문제를 차분히 풀어요.'},{title:'부동산 분쟁',text:'매매·임대차 계약부터 명도·보증금 반환 소송까지 맡아요.'},{title:'기업 자문',text:'계약서 검토, 노무, 투자 계약 등 사업에 필요한 법률 자문을 드려요.'},{title:'형사 사건',text:'초기 대응부터 재판까지 조력해요.'}]},
 {type:'stats',title:'숫자로 보는 한결',items:[{num:'15년',label:'대표 변호사 경력'},{num:'1,800건',label:'누적 사건'},{num:'92%',label:'조정·승소율'},{num:'24시간',label:'상담 답변 시간'}]},
 team4('변호사','함께하는 변호사'),
 tquote('처음 상담에서 방향을 정확히\n잡아주셔서 마음이 놓였어요.','의뢰인 박○○','상속 분쟁 사건'),
 faq([['첫 상담은 정말 무료인가요?','네. 첫 30분 상담은 무료이고, 사건을 맡기실 때만 비용이 생겨요.'],['방문하지 않고 상담할 수 있나요?','전화와 화상 상담도 가능해요.'],['수임료는 어떻게 정해지나요?','사건의 난이도와 기간을 보고 상담 때 투명하게 안내해 드려요.'],['주말에도 상담하나요?','토요일 10시부터 20시까지 상담해요.'],['상담 내용은 비밀이 보장되나요?','변호사 비밀유지 의무에 따라 철저히 보호돼요.']]),
 loc('서초역 7번 출구에서\n걸어서 2분',[['주소','서울 서초구 서초대로 000, 8층'],['평일','09:00 – 21:00'],['주말','10:00 – 20:00'],['휴무','매주 월요일']]),
 contact('상담 내용을 남겨주세요','보통 하루 안에 답장 드려요.',[['이메일','contact@hangyeol.law'],['전화','02-000-0000'],['주소','서울 서초구 서초대로 000, 8층']]),
 fcol('한결 법률사무소','처음부터 끝까지 직접 맡습니다.')]);

/* 6. 에이전시 */
mk('agency','에이전시·스튜디오','biz','브랜딩·디자인 스튜디오의 작업과 서비스 소개',
 {name:'Studio Oweol',title:'Studio Oweol — 브랜드와 공간을 설계하는 디자인 스튜디오',desc:'서울 성수동 기반 디자인 스튜디오'},'night',[
 nav('Studio Oweol',['Work','Studio','Contact'],null,'minimal'),
 {type:'hero',variant:'editorial',eyebrow:'01—',title:'브랜드와 공간을 설계하는\n작은 디자인 스튜디오',sub:'서울 성수동 기반 · 2016년부터\n브랜딩, 웹, 공간 그래픽',cta1:L('프로젝트 보기'),image:'ph1',image2:'ph2'},
 logos('함께 일한 브랜드'),
 gridWorks('선택한 프로젝트'),
 {type:'features',variant:'list',eyebrow:'서비스',title:'우리가 하는 일',sub:'브랜드의 시작부터 운영까지, 필요한 단계만 골라 맡기세요.',items:[{title:'브랜드 전략',text:'이름, 메시지, 톤을 정리해 흔들리지 않는 기준을 만들어요.'},{title:'아이덴티티 디자인',text:'로고, 색, 서체 시스템을 설계해요.'},{title:'웹사이트',text:'브랜드를 가장 잘 보여주는 사이트를 기획하고 만들어요.'},{title:'운영 지원',text:'시즌 캠페인과 콘텐츠를 함께 운영해요.'}]},
 tquote('좋은 도구는 일을 줄여주는 게 아니라,\n더 중요한 일에 집중하게 해줘요.','정다온','Parallel 공동창업자'),
 {type:'cta',variant:'box',title:'다음 프로젝트를\n이야기해 볼까요',sub:'보통 이틀 안에 답장 드려요.',cta1:L('프로젝트 문의')},
 fcol('Studio Oweol','브랜드와 공간을 설계하는 스튜디오.')]);

/* 7. 미니멀 이력서 */
mk('resume','미니멀 이력서형','personal','경력과 프로젝트를 담백하게 정리한 한 페이지 이력서',
 {name:'김서윤',title:'김서윤 — 프로덕트 디자이너',desc:'8년 차 프로덕트 디자이너의 경력과 프로젝트'},'mono',[
 {type:'profile',variant:'left',avatar:'ph1',name:'김서윤',role:'프로덕트 디자이너 · 현재 페이로 재직 중',bio:'사람들이 덜 헤매는 화면을 만들어요. 8년 동안 금융·커머스 제품을 디자인했고, 지금은 결제 경험을 설계하고 있어요.',socials:[]},
 {type:'resume',groups:[{name:'경력',items:[{period:'2022 — 지금',title:'프로덕트 디자이너',text:'페이 · 결제 경험 리드'},{period:'2019 — 2022',title:'UX 디자이너',text:'커머스랩 · 장바구니·주문 개편'},{period:'2017 — 2019',title:'디자이너',text:'스튜디오 오월'}]},{name:'학력',items:[{period:'2013 — 2017',title:'시각디자인 학사',text:'한국대학교'}]},{name:'수상',items:[{period:'2023',title:'레드닷 디자인 어워드',text:'결제 앱 리디자인'}]}]},
 Object.assign(projects(),{label:'사이드 프로젝트'}),
 ft('simple','','','© 2027 김서윤')]);

/* 8. 심플 포트폴리오 */
mk('portfolio','심플 포트폴리오','personal','사진가·디자이너를 위한 작업 중심 포트폴리오',
 {name:'이도현',title:'이도현 — 사진가',desc:'인물, 공간, 브랜드 촬영'},'mono',[
 nav('이도현',['Work','About','Contact'],null,'minimal'),
 {type:'hero',variant:'editorial',eyebrow:'01—',title:'사진으로 사람과 공간의\n온도를 기록해요',sub:'사진가 · 서울\n인물, 공간, 브랜드 촬영',cta1:L('프로젝트 보기'),image:'ph1',image2:'ph2'},
 gridWorks('선택한 프로젝트'),
 content(0,'소개','자연광을 가장\n좋아해요','인공 조명보다 창으로 들어오는 빛을 믿어요. 사람과 공간이 가장 편안해 보이는 시간대를 함께 찾아 촬영해요.',['매거진·브랜드 화보','건축·인테리어','프로필 촬영'],'ph4'),
 contact('촬영 문의','보통 하루 안에 답장 드려요.',[['이메일','hello@brand.kr'],['전화','02-000-0000'],['주소','서울시 성동구 성수이로 00, 2층']]),
 ft('simple','','','© 2027 이도현')]);

/* 9. 개성 디자이너 */
mk('creative','개성 디자이너 포트폴리오','personal','큰 글씨와 흐르는 띠로 개성을 드러내는 포트폴리오',
 {name:'김서윤',title:'김서윤 — 브랜드·타이포그래피 디자이너',desc:'프리랜서 디자이너 포트폴리오'},'night',[
 nav('SY',['Work','About','Contact'],null,'minimal'),
 {type:'hero',variant:'expressive',title:'디자이너\n김서윤',sub:'브랜드와 타이포그래피를 좋아해요.\n지금은 프리랜서로 일하고 있어요.',aside:'(2019 — 2027)',scroll:'스크롤 ↓',star:true},
 {type:'marquee',items:['Branding','Typography','Editorial','Motion']},
 Object.assign(projects(),{label:'선택한 작업 (2019 — 2027)'}),
 gallery('wide',null),
 contact('같이 재밌는 걸 만들어요','보통 하루 안에 답장 드려요.',[['이메일','hello@brand.kr'],['전화','02-000-0000'],['주소','서울시 성동구 성수이로 00, 2층']]),
 ft('simple','','','© 2027 김서윤')]);

/* 10. 링크 모음 */
mk('links','링크 모음·프로필','personal','인스타그램 프로필에 걸어두는 한 장짜리 링크 페이지',
 {name:'하린',title:'하린 — 일러스트레이터',desc:'작고 귀여운 것들을 그려요'},'warm',[
 {type:'profile',variant:'compact',avatar:'ph1',name:'하린',role:'일러스트레이터 · 굿즈 숍 운영',bio:'작고 귀여운 것들을 그려요. 새 엽서 세트가 나왔어요!',socials:[L('Instagram'),L('LinkedIn'),L('Email','mailto:')]},
 {type:'links',items:[L('새 컬렉션 보러 가기'),L('네이버 스마트스토어'),L('인스타그램'),L('유튜브 — 작업 브이로그'),L('협업 문의 메일','mailto:')]},
 ft('simple','','','© 2027 하린')]);

/* 11. 블로그·뉴스레터 */
mk('blog','블로그·뉴스레터','personal','구독자를 모으는 뉴스레터와 글 목록·본문 페이지',
 {name:'슬로우 레터',title:'슬로우 레터 — 매주 금요일, 느린 편지 한 통',desc:'작은 가게와 동네 이야기를 전하는 뉴스레터'},'warm',[
 nav('슬로우 레터',['최근 글','주제','아카이브','소개','문의'],'구독하기'),
 {type:'cta',variant:'band',title:'매주 금요일, 느린 편지 한 통',sub:'작은 가게와 동네 이야기를 보내드려요. 구독자 8,400명.',ph:'이메일 주소',cta1:L('구독하기')},
 {type:'posts',cols:3,eyebrow:'저널',title:'최근 글',items:[['가이드','5분','작은 가게가 웹사이트를 가져야 하는 이유','ph1'],['디자인','7분','좋은 첫 화면의 세 가지 조건','ph2'],['사례','4분','예약 전환을 두 배로 올린 문장','ph4']].map(a=>({tag:a[0],date:a[1],title:a[2],text:'',image:a[3]}))},
 {type:'article',meta:'가이드 · 5분 읽기 · 2027년 3월 2일',title:'작은 가게가 웹사이트를\n가져야 하는 세 가지 이유',author:'한지우 · 에디터',avatar:'ph1',image:'ph2',body:[{t:'p',text:'인스타그램만으로 충분하다고 생각하기 쉬워요. 하지만 손님이 가게 이름을 검색했을 때 가장 먼저 보이는 건 지도와 웹사이트예요.'},{t:'h',text:'1. 검색에서 먼저 보여요'},{t:'p',text:'영업시간, 위치, 메뉴처럼 손님이 꼭 확인하는 정보를 한 페이지에 정리해 두면 문의 전화가 줄어요.'},{t:'q',text:'“웹사이트를 열고 나서 예약 문의가 DM에서 폼으로 옮겨왔어요.”'}]},
 fcol('슬로우 레터','매주 금요일에 도착하는 느린 편지.')]);

/* 12. 레스토랑·카페 */
mk('cafe','레스토랑·카페','place','메뉴와 오시는 길 중심의 카페·식당 페이지',
 {name:'온도 커피',title:'온도 커피 — 성수동 로스터리 카페',desc:'산지에서 직접 고른 원두를 볶는 로스터리 카페'},'warm',[
 nav('온도 커피',['메뉴','이야기','원두'],'오시는 길','centered','@ondo.coffee'),
 {type:'hero',variant:'split',eyebrow:'성수동 로스터리 카페',title:'매일 마시는 커피를\n조금 더 천천히',sub:'산지에서 직접 고른 원두를 작은 단위로 볶아 일주일 안에 보내드려요. 한 잔에 담긴 계절을 느껴보세요.',cta1:L('원두 둘러보기'),cta2:L('매장 위치'),note:'★ 4.9 · 단골 2,400명',image:'ph1'},
 content(1,'우리의 방식','좋은 재료는\n설명이 길지 않아요','산지와 직접 거래하고, 로스팅 날짜를 모든 봉투에 적어요. 숫자로 확인할 수 있는 신선함이 우리의 기준이에요.',['로스팅 후 72시간 안에 발송','산지·가공 방식 모두 공개','마음에 안 들면 100% 환불'],'ph2'),
 gallery('wide',null),
 {type:'menu',eyebrow:'메뉴',title:'오늘의 커피와 디저트',groups:[{name:'커피',items:[{name:'에스프레소',desc:'짧고 진한 한 잔',price:'4,500'},{name:'플랫 화이트',desc:'부드러운 우유 거품',price:'5,500'},{name:'핸드드립',desc:'오늘의 싱글 오리진',price:'6,500'}]},{name:'디저트',items:[{name:'바스크 치즈케이크',desc:'겉은 그을리고 속은 촉촉하게',price:'6,800'},{name:'버터 스콘',desc:'매일 아침 굽는',price:'4,200'},{name:'계절 타르트',desc:'제철 과일 한가득',price:'7,500'}]}]},
 tquote('동네에 이런 곳이 생겨서\n아침이 조금 더 기다려져요.','단골 손님 김○○','네이버 지도 리뷰'),
 {type:'cta',variant:'band',title:'원두 정기배송 소식 받기',sub:'새 원두가 들어오면 가장 먼저 알려드려요.',ph:'이메일 주소',cta1:L('구독하기')},
 loc('성수동 골목 2층에서\n기다릴게요',[['주소','서울시 성동구 성수이로 00, 2층'],['영업시간','매일 09:00 – 21:00'],['휴무','월요일'],['전화','02-000-0000']]),
 ft('simple','','','© 2027 온도 커피',[L('Instagram'),L('Email'),L('네이버 지도')])]);

/* 13. 갤러리·전시 */
mk('gallery','갤러리·전시','place','전시 정보와 작품을 보여주는 갤러리 페이지',
 {name:'갤러리 오름',title:'갤러리 오름 — 빛의 온도',desc:'서울 종로구의 작은 갤러리'},'mono',[
 nav('갤러리 오름',['전시','작가','방문'],'관람 예약','centered','@gallery.oreum'),
 {type:'exhibition',variant:'info',image:'ph1',eyebrow:'개인전',title:'빛의 온도',sub:'하루 중 가장 따뜻한 시간의 빛을 기록한 회화 24점을 소개해요.',rows:[{label:'기간',value:'2027.04.03 – 05.18'},{label:'장소',value:'갤러리 오름, 서울 종로구'},{label:'관람',value:'화–일 11:00 – 19:00'},{label:'입장',value:'무료 (사전 예약)'}],cta1:L('관람 예약하기'),items:[]},
 {type:'exhibition',variant:'artworks',cols:3,eyebrow:'작품',title:'전시 작품',items:[{image:'ph1',name:'오후 네 시',desc:'캔버스에 유채, 90 × 120 cm, 2026'},{image:'ph2',name:'창가',desc:'캔버스에 유채, 60 × 80 cm, 2026'},{image:'ph3',name:'겨울 볕',desc:'종이에 과슈, 40 × 50 cm, 2025'}],rows:[]},
 loc('안국역 1번 출구에서\n걸어서 6분',rowsStd('서울 종로구 율곡로 00, 2층')),
 ft('simple','','','© 2027 갤러리 오름')]);

/* 14. 숙소·스테이 */
mk('stay','숙소·스테이','place','사진 중심의 감성 숙소·펜션 소개와 객실 안내',
 {name:'바람 스테이',title:'바람 스테이 — 제주 동쪽의 작은 숙소',desc:'제주 동쪽 바다 마을의 작은 숙소'},'warm',[
 nav('바람 스테이',['객실','머무는 법','주변'],'예약하기','centered','@baram.stay'),
 {type:'hero',variant:'full',eyebrow:'2027 SPRING',title:'바람이 머무는 곳,\n제주 동쪽의 작은 숙소',cta1:L('객실 예약하기'),cta2:null,note:'스크롤해서 둘러보기 ↓',image:'ph6'},
 content(1,'머무는 법','아무것도 하지 않아도\n괜찮은 곳','60년 된 돌집을 고쳐 만든 숙소예요. 창밖의 돌담과 귤밭, 바람 소리만으로 하루가 충분히 채워져요.',['조식 바구니 제공','반려견 동반 가능 객실','성산일출봉 차로 10분'],'ph4'),
 {type:'rooms',cols:3,eyebrow:'객실',title:'머무는 방',items:[['바다 방','기준 2인 · 최대 3인 · 퀸 베드','1박 180,000원부터','ph1'],['돌담 방','기준 2인 · 최대 4인 · 온돌','1박 160,000원부터','ph2'],['독채 스위트','기준 4인 · 최대 6인 · 개별 마당','1박 320,000원부터','ph3']].map(a=>({image:a[3],name:a[0],desc:a[1],price:a[2],cta:L('예약')}))},
 gallery('wide',null),
 tquote('창밖 소리만 듣다가\n이틀이 금방 지나갔어요.','투숙객 이○○','2026년 10월 숙박'),
 loc('제주 구좌읍,\n세화 해변에서 걸어서 5분',[['주소','제주 제주시 구좌읍 세화리 000'],['체크인','16:00'],['체크아웃','11:00'],['예약 문의','064-000-0000']]),
 ft('simple','','','© 2027 바람 스테이')]);

/* 15. 건축·인테리어 */
mk('interior','건축·인테리어·시공','place','시공 사례와 진행 과정, 전후 비교를 보여주는 페이지',
 {name:'오브 인테리어',title:'오브 인테리어 — 오래 살아도 질리지 않는 집',desc:'주거 리모델링·상업 공간 시공'},'mono',[
 nav('오브 인테리어',['시공 사례','진행 과정','견적','후기','회사'],'무료 상담'),
 {type:'hero',variant:'editorial',eyebrow:'01—',title:'오래 살아도 질리지 않는\n집을 만들어요',sub:'주거 리모델링 · 상업 공간\n2014년부터 640곳 시공',cta1:L('시공 사례 보기'),image:'ph1',image2:'ph2'},
 {type:'stats',title:'숫자로 보는 오브',items:[{num:'640곳',label:'누적 시공'},{num:'4.9',label:'평균 만족도'},{num:'1년',label:'무상 A/S'},{num:'98%',label:'일정 내 완공'}]},
 {type:'process',variant:'steps',cols:4,eyebrow:'진행 과정',title:'상담부터 입주까지 4단계',items:[{title:'현장 상담',text:'공간을 직접 보고 예산과 일정을 함께 정해요.'},{title:'디자인',text:'도면과 3D 이미지로 완성 모습을 미리 보여드려요.'},{title:'시공',text:'공정마다 사진으로 진행 상황을 공유해요.'},{title:'입주·관리',text:'입주 후 1년 동안 무상으로 점검해요.'}]},
 {type:'process',variant:'ba',eyebrow:'시공 사례',title:'32평 아파트, 거실과 주방을 하나로',items:[],before:'ph3',after:'ph2',beforeLabel:'Before',afterLabel:'After',caption:'기간 5주 · 비용 4,200만 원 · 철거, 목공, 전기, 타일, 도장'},
 gridWorks('최근 시공 사례'),
 contact('공간을 알려주세요','보통 하루 안에 답장 드려요.',[['이메일','hello@brand.kr'],['전화','02-000-0000'],['주소','서울시 성동구 성수이로 00, 2층']]),
 fcol('오브 인테리어','공간을 오래 쓰는 방법.')]);

/* 16. 이벤트·페스티벌 */
mk('festival','이벤트·페스티벌·공연','event','티켓·시간표·카운트다운이 있는 행사 페이지',
 {name:'파도 페스티벌',title:'파도 페스티벌 2027 — 속초 해변',desc:'바다 앞에서 이틀, 음악 페스티벌'},'night',[
 nav('파도 페스티벌',['라인업','시간표','티켓','오시는 길','FAQ'],'티켓 구매'),
 {type:'hero',variant:'full',eyebrow:'2027. 5. 9 – 10 · 속초 해변',title:'바다 앞에서 이틀,\n파도 페스티벌 2027',cta1:L('티켓 구매하기'),cta2:null,note:'스크롤해서 둘러보기 ↓',image:'ph6'},
 {type:'waitlist',variant:'countdown',eyebrow:'오픈까지',title:'얼리버드 티켓\n마감까지',sub:'',form:{ph:'이메일 주소를 입력하세요',button:'알림 받기'},proof:'',items:[{num:'42',label:'일'},{num:'08',label:'시간'},{num:'31',label:'분'},{num:'17',label:'초'}]},
 {type:'schedule',variant:'timetable',eyebrow:'시간표',title:'이틀 동안의 프로그램',days:['5월 9일 (토)','5월 10일 (일)'],items:[{time:'13:00',title:'입장 · 플리마켓',text:'',place:'광장'},{time:'14:30',title:'잔잔한 오후',text:'밴드 소란소란',place:'메인 무대'},{time:'16:00',title:'토크: 동네를 기록하는 법',text:'작가 오세린',place:'작은 무대'},{time:'18:30',title:'해질녘 공연',text:'싱어송라이터 문태오',place:'메인 무대'},{time:'20:00',title:'불꽃 · 마무리',text:'',place:'해변'}]},
 team4('아티스트','라인업'),
 tiers('티켓','공연 7일 전까지 전액 환불돼요.',[{name:'1일권',price:'45,000원',period:'',desc:'하루만 즐기고 싶다면',features:['원하는 하루 입장','재입장 가능','굿즈 5% 할인'],cta:L('구매하기')},{name:'2일권',price:'79,000원',period:'',desc:'가장 인기',features:['이틀 모두 입장','재입장 가능','굿즈 10% 할인','한정 팔찌'],cta:L('2일권 구매'),featured:true},{name:'VIP',price:'150,000원',period:'',desc:'가까이서 보고 싶다면',features:['2일권의 모든 혜택','무대 앞 전용 구역','전용 라운지','푸드 쿠폰 2매'],cta:L('구매하기')}]),
 faq([['우천 시에도 진행하나요?','네. 비가 와도 진행하고, 태풍 등 안전 문제로 취소되면 전액 환불해요.'],['재입장이 되나요?','팔찌를 착용하면 당일 자유롭게 재입장할 수 있어요.'],['반려동물과 함께 갈 수 있나요?','안전을 위해 안내견을 제외한 반려동물은 입장이 어려워요.'],['음식물 반입이 되나요?','외부 음식물은 반입이 제한돼요. 물은 500ml까지 가능해요.'],['티켓 양도가 되나요?','공연 3일 전까지 예매처에서 명의 변경이 가능해요.']]),
 loc('속초 해수욕장 중앙 광장',[['주소','강원 속초시 해오름로 000'],['기간','5월 9일 – 10일'],['시간','13:00 – 22:00'],['교통','속초터미널 셔틀버스 운행']]),
 ft('simple','','','© 2027 파도 페스티벌')]);

/* 17. 청첩장 */
mk('wedding','청첩장·초대장','event','모바일 청첩장과 행사 초대장을 위한 한 장짜리 페이지',
 {name:'민준 & 서연',title:'민준 & 서연의 결혼식에 초대합니다',desc:'2027년 5월 22일 토요일 오후 1시'},'warm',[
 {type:'invitation',image:'ph1',eyebrow:'WEDDING INVITATION',title:'민준 그리고 서연',date:'2027년 5월 22일 토요일 오후 1시',place:'더 가든 하우스, 서울 성북구',text:'서로의 계절이 되어 주기로 했습니다.\n귀한 걸음으로 축복해 주시면 감사하겠습니다.',cta1:L('참석 여부 알려주기'),cta2:L('마음 전하실 곳')},
 gallery('wide',null),
 loc('더 가든 하우스\n한성대입구역 5번 출구',[['주소','서울 성북구 성북로 00'],['예식','5월 22일 (토) 오후 1시'],['식사','2층 연회장'],['주차','2시간 무료']]),
 contact('참석 여부를\n알려주세요','식사 준비를 위해 5월 10일까지 알려주세요.',[['신랑 측','010-0000-0000'],['신부 측','010-0000-0000'],['주소','서울 성북구 성북로 00']],'보내기','RSVP'),
 ft('simple','','','민준 & 서연, 2027')]);

/* 18. 브랜드 가이드 */
mk('brand','브랜드 가이드라인','event','로고·색·서체 사용 규칙을 정리한 브랜드 가이드',
 {name:'Brand',title:'Brand Guidelines — 우리 브랜드를 한결같이 쓰는 방법',desc:'브랜드 가이드라인 v1.0'},'mono',[
 nav('이름',['로고','색','서체'],null,'minimal'),
 {type:'hero',variant:'editorial',eyebrow:'Brand Guidelines · v1.0',title:'우리 브랜드를\n한결같이 쓰는 방법',sub:'2027년 3월 업데이트\n문의: design@brand.kr',cta1:L('로고 파일 받기'),image:'ph1',image2:'ph2'},
 {type:'specimen',variant:'logo',eyebrow:'01 — 로고',title:'로고는 이렇게 써요',sub:'',brand:'Brand',logos:[{mode:'light',ok:true,note:'기본: 밝은 바탕 위 검정 로고, 여백은 로고 높이만큼'},{mode:'dark',ok:true,note:'어두운 바탕에서는 흰 로고'},{mode:'accent',ok:false,note:'주 색 바탕 위에는 쓰지 않아요'}]},
 {type:'specimen',variant:'colors',eyebrow:'02 — 색',title:'브랜드 색',sub:'주 색은 화면의 10%만 써요. 나머지는 바탕색과 글자색으로 채워요.',colors:[{name:'주 색',hex:'#2F5BFF'},{name:'글자',hex:'#0B0B0C'},{name:'보조 글자',hex:'#6B6B70'},{name:'면',hex:'#F5F5F3'},{name:'바탕',hex:'#FFFFFF'}]},
 {type:'specimen',variant:'type',eyebrow:'03 — 서체',title:'서체',sub:'',sample:'Aa 가',notes:['제목: 제목 글꼴','본문: Pretendard'],scale:[{size:'72',role:'큰 제목',px:72},{size:'40',role:'섹션 제목',px:40},{size:'24',role:'카드 제목',px:24},{size:'19',role:'강조 본문',px:19},{size:'16',role:'본문',px:16}],sampleText:'다람쥐 헌 쳇바퀴'},
 ft('simple','','','© 2027 Brand · 내부 공유용')]);

/* 19. 온라인 클래스 */
mk('class','온라인 클래스','event','커리큘럼·강사 소개·수강권을 보여주는 클래스 모집 페이지',
 {name:'세린 드로잉',title:'세린 드로잉 — 아이패드 하나로 내 그림체 찾기',desc:'8주 온라인 드로잉 클래스'},'warm',[
 nav('세린 드로잉',['클래스','커리큘럼','강사','후기','FAQ'],'수강 신청'),
 {type:'hero',variant:'split',eyebrow:'8주 온라인 클래스',title:'아이패드 하나로\n내 그림체 찾기',sub:'처음 그리는 사람도 8주 뒤에는 나만의 캐릭터를 완성해요. 영상은 평생 다시 볼 수 있어요.',cta1:L('수강 신청하기'),cta2:L('맛보기 영상'),note:'★ 4.9 · 수강생 12,000명',image:'ph1'},
 {type:'curriculum',eyebrow:'커리큘럼',title:'8주 동안 배우는 것',sub:'총 24강 · 8시간 30분 · 평생 소장',cta1:L('수강 신청하기'),items:[{title:'시작하기',meta:'3강 · 32분',lessons:['수업 소개와 준비물','도구 설치하기','첫 결과물 만들어 보기']},{title:'기본 원리',meta:'5강 · 1시간 40분',lessons:['선과 면 이해하기','비율 잡기','색 고르기']},{title:'실전 프로젝트',meta:'8강 · 3시간 10분',lessons:['캐릭터 콘셉트','러프 스케치','채색과 마무리']},{title:'포트폴리오 정리',meta:'5강 · 1시간 50분',lessons:['작품 고르기','소개글 쓰기']},{title:'보너스: 질의응답',meta:'3강 · 1시간 18분',lessons:['자주 받은 질문']}]},
 {type:'team',variant:'instructor',eyebrow:'강사 소개',title:'안녕하세요,\n10년 차 일러스트레이터 오세린이에요',sub:'출판사와 브랜드 30곳과 작업했고, 지금은 작업 방식을 가르치는 일을 하고 있어요.',image:'ph1',stats:[{num:'12,000명',label:'누적 수강생'},{num:'4.9',label:'평균 별점'},{num:'30곳',label:'협업 브랜드'}],items:[]},
 {type:'testimonials',variant:'cards',eyebrow:'후기',title:'먼저 들은 사람들의 이야기',items:[{quote:'그림을 처음 그려봤는데 8주 만에 제 캐릭터가 생겼어요.',name:'김하린',role:'수강생'},{quote:'영상이 짧고 따라 하기 쉬워서 끝까지 완주했어요.',name:'박준서',role:'수강생'},{quote:'피드백을 받고 나서 그림체가 확 달라졌어요.',name:'이수아',role:'수강생'}]},
 tiers('수강권','수강 7일 안에는 전액 환불돼요.',[{name:'맛보기',price:'0원',period:'',desc:'먼저 들어보고 싶다면',features:['첫 주 수업 무료','준비물 안내','커뮤니티 구경'],cta:L('선택하기')},{name:'정규 클래스',price:'149,000원',period:'',desc:'가장 많이 선택',features:['전체 24강 평생 소장','과제 제출','수료증'],cta:L('수강 신청'),featured:true},{name:'1:1 피드백',price:'290,000원',period:'',desc:'빠르게 늘고 싶다면',features:['정규 클래스의 모든 혜택','1:1 피드백 4회','포트폴리오 점검'],cta:L('선택하기')}]),
 faq([['그림을 처음 그려도 되나요?','네. 선 긋기부터 시작해요. 수강생 절반이 그림을 처음 그려본 분들이에요.'],['아이패드가 꼭 있어야 하나요?','태블릿이 있으면 가장 좋지만, 종이와 펜으로도 따라올 수 있어요.'],['수강 기간이 정해져 있나요?','한 번 결제하면 평생 다시 볼 수 있어요.'],['과제는 어떻게 내나요?','수강 페이지에 올리면 강사가 확인하고 댓글을 남겨요.'],['환불 규정이 어떻게 되나요?','수강 7일 안에는 진도와 상관없이 전액 환불돼요.']]),
 {type:'cta',variant:'box',title:'오늘 시작하면\n8주 뒤엔 내 그림체',sub:'첫 주 수업은 무료로 들어볼 수 있어요.',cta1:L('수강 신청하기')},
 fcol('세린 드로잉','8주 만에 내 그림체 찾기.')]);

X.TEMPLATES=T;
X.CATS=[['all','전체'],['biz','비즈니스 · 제품'],['personal','개인 · 크리에이터'],['place','공간 · 매장'],['event','행사 · 기타']];
X.blankSite=function(){return {name:'새 웹사이트',title:'새 웹사이트',desc:'',
  theme:{bg:'#ffffff',fg:'#111114',acc:'#111114',accfg:'#ffffff',alt:'#f5f5f6',dark:'#111114',darkfg:'#ffffff',fh:'pretendard',fb:'pretendard',hw:750,ht:-0.035,r:14,mw:1160,h1:72},
  sections:['nav','hero','footer'].map(t=>Object.assign({type:t},JSON.parse(JSON.stringify(X.DEF[t]))))}};
})();
