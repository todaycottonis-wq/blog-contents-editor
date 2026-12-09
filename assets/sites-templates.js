/* Layered Studio · 웹사이트 템플릿 12종 (모두 직접 만든 오리지널 디자인·문구, 브랜드명은 가상) */
(function(){
'use strict';
const X=window.LSX=window.LSX||{};
const L=(label,href)=>({label,href:href||'#'});
const T=[];

/* 1. SaaS 랜딩 */
T.push({id:'saas',name:'SaaS 서비스 랜딩',cat:'biz',desc:'협업 툴·B2B 서비스 소개에 맞는 깔끔한 랜딩 페이지',
site:{name:'플로우데스크',title:'플로우데스크 — 팀의 하루를 한 화면에',desc:'흩어진 업무를 한곳에 모으는 팀 협업 도구',
theme:{bg:'#ffffff',fg:'#10122b',acc:'#4f46e5',accfg:'#ffffff',alt:'#f4f5fb',dark:'#10122b',darkfg:'#ffffff',fh:'pretendard',fb:'pretendard',hw:750,ht:-0.035,r:16,mw:1200,h1:76},
sections:[
 {type:'nav',brand:'flowdesk',links:[L('기능','#features'),L('요금제','#pricing'),L('고객 사례'),L('자주 묻는 질문','#faq')],cta:L('무료로 시작')},
 {type:'hero',variant:'center',eyebrow:'✦ 새로워진 자동화 2.0',title:'흩어진 업무를\n한 화면에서 끝내세요',sub:'메신저, 문서, 일정 사이를 오가느라 지친 팀을 위해. 플로우데스크는 할 일과 대화, 파일을 하나의 흐름으로 이어줍니다.',cta1:L('14일 무료로 써보기'),cta2:L('3분 소개 영상 보기'),note:'신용카드 없이 바로 시작 · 언제든 해지',image:'ph4'},
 {type:'logos',title:'2,400개 팀이 매일 플로우데스크로 일하고 있어요',items:['NORTHWAY','meadow','KILN&CO','parallel','Bluebird','oakline']},
 {type:'features',anchor:'features',variant:'cards',cols:3,eyebrow:'기능',title:'일이 저절로 굴러가는 구조',sub:'반복되는 일은 자동화하고, 사람은 중요한 결정에만 집중하세요.',items:[
  {icon:'layers',title:'하나로 모은 작업 공간',text:'프로젝트, 문서, 대화를 탭 하나에서. 더 이상 링크를 찾아 헤매지 않아요.'},
  {icon:'bolt',title:'클릭 몇 번으로 자동화',text:'상태가 바뀌면 담당자에게 알림을, 마감이 다가오면 리마인드를 자동으로.'},
  {icon:'chart',title:'한눈에 보는 진행 상황',text:'팀별 진척도와 병목 구간을 실시간 대시보드로 확인하세요.'},
  {icon:'users',title:'외부 협업도 안전하게',text:'게스트 권한으로 파트너와 필요한 범위만 함께 볼 수 있어요.'},
  {icon:'shield',title:'기업 수준의 보안',text:'전 구간 암호화, 접근 기록, 2단계 인증을 기본으로 제공합니다.'},
  {icon:'globe',title:'어디서든 같은 화면',text:'웹, 데스크톱, 모바일 앱이 실시간으로 동기화돼요.'}]},
 {type:'split',bg:'alt',eyebrow:'자동화',title:'회의는 줄이고\n흐름은 이어가세요',text:'매주 하던 진행 상황 공유 회의, 이제 자동 리포트가 대신합니다. 누가 무엇을 하고 있는지 따로 묻지 않아도 알 수 있어요.',bullets:['매주 월요일 아침 팀 리포트 자동 발송','지연된 일만 골라서 알려주는 스마트 알림','기존 메신저·캘린더와 바로 연결'],image:'ph1',ratio:'5/4'},
 {type:'stats',items:[{num:'32%',label:'회의 시간 감소'},{num:'4.8',label:'평균 만족도 (5점 만점)'},{num:'2,400+',label:'사용 중인 팀'},{num:'99.9%',label:'서비스 가동률'}]},
 {type:'testimonials',bg:'alt',eyebrow:'고객 이야기',title:'먼저 써본 팀들의 이야기',items:[
  {quote:'주간 회의가 한 시간에서 십오 분으로 줄었어요. 남은 시간은 진짜 일에 씁니다.',name:'정유진',role:'프로덕트 리드, 메도우'},
  {quote:'외주 파트너와 파일을 주고받던 메일이 사라졌어요. 모든 기록이 한곳에 남아서 좋아요.',name:'한도윤',role:'운영 매니저, 킬른앤코'},
  {quote:'도입하는 데 하루면 충분했어요. 팀원들이 따로 배우지 않아도 바로 쓰더라고요.',name:'오세린',role:'대표, 패럴렐'}]},
 {type:'pricing',anchor:'pricing',eyebrow:'요금제',title:'팀 규모에 맞게 고르세요',sub:'모든 요금제는 14일 무료 체험으로 시작합니다.',plans:[
  {name:'스타터',price:'무료',period:'',desc:'작은 팀이 처음 시작할 때',features:['멤버 5명까지','프로젝트 3개','기본 자동화 100회/월'],cta:L('무료로 시작')},
  {name:'팀',price:'₩9,900',period:'/인·월',desc:'함께 성장하는 팀을 위해',features:['멤버 무제한','프로젝트 무제한','자동화 5,000회/월','외부 게스트 초대'],cta:L('14일 무료 체험'),featured:true},
  {name:'엔터프라이즈',price:'문의',period:'',desc:'보안과 관리가 중요한 조직',features:['SSO·감사 로그','전담 매니저','맞춤 계약·SLA'],cta:L('영업팀과 상담')}]},
 {type:'faq',anchor:'faq',bg:'alt',title:'자주 묻는 질문',sub:'더 궁금한 점은 채팅으로 물어보세요. 평균 5분 안에 답해드려요.',items:[
  {q:'무료 체험이 끝나면 자동으로 결제되나요?',a:'아니요. 체험이 끝나면 스타터 요금제로 전환되고, 직접 업그레이드하기 전까지 결제되지 않아요.'},
  {q:'기존에 쓰던 도구의 데이터를 옮길 수 있나요?',a:'스프레드시트와 주요 협업 도구의 데이터를 불러오는 가져오기 기능을 제공합니다.'},
  {q:'요금은 어떻게 계산되나요?',a:'팀 요금제는 매달 활성 멤버 수 기준으로 계산됩니다. 연간 결제 시 20% 할인돼요.'},
  {q:'데이터는 안전하게 보관되나요?',a:'모든 데이터는 암호화되어 저장되며, 매일 백업됩니다.'}]},
 {type:'cta',variant:'box',title:'오늘부터 팀의 흐름을 바꿔보세요',sub:'설치 없이 브라우저에서 바로 시작할 수 있어요.',cta1:L('무료로 시작하기'),cta2:L('데모 요청')},
 {type:'footer',brand:'flowdesk',text:'흩어진 업무를 한 화면에. 팀을 위한 협업 도구.',links:[L('기능'),L('요금제'),L('블로그'),L('채용'),L('이용약관'),L('개인정보처리방침')],copy:'© 2026 Flowdesk Inc. All rights reserved.'}]}});

/* 2. 디자이너 포트폴리오 */
T.push({id:'portfolio',name:'디자이너 포트폴리오',cat:'personal',desc:'큰 글씨와 작업물 위주의 미니멀 포트폴리오',
site:{name:'김하늘 포트폴리오',title:'김하늘 — 브랜드 & 프로덕트 디자이너',desc:'브랜드와 인터페이스를 만드는 디자이너 김하늘의 포트폴리오',
theme:{bg:'#f3f0e9',fg:'#181816',acc:'#ff5b2e',accfg:'#ffffff',alt:'#e9e5dc',dark:'#181816',darkfg:'#f3f0e9',fh:'grotesk',fb:'pretendard',hw:600,ht:-0.045,r:6,mw:1280,h1:118},
sections:[
 {type:'nav',brand:'Haneul Kim',links:[L('Work','#work'),L('About','#about'),L('Contact','#contact')],cta:null},
 {type:'hero',variant:'minimal',title:'브랜드와 화면 사이의\n이야기를 설계합니다.',sub:'서울에서 활동하는 8년 차 브랜드 · 프로덕트 디자이너 김하늘입니다. 작은 스타트업부터 오래된 브랜드까지, 처음 만나는 순간을 오래 기억되게 만드는 일을 합니다.',cta1:L('작업 보기','#work'),cta2:L('이력서 받기'),image:null},
 {type:'gallery',anchor:'work',variant:'wide',cols:2,eyebrow:'Selected Work',title:'최근 작업',items:[
  {image:'ph4',title:'Oakline 리브랜딩',meta:'브랜드 아이덴티티 · 2026'},
  {image:'ph2',title:'Meadow 앱 리디자인',meta:'모바일 UX/UI · 2025'},
  {image:'ph1',title:'Kiln&Co 패키지',meta:'패키지 · 2025'},
  {image:'ph6',title:'Parallel 웹사이트',meta:'웹 디자인 · 2024'},
  {image:'ph3',title:'Bluebird 전시 그래픽',meta:'그래픽 · 2024'}]},
 {type:'statement',bg:'dark',eyebrow:'Approach',text:'좋은 디자인은 설명이 필요 없는 디자인이라고 믿습니다. 그래서 그리기 전에 먼저 묻고, 듣고, 덜어냅니다.',by:'— 김하늘'},
 {type:'split',anchor:'about',reverse:true,eyebrow:'About',title:'안녕하세요,\n김하늘입니다.',text:'시각디자인을 전공하고 에이전시와 스타트업을 거쳐 지금은 독립 디자이너로 일하고 있어요. 브랜드 전략부터 디지털 제품까지 한 흐름으로 설계하는 것을 좋아합니다.',bullets:['브랜드 아이덴티티 · 가이드라인','웹 · 앱 UX/UI 디자인','디자인 시스템 구축'],image:'ph1',ratio:'4/5'},
 {type:'schedule',eyebrow:'Experience',title:'경력',items:[
  {time:'2023 — 현재',title:'독립 디자이너',text:'스타트업 12곳의 브랜드와 제품 디자인 협업'},
  {time:'2020 — 2023',title:'메도우 · 리드 프로덕트 디자이너',text:'앱 전면 개편, 디자인 시스템 구축'},
  {time:'2017 — 2020',title:'스튜디오 노스웨이 · 브랜드 디자이너',text:'식음료·라이프스타일 브랜드 30여 건'}]},
 {type:'contact',anchor:'contact',bg:'alt',eyebrow:'Contact',title:'함께 만들 이야기가\n있으신가요?',text:'프로젝트 문의는 메일로 편하게 보내주세요. 보통 이틀 안에 답장드려요.',items:[{label:'이메일',value:'hello@haneul.design'},{label:'인스타그램',value:'@haneul.design'},{label:'위치',value:'서울 성수동'}],form:true,button:'메시지 보내기',image:null},
 {type:'footer',brand:'Haneul Kim',text:'Brand & Product Designer, Seoul',links:[L('Instagram'),L('Behance'),L('LinkedIn')],copy:'© 2026 Haneul Kim'}]}});

/* 3. 카페 · 베이커리 */
T.push({id:'cafe',name:'동네 카페 · 베이커리',cat:'place',desc:'메뉴판, 영업시간, 오시는 길까지 담은 따뜻한 매장 홈페이지',
site:{name:'오후의 빵집',title:'오후의 빵집 — 매일 아침 굽는 동네 빵집',desc:'천연 발효종으로 매일 아침 빵을 굽는 동네 베이커리 & 커피',
theme:{bg:'#fbf6ee',fg:'#3a2a1d',acc:'#c2622f',accfg:'#fffaf2',alt:'#f3e7d6',dark:'#2a1d13',darkfg:'#fbf6ee',fh:'gowun',fb:'pretendard',hw:700,ht:-0.02,r:20,mw:1160,h1:78},
sections:[
 {type:'nav',brand:'오후의 빵집',links:[L('이야기','#story'),L('메뉴','#menu'),L('오시는 길','#visit')],cta:L('예약 주문')},
 {type:'hero',variant:'full',eyebrow:'since 2019',title:'매일 아침,\n오늘 먹을 만큼만 굽습니다',sub:'천연 발효종으로 18시간 천천히 숙성한 빵과 직접 볶은 원두로 내린 커피.',cta1:L('오늘의 메뉴 보기','#menu'),cta2:L('오시는 길','#visit'),image:'ph6'},
 {type:'split',anchor:'story',eyebrow:'우리 이야기',title:'느리게 만든 빵이\n오래 기억에 남아요',text:'작은 골목의 오래된 주택을 고쳐 빵집을 열었습니다. 우리 밀과 유기농 버터를 쓰고, 첨가물 없이 시간으로 맛을 냅니다. 남은 빵은 저녁마다 지역 나눔 냉장고로 보내요.',bullets:['국산 밀 · 유기농 버터 사용','매일 새벽 5시부터 굽기 시작','당일 생산 당일 판매'],image:'ph1',ratio:'4/5'},
 {type:'menu',anchor:'menu',bg:'alt',eyebrow:'Menu',title:'오늘의 메뉴',sub:'계절에 따라 메뉴가 조금씩 바뀌어요.',groups:[
  {name:'빵',items:[{name:'시골 깜파뉴',desc:'통밀과 호밀을 섞은 담백한 식사빵',price:'7,500'},{name:'버터 크루아상',desc:'72겹으로 접은 바삭한 결',price:'4,200'},{name:'무화과 호두빵',desc:'건무화과와 구운 호두가 가득',price:'6,800'},{name:'소금빵',desc:'오후 2시에 한 번 더 구워요',price:'3,500'}]},
  {name:'커피 · 음료',items:[{name:'아메리카노',desc:'고소한 하우스 블렌드',price:'4,500'},{name:'오후 라떼',desc:'흑설탕 시럽을 더한 시그니처',price:'5,800'},{name:'핸드드립',desc:'오늘의 싱글 오리진',price:'6,500'},{name:'유자 에이드',desc:'직접 담근 유자청',price:'6,000'}]}]},
 {type:'gallery',variant:'masonry',cols:3,title:'빵집의 하루',sub:'새벽의 반죽부터 저녁의 마지막 빵까지.',items:[{image:'ph1'},{image:'ph4'},{image:'ph2'},{image:'ph3'},{image:'ph6'},{image:'ph5'}]},
 {type:'testimonials',title:'손님들의 한마디',items:[{quote:'깜파뉴 하나 사러 왔다가 매주 오게 됐어요. 겉은 바삭하고 속은 촉촉해요.',name:'민지',role:'동네 단골'},{quote:'창가 자리에서 라떼 마시는 오후가 제일 좋아요.',name:'준호',role:'근처 직장인'},{quote:'아이가 먹어도 안심되는 재료라 좋아요.',name:'수아 엄마',role:'이웃 주민'}]},
 {type:'contact',anchor:'visit',bg:'dark',eyebrow:'Visit',title:'오시는 길',text:'골목 끝 하늘색 대문 집이에요. 주차 공간이 없으니 대중교통을 이용해 주세요.',items:[{label:'주소',value:'서울시 마포구 어느 골목 12'},{label:'영업시간',value:'화–일 08:00 – 19:00\n월요일 휴무'},{label:'전화',value:'02-000-1234'}],form:false,image:'ph5'},
 {type:'footer',brand:'오후의 빵집',text:'매일 아침 오늘 먹을 만큼만 굽습니다.',links:[L('인스타그램'),L('예약 주문'),L('단체 주문 문의')],copy:'© 2026 오후의 빵집'}]}});

/* 4. 뉴스레터 · 블로그 */
T.push({id:'newsletter',name:'뉴스레터 · 개인 블로그',cat:'personal',desc:'구독 입력칸과 글 목록이 있는 에디토리얼 스타일',
site:{name:'주말의 문장',title:'주말의 문장 — 매주 토요일 아침의 짧은 에세이',desc:'매주 토요일 아침, 생각할 거리 하나를 보내드리는 뉴스레터',
theme:{bg:'#ffffff',fg:'#141414',acc:'#141414',accfg:'#e0ffba',alt:'#f5f4ef',dark:'#141414',darkfg:'#ffffff',fh:'serif',fb:'pretendard',hw:700,ht:-0.03,r:10,mw:1120,h1:72},
sections:[
 {type:'nav',brand:'주말의 문장',links:[L('지난 글','#posts'),L('소개','#about')],cta:L('구독하기','#subscribe')},
 {type:'hero',variant:'center',eyebrow:'매주 토요일 오전 8시',title:'주말 아침,\n천천히 읽는 한 편의 글',sub:'일과 삶, 그리고 그 사이의 작은 생각들을 매주 한 편씩 보내드려요. 커피 한 잔 마시는 동안 다 읽을 수 있는 길이로요.',form:{ph:'이메일 주소를 적어주세요',button:'무료 구독'},note:'현재 12,800명이 함께 읽고 있어요 · 광고 없음',cta1:null,cta2:null,image:null},
 {type:'posts',anchor:'posts',bg:'alt',cols:3,eyebrow:'Latest',title:'최근에 보낸 글',items:[
  {tag:'일',date:'2026.12.05',title:'잘 쉬는 것도 실력이라는 말',text:'쉬는 날에도 일을 생각하는 우리에게 필요한 건 의지가 아니라 구조였다.',image:'ph1'},
  {tag:'생활',date:'2026.11.28',title:'냉장고를 비우는 일요일',text:'버리지 못한 것들을 정리하면서 알게 된 나의 소비 습관.',image:'ph2'},
  {tag:'책',date:'2026.11.21',title:'올해 다시 펼친 세 권',text:'처음 읽었을 때와 전혀 다르게 읽힌 문장들에 대하여.',image:'ph4'}]},
 {type:'features',variant:'plain',cols:3,eyebrow:'What you get',title:'이런 글을 보내드려요',items:[
  {icon:'book',title:'한 편의 에세이',text:'5분 안에 읽을 수 있는 길이의 생각 정리.'},
  {icon:'cup',title:'주말의 추천',text:'그 주에 좋았던 책, 노래, 장소 하나씩.'},
  {icon:'heart',title:'독자의 답장',text:'지난 글에 온 답장 중 함께 나누고 싶은 이야기.'}]},
 {type:'split',anchor:'about',reverse:true,eyebrow:'About',title:'글 쓰는 사람',text:'출판사에서 10년간 책을 만들다가, 이제는 매주 한 편씩 직접 씁니다. 거창한 이야기보다 우리가 매일 지나치는 작은 장면을 오래 들여다보는 걸 좋아해요.',bullets:[],image:'ph3',ratio:'1/1'},
 {type:'testimonials',title:'구독자들의 답장',items:[{quote:'토요일 아침을 기다리게 만드는 유일한 메일이에요.',name:'이서윤',role:'구독 2년 차'},{quote:'짧은데 하루 종일 생각나는 글들이에요.',name:'박지후',role:'구독 6개월 차'},{quote:'친구들에게 제일 많이 공유한 뉴스레터.',name:'최다은',role:'구독 1년 차'}]},
 {type:'cta',anchor:'subscribe',variant:'subscribe',bg:'d',title:'다음 토요일에\n만나요',sub:'구독은 무료이고, 언제든 한 번의 클릭으로 해지할 수 있어요.',cta1:L('구독하기'),ph:'이메일 주소',note:'개인정보는 뉴스레터 발송에만 사용합니다.'},
 {type:'footer',brand:'주말의 문장',text:'매주 토요일 아침 8시에 찾아가요.',links:[L('지난 글 전체'),L('문의'),L('개인정보처리방침')],copy:'© 2026 주말의 문장'}]}});

/* 5. 컨퍼런스 · 이벤트 */
T.push({id:'event',name:'컨퍼런스 · 행사',cat:'event',desc:'연사, 시간표, 티켓까지 담은 강렬한 다크 테마 행사 페이지',
site:{name:'NEXT WAVE 2027',title:'NEXT WAVE 2027 — 크리에이터 & 테크 컨퍼런스',desc:'2027년 3월, 만드는 사람들을 위한 하루',
theme:{bg:'#0b0b12',fg:'#f4f4f7',acc:'#c6ff3d',accfg:'#0b0b12',alt:'#15151f',dark:'#000000',darkfg:'#f4f4f7',fh:'pretendard',fb:'pretendard',hw:850,ht:-0.04,r:14,mw:1200,h1:96,upper:true},
sections:[
 {type:'nav',brand:'NEXT WAVE',links:[L('연사','#speakers'),L('시간표','#schedule'),L('티켓','#tickets'),L('FAQ','#faq')],cta:L('티켓 구매','#tickets')},
 {type:'hero',variant:'center',eyebrow:'2027. 3. 14 (토) · 서울 성수 S-Factory',title:'만드는 사람들의\n다음 물결',sub:'디자이너, 개발자, 크리에이터 1,200명이 모이는 하루. 24명의 연사가 지금 가장 새로운 작업 방식을 이야기합니다.',cta1:L('얼리버드 티켓 구매','#tickets'),cta2:L('시간표 보기','#schedule'),note:'얼리버드 2월 1일까지 · 30% 할인',image:'ph4'},
 {type:'stats',bg:'alt',items:[{num:'24',label:'연사'},{num:'18',label:'세션 & 워크숍'},{num:'1,200',label:'참가자'},{num:'1 day',label:'하루 종일'}]},
 {type:'team',anchor:'speakers',cols:4,eyebrow:'Speakers',title:'올해의 연사',sub:'각 분야에서 새로운 길을 만든 사람들.',items:[
  {name:'강민서',role:'프로덕트 디자이너, 메도우',image:'ph1'},{name:'윤태오',role:'크리에이티브 테크니스트',image:'ph2'},{name:'서하린',role:'인디 게임 개발자',image:'ph4'},{name:'임지안',role:'모션 디렉터, 스튜디오 루프',image:'ph6'},
  {name:'조은우',role:'AI 리서처',image:'ph3'},{name:'배소율',role:'뉴스레터 발행인',image:'ph1'},{name:'문채원',role:'브랜드 디렉터',image:'ph2'},{name:'신우진',role:'오픈소스 메인테이너',image:'ph4'}]},
 {type:'schedule',anchor:'schedule',bg:'alt',eyebrow:'Schedule',title:'시간표',sub:'모든 세션은 한국어로 진행되며 영어 자막을 제공합니다.',items:[
  {time:'09:30',title:'입장 & 네트워킹 브런치',text:'명찰을 받고 커피 한 잔과 함께 시작해요.'},
  {time:'10:30',title:'키노트 — 도구가 바뀌면 일하는 방식도 바뀐다',text:'강민서 · 메인 홀'},
  {time:'13:00',title:'트랙 세션 A / B / C',text:'디자인 · 개발 · 크리에이터 세 갈래로 동시 진행'},
  {time:'16:00',title:'핸즈온 워크숍',text:'사전 신청자 대상, 노트북 지참'},
  {time:'18:30',title:'클로징 파티',text:'라이브 공연과 함께하는 애프터 파티'}]},
 {type:'pricing',anchor:'tickets',eyebrow:'Tickets',title:'티켓',sub:'모든 티켓에는 점심과 굿즈가 포함됩니다.',plans:[
  {name:'얼리버드',price:'₩89,000',period:'',desc:'2월 1일까지 한정',features:['전체 세션 입장','점심 · 커피 제공','공식 굿즈'],cta:L('구매하기'),featured:true},
  {name:'일반',price:'₩129,000',period:'',desc:'2월 2일부터',features:['전체 세션 입장','점심 · 커피 제공','공식 굿즈'],cta:L('구매하기')},
  {name:'워크숍 패스',price:'₩189,000',period:'',desc:'선착순 80명',features:['일반 티켓 혜택 전부','핸즈온 워크숍 1개','연사와 저녁 식사'],cta:L('구매하기')}]},
 {type:'faq',anchor:'faq',bg:'alt',title:'FAQ',items:[{q:'환불이 가능한가요?',a:'행사 14일 전까지 전액 환불, 이후에는 양도만 가능합니다.'},{q:'세션 영상이 공개되나요?',a:'참가자에게는 행사 2주 후 전체 녹화본을 보내드려요.'},{q:'단체 할인이 있나요?',a:'5인 이상 단체는 15% 할인됩니다. 문의 메일로 연락 주세요.'}]},
 {type:'cta',variant:'box',title:'3월 14일, 성수에서 만나요',sub:'얼리버드는 2월 1일에 마감됩니다.',cta1:L('티켓 구매하기','#tickets'),cta2:L('후원 문의')},
 {type:'footer',brand:'NEXT WAVE',text:'만드는 사람들을 위한 하루.',links:[L('지난 행사'),L('후원 안내'),L('행동 강령'),L('문의')],copy:'© 2027 Next Wave Conference'}]}});

/* 6. 모바일 앱 출시 */
T.push({id:'app',name:'모바일 앱 출시',cat:'biz',desc:'휴대폰 화면 목업이 들어간 앱 소개 페이지',
site:{name:'숨',title:'숨 — 하루 3분 마음 정리 앱',desc:'하루 3분, 숨 고르기로 시작하는 마음 습관 앱',
theme:{bg:'#f6f8ff',fg:'#0e1a2b',acc:'#2f6bff',accfg:'#ffffff',alt:'#eaf0ff',dark:'#0e1a2b',darkfg:'#ffffff',fh:'pretendard',fb:'pretendard',hw:800,ht:-0.04,r:24,pill:true,mw:1160,h1:72},
sections:[
 {type:'nav',brand:'숨 sum',links:[L('기능','#features'),L('후기'),L('자주 묻는 질문')],cta:L('앱 다운로드')},
 {type:'hero',variant:'phone',eyebrow:'App Store 오늘의 앱 선정',title:'하루 3분,\n숨 고르기로\n마음을 정리해요',sub:'불안하고 복잡한 날, 안내 음성에 맞춰 숨을 쉬다 보면 머릿속이 조용해져요. 기록이 쌓이면 나만의 마음 날씨도 보여드려요.',cta1:L(' App Store'),cta2:L('▶ Google Play'),note:'★ 4.9 · 리뷰 1.2만 개',image:'ph4'},
 {type:'logos',title:'이런 곳에 소개됐어요',items:['Daily Mind','THE WELL','morning post','Slow Life','HEALTHY']},
 {type:'features',anchor:'features',variant:'plain',cols:4,eyebrow:'기능',title:'작지만 꾸준한 변화',items:[
  {icon:'clock',title:'3분 호흡 가이드',text:'상황별 20가지 호흡법을 짧게.'},
  {icon:'sun',title:'마음 날씨 기록',text:'오늘 기분을 날씨로 기록해요.'},
  {icon:'chart',title:'주간 리포트',text:'한 주의 변화를 그래프로.'},
  {icon:'lock',title:'나만 보는 일기',text:'잠금으로 안전하게 보관.'}]},
 {type:'split',bg:'alt',reverse:true,eyebrow:'기록',title:'쌓이는 기록이\n나를 알려줘요',text:'매일 한 번, 오늘의 마음 날씨를 고르고 한 줄을 남겨보세요. 한 달이 지나면 어떤 날에 마음이 흐려지는지 패턴이 보이기 시작해요.',bullets:['요일·시간대별 기분 패턴','나에게 맞는 호흡법 추천','원하는 시간에 부드러운 알림'],image:'ph1',ratio:'4/5'},
 {type:'testimonials',title:'먼저 써본 사람들',items:[{quote:'잠들기 전 3분이 하루 중 가장 좋아하는 시간이 됐어요.',name:'유나',role:'직장인'},{quote:'시험 기간에 불안할 때마다 켰어요. 진짜 도움이 됐어요.',name:'도현',role:'대학생'},{quote:'광고 없이 조용해서 좋아요. 앱마저 시끄러우면 안 되잖아요.',name:'하은',role:'프리랜서'}]},
 {type:'cta',variant:'band',bg:'acc',title:'오늘 밤, 3분만 써보세요',sub:'7일 동안 모든 기능을 무료로 쓸 수 있어요.',cta1:L(' App Store'),cta2:L('▶ Google Play')},
 {type:'footer',brand:'숨 sum',text:'하루 3분 마음 정리 앱',links:[L('도움말'),L('이용약관'),L('개인정보처리방침'),L('문의')],copy:'© 2026 Sum Labs'}]}});

/* 7. 브랜딩 에이전시 */
T.push({id:'agency',name:'크리에이티브 에이전시',cat:'biz',desc:'큰 타이포와 다크 톤의 강렬한 스튜디오 · 에이전시',
site:{name:'STUDIO KNOT',title:'Studio Knot — 브랜드를 묶고 푸는 스튜디오',desc:'브랜딩, 웹, 캠페인을 만드는 크리에이티브 스튜디오',
theme:{bg:'#101010',fg:'#f1efe9',acc:'#ff4d00',accfg:'#101010',alt:'#1a1a1a',dark:'#000000',darkfg:'#f1efe9',fh:'grotesk',fb:'pretendard',hw:600,ht:-0.05,r:0,mw:1320,h1:150,upper:true},
sections:[
 {type:'nav',brand:'STUDIO KNOT',links:[L('Work','#work'),L('Services','#services'),L('Studio'),L('Contact','#contact')],cta:L('프로젝트 문의','#contact')},
 {type:'hero',variant:'minimal',eyebrow:'Branding · Web · Campaign',title:'We tie\nideas into\nbrands.',sub:'스튜디오 노트는 브랜드의 시작부터 확장까지 함께하는 크리에이티브 팀입니다. 2016년부터 140개 이상의 브랜드를 만들었어요.',cta1:L('작업 보기','#work'),cta2:null,image:'ph6'},
 {type:'gallery',anchor:'work',variant:'grid',cols:2,eyebrow:'Selected Work',title:'최근 작업',ratio:'4/3',items:[
  {image:'ph4',title:'NORTHWAY',meta:'브랜드 아이덴티티'},{image:'ph2',title:'Bluebird Records',meta:'웹사이트 · 캠페인'},
  {image:'ph1',title:'oakline',meta:'패키지 · 리테일'},{image:'ph3',title:'MEADOW',meta:'제품 디자인 시스템'}]},
 {type:'statement',bg:'acc',eyebrow:'Manifesto',text:'좋은 브랜드는 예쁜 로고가 아니라, 사람들이 기억하는 하나의 태도입니다.',by:null},
 {type:'features',anchor:'services',variant:'numbered',cols:4,eyebrow:'Services',title:'우리가 하는 일',items:[
  {icon:'spark',title:'브랜드 전략',text:'포지셔닝, 네이밍, 메시지 체계'},
  {icon:'layers',title:'아이덴티티',text:'로고, 타이포그래피, 컬러 시스템'},
  {icon:'code',title:'디지털',text:'웹사이트, 앱, 디자인 시스템'},
  {icon:'camera',title:'캠페인',text:'영상, 사진, 런칭 캠페인'}]},
 {type:'stats',bg:'alt',items:[{num:'140+',label:'만든 브랜드'},{num:'10년',label:'함께 일한 시간'},{num:'26',label:'수상'},{num:'18명',label:'스튜디오 멤버'}]},
 {type:'testimonials',title:'Clients say',items:[{quote:'우리가 말로 설명하지 못한 것을 정확히 보여줬어요.',name:'이준',role:'CEO, Northway'},{quote:'런칭 3개월 만에 인지도가 두 배가 됐습니다.',name:'김소연',role:'마케팅 이사, Oakline'}]},
 {type:'contact',anchor:'contact',eyebrow:'Contact',title:"Let's make\nsomething.",text:'프로젝트 개요와 일정, 예산 범위를 알려주시면 3일 안에 답변드립니다.',items:[{label:'New Business',value:'hello@studioknot.kr'},{label:'Studio',value:'서울 용산구 어느 길 34, 3층'},{label:'Careers',value:'join@studioknot.kr'}],form:true,button:'문의 보내기',image:null},
 {type:'footer',brand:'STUDIO KNOT',text:'Branding · Web · Campaign',links:[L('Instagram'),L('Behance'),L('Vimeo')],copy:'© 2026 Studio Knot'}]}});

/* 8. 온라인 클래스 */
T.push({id:'course',name:'온라인 클래스 · 강의',cat:'edu',desc:'커리큘럼, 강사 소개, 수강료를 담은 강의 판매 페이지',
site:{name:'4주 완성 기획 글쓰기',title:'4주 완성 기획 글쓰기 — 온라인 클래스',desc:'읽히는 기획서를 쓰는 4주 온라인 클래스',
theme:{bg:'#ffffff',fg:'#1c1b22',acc:'#ff6b4a',accfg:'#ffffff',alt:'#fff3ee',dark:'#1c1b22',darkfg:'#ffffff',fh:'pretendard',fb:'pretendard',hw:800,ht:-0.04,r:18,mw:1160,h1:70},
sections:[
 {type:'nav',brand:'글쓰기 클래스',links:[L('커리큘럼','#curriculum'),L('강사 소개','#teacher'),L('수강료','#price'),L('FAQ','#faq')],cta:L('수강 신청','#price')},
 {type:'hero',variant:'split',eyebrow:'2기 모집 중 · 12월 20일 마감',title:'4주 만에\n읽히는 기획서를\n쓰게 됩니다',sub:'매주 한 편씩 직접 쓰고, 현직 기획자에게 1:1 첨삭을 받는 실전형 글쓰기 클래스.',cta1:L('지금 신청하기','#price'),cta2:L('커리큘럼 보기','#curriculum'),note:'1기 수강생 만족도 4.9 / 5',image:'ph1'},
 {type:'stats',bg:'alt',items:[{num:'4주',label:'과정 기간'},{num:'12개',label:'영상 강의'},{num:'4회',label:'1:1 첨삭'},{num:'340명',label:'누적 수강생'}]},
 {type:'features',variant:'cards',cols:3,eyebrow:'이런 분께 추천해요',title:'혹시 이런 고민 있으세요?',items:[
  {icon:'smile',title:'쓰는 데 너무 오래 걸려요',text:'빈 문서 앞에서 한 시간째 첫 문장을 못 쓰고 있다면.'},
  {icon:'users',title:'보고하면 늘 다시 써요',text:'핵심이 뭐냐는 질문을 자주 받는다면.'},
  {icon:'bolt',title:'설득력이 부족해요',text:'좋은 아이디어인데 통과가 안 된다면.'}]},
 {type:'schedule',anchor:'curriculum',eyebrow:'Curriculum',title:'커리큘럼',sub:'매주 영상 3개 + 과제 1개 + 1:1 첨삭으로 진행됩니다.',items:[
  {time:'1주차',title:'한 문장으로 말하기',text:'기획의 핵심을 한 문장으로 정리하는 연습'},
  {time:'2주차',title:'구조 잡기',text:'읽는 사람의 질문 순서대로 목차 만들기'},
  {time:'3주차',title:'근거와 숫자',text:'설득력을 만드는 데이터와 사례 고르기'},
  {time:'4주차',title:'다듬고 발표하기',text:'한 장 요약과 발표용 버전 만들기'}]},
 {type:'split',anchor:'teacher',bg:'alt',eyebrow:'강사 소개',title:'안녕하세요,\n기획자 정다온입니다',text:'IT 회사에서 12년 동안 서비스 기획을 했고, 지금은 팀장으로 매주 수십 개의 기획서를 읽습니다. 잘 쓴 글과 아쉬운 글의 차이를 가장 가까이에서 봐왔어요.',bullets:['前 대형 IT 기업 서비스 기획 12년','기획 글쓰기 강의 누적 2,000명','책 「한 장으로 말하기」 저자'],image:'ph2',ratio:'4/5'},
 {type:'testimonials',title:'수강생 후기',items:[{quote:'기획서 쓰는 시간이 절반으로 줄었어요. 첨삭이 정말 꼼꼼해요.',name:'김태린',role:'1기 · 스타트업 PM'},{quote:'처음으로 팀장님께 한 번에 통과됐습니다.',name:'박준서',role:'1기 · 마케터'},{quote:'글쓰기가 아니라 생각 정리법을 배운 느낌.',name:'이수빈',role:'1기 · 디자이너'}]},
 {type:'pricing',anchor:'price',bg:'alt',eyebrow:'수강료',title:'2기 수강 신청',plans:[
  {name:'영상 강의',price:'₩129,000',period:'',desc:'혼자 페이스대로',features:['영상 강의 12개 평생 소장','과제 템플릿 제공','수강생 커뮤니티'],cta:L('신청하기')},
  {name:'첨삭 패키지',price:'₩249,000',period:'',desc:'가장 많이 선택해요',features:['영상 강의 전부','1:1 첨삭 4회','라이브 Q&A 2회','수료증 발급'],cta:L('신청하기'),featured:true}]},
 {type:'faq',anchor:'faq',title:'자주 묻는 질문',items:[{q:'바쁜 직장인도 따라갈 수 있나요?',a:'주당 2~3시간이면 충분해요. 영상은 언제든 다시 볼 수 있어요.'},{q:'환불 규정이 어떻게 되나요?',a:'개강 전 전액, 1주차 내 70% 환불됩니다.'},{q:'세금계산서 발행이 되나요?',a:'회사 교육비로 신청하시는 경우 세금계산서를 발행해 드려요.'}]},
 {type:'cta',variant:'box',title:'12월 20일에 모집이 마감돼요',sub:'2기는 선착순 60명만 받습니다.',cta1:L('지금 신청하기','#price')},
 {type:'footer',brand:'글쓰기 클래스',text:'읽히는 글을 쓰는 4주',links:[L('문의하기'),L('이용약관'),L('환불 규정')],copy:'© 2026 Writing Class'}]}});

/* 9. 링크 인 바이오 */
T.push({id:'bio',name:'프로필 · 링크 모음',cat:'personal',desc:'SNS 프로필에 걸어두는 한 장짜리 링크 페이지',
site:{name:'링크 모음',title:'윤슬 — 링크 모음',desc:'일러스트레이터 윤슬의 링크 모음',
theme:{bg:'#ece7ff',fg:'#1f1538',acc:'#1f1538',accfg:'#ffffff',alt:'#e0d8ff',dark:'#1f1538',darkfg:'#ffffff',fh:'pretendard',fb:'pretendard',hw:800,ht:-0.03,r:18,pill:true,mw:1100,h1:60},
sections:[
 {type:'bio',avatar:'ph1',name:'윤슬',tags:'일러스트레이터 · 그림책 작가',bio:'반짝이는 작은 순간들을 그립니다.\n외주 · 협업 문의는 메일로 부탁드려요 ✉️',links:[L('🎨 새 그림책 「물비늘」 예약 판매'),L('📮 굿즈 스토어'),L('📺 그림 그리는 영상 모음'),L('✉️ 작업 의뢰하기'),L('📰 월간 뉴스레터 구독')],socials:[L('Instagram'),L('YouTube'),L('Behance'),L('Email')]},
 {type:'gallery',variant:'grid',cols:3,title:'최근 그림',ratio:'1/1',items:[{image:'ph4'},{image:'ph2'},{image:'ph1'}]},
 {type:'footer',brand:'윤슬',text:'',links:[],copy:'© 2026 Yunseul'}]}});

/* 10. 청첩장 · 초대장 */
T.push({id:'wedding',name:'모바일 청첩장 · 초대장',cat:'event',desc:'인사말, 사진, 예식 안내, 오시는 길을 담은 우아한 초대장',
site:{name:'민준 ♥ 서연',title:'민준 그리고 서연, 결혼합니다',desc:'2027년 5월 22일 토요일 오후 1시',
theme:{bg:'#fffdf8',fg:'#3d3933',acc:'#a07c5a',accfg:'#ffffff',alt:'#f6f0e7',dark:'#3d3933',darkfg:'#fffdf8',fh:'playfair',fb:'serif',hw:500,ht:-0.01,r:4,mw:960,h1:68},
sections:[
 {type:'hero',variant:'full',eyebrow:'WE ARE GETTING MARRIED',title:'민준 그리고 서연',sub:'2027년 5월 22일 토요일 오후 1시\n가든홀 웨딩, 2층 라벤더홀',cta1:L('참석 여부 알려주기','#rsvp'),cta2:L('오시는 길','#map'),image:'ph1'},
 {type:'statement',eyebrow:'초대합니다',text:'서로의 계절이 되어\n오래도록 함께 걷겠습니다.\n\n귀한 걸음 하시어\n축복해 주시면 감사하겠습니다.',by:'이창호 · 박미경 의 장남 민준\n최동훈 · 김선희 의 장녀 서연'},
 {type:'gallery',bg:'alt',variant:'masonry',cols:2,title:'우리의 순간들',items:[{image:'ph1'},{image:'ph3'},{image:'ph2'},{image:'ph5'},{image:'ph4'},{image:'ph6'}]},
 {type:'schedule',title:'예식 안내',items:[{time:'12:30',title:'하객 맞이',text:'1층 로비에서 신랑 신부가 함께 인사드려요.'},{time:'13:00',title:'예식',text:'2층 라벤더홀'},{time:'14:00',title:'피로연',text:'3층 연회장 · 뷔페'}]},
 {type:'contact',anchor:'map',bg:'alt',eyebrow:'LOCATION',title:'오시는 길',text:'예식장 건물 지하 주차장을 2시간 무료로 이용하실 수 있어요.',items:[{label:'장소',value:'가든홀 웨딩 2층 라벤더홀'},{label:'주소',value:'서울시 강남구 어느 대로 123'},{label:'지하철',value:'2호선 어느역 3번 출구 도보 5분'},{label:'버스',value:'간선 140, 지선 4412 정류장 하차'}],form:false,image:'ph5'},
 {type:'cta',anchor:'rsvp',variant:'band',title:'참석 여부를 알려주세요',sub:'식사 준비를 위해 5월 10일까지 회신 부탁드려요.',cta1:L('참석 회신하기'),cta2:L('마음 전하실 곳')},
 {type:'footer',brand:'민준 ♥ 서연',text:'함께해 주셔서 감사합니다.',links:[],copy:'2027. 05. 22'}]}});

/* 11. 제품 소개 (D2C) */
T.push({id:'product',name:'제품 판매 · 브랜드 스토어',cat:'biz',desc:'한 가지 제품을 깊이 있게 소개하는 D2C 브랜드 페이지',
site:{name:'그린룸',title:'그린룸 — 식물을 위한 세라믹 화분',desc:'물빠짐과 통기를 생각한 손으로 빚은 세라믹 화분',
theme:{bg:'#f2efe8',fg:'#1f241f',acc:'#2f4a3a',accfg:'#f2efe8',alt:'#e6e1d6',dark:'#1f241f',darkfg:'#f2efe8',fh:'serif',fb:'pretendard',hw:600,ht:-0.03,r:12,mw:1200,h1:74},
sections:[
 {type:'nav',brand:'greenroom',links:[L('제품','#product'),L('이야기'),L('후기','#reviews'),L('FAQ','#faq')],cta:L('구매하기','#buy')},
 {type:'hero',variant:'split',eyebrow:'NEW · 스톤 컬렉션',title:'식물이 오래\n머무는 집',sub:'유약을 바르지 않은 바닥과 이중 배수 구조로, 과습 걱정 없이 키울 수 있게 만들었어요. 하나하나 손으로 빚어 같은 모양이 없습니다.',cta1:L('₩38,000 · 구매하기','#buy'),cta2:L('사이즈 보기'),note:'5만 원 이상 무료 배송 · 30일 무료 교환',image:'ph2'},
 {type:'logos',title:'소개된 곳',items:['Living Mag','HOME&','the plant','Weekend','casa']},
 {type:'features',anchor:'product',variant:'plain',cols:3,title:'작은 차이가\n식물을 살립니다',items:[
  {icon:'leaf',title:'숨 쉬는 바닥',text:'유약 없는 바닥면이 흙 속 습기를 천천히 내보내요.'},
  {icon:'shield',title:'이중 배수 구조',text:'받침과 일체형으로 물이 넘치지 않아요.'},
  {icon:'heart',title:'손으로 빚은 형태',text:'경기도 이천 공방에서 하나씩 만듭니다.'}]},
 {type:'gallery',bg:'alt',variant:'grid',cols:4,title:'컬러 & 사이즈',sub:'세 가지 컬러, 세 가지 사이즈로 준비했어요.',ratio:'4/5',items:[{image:'ph1',title:'스톤 그레이',meta:'S · M · L'},{image:'ph2',title:'포레스트',meta:'S · M · L'},{image:'ph3',title:'샌드',meta:'S · M · L'},{image:'ph4',title:'세트 구성',meta:'3종 세트'}]},
 {type:'split',reverse:true,eyebrow:'Craft',title:'한 개를 만드는 데\n열흘이 걸려요',text:'반죽, 성형, 건조, 두 번의 가마 소성을 거칩니다. 시간이 오래 걸리는 만큼 오래 쓸 수 있는 화분이 됩니다.',bullets:['이천 공방 수작업','1,250도 고온 소성','1년 무상 파손 교환'],image:'ph6',ratio:'5/4'},
 {type:'testimonials',anchor:'reviews',bg:'alt',title:'★ 4.9 · 후기 2,310개',items:[{quote:'몬스테라 분갈이 후 처음으로 새 잎이 났어요.',name:'정하윤',role:'구매 인증'},{quote:'사진보다 실물이 훨씬 예뻐요. 질감이 좋아요.',name:'남궁준',role:'구매 인증'},{quote:'선물했더니 반응이 정말 좋았어요.',name:'오지민',role:'구매 인증'}]},
 {type:'pricing',anchor:'buy',title:'구매하기',plans:[{name:'싱글 화분',price:'₩38,000',period:'부터',desc:'S 사이즈 기준',features:['컬러 3종 중 선택','받침 일체형','무료 교환 30일'],cta:L('구매하기')},{name:'3종 세트',price:'₩98,000',period:'',desc:'S · M · L 한 번에',features:['컬러 자유 조합','선물 포장 무료','무료 배송'],cta:L('세트 구매하기'),featured:true}]},
 {type:'faq',anchor:'faq',bg:'alt',title:'자주 묻는 질문',items:[{q:'배송은 얼마나 걸리나요?',a:'주문 후 2~3일 안에 출고됩니다. 수작업 특성상 주문이 몰리면 조금 늦어질 수 있어요.'},{q:'실내 어디에 두면 좋나요?',a:'통기가 잘 되는 창가를 추천해요. 겨울철에는 받침의 물을 자주 비워주세요.'}]},
 {type:'footer',brand:'greenroom',text:'식물을 위한 세라믹 화분',links:[L('스토어'),L('B2B 문의'),L('이용약관'),L('개인정보처리방침')],copy:'© 2026 greenroom studio'}]}});

/* 12. 스테이 · 숙소 */
T.push({id:'stay',name:'스테이 · 숙소',cat:'place',desc:'감성 숙소, 펜션, 게스트하우스를 위한 사진 중심 페이지',
site:{name:'스테이 바람결',title:'스테이 바람결 — 제주 동쪽의 독채 스테이',desc:'제주 동쪽 바다 마을의 독채 스테이',
theme:{bg:'#f6f4ee',fg:'#262521',acc:'#262521',accfg:'#f6f4ee',alt:'#ebe7dd',dark:'#262521',darkfg:'#f6f4ee',fh:'gowun',fb:'pretendard',hw:700,ht:-0.02,r:2,mw:1200,h1:80},
sections:[
 {type:'nav',brand:'바람결',links:[L('스테이','#stay'),L('객실','#room'),L('편의시설'),L('위치','#location')],cta:L('예약하기','#location')},
 {type:'hero',variant:'full',eyebrow:'JEJU · EAST',title:'바람이 지나가는\n자리에 머물다',sub:'제주 동쪽 작은 바다 마을, 하루 한 팀만 머무는 독채 스테이.',cta1:L('예약 가능한 날짜 보기','#location'),cta2:null,image:'ph6'},
 {type:'statement',anchor:'stay',eyebrow:'STAY',text:'아무것도 하지 않아도 괜찮은 곳.\n창밖의 돌담과 귤밭, 그리고 바람 소리만으로\n하루가 충분히 채워집니다.',by:null},
 {type:'gallery',variant:'wide',cols:2,items:[{image:'ph1'},{image:'ph3'},{image:'ph2'}]},
 {type:'split',anchor:'room',bg:'alt',eyebrow:'ROOM',title:'안채와 별채',text:'60년 된 돌집을 고쳐 만든 안채와 바다가 보이는 별채로 이루어져 있어요. 최대 4인까지 머물 수 있습니다.',bullets:['침실 2 · 욕실 1 · 야외 자쿠지','기준 2인 / 최대 4인','체크인 16:00 · 체크아웃 11:00'],image:'ph4',ratio:'4/5'},
 {type:'features',variant:'plain',cols:4,title:'머무는 동안',items:[{icon:'fire',title:'불멍 화로',text:'장작 기본 제공'},{icon:'cup',title:'핸드드립 세트',text:'제주 로스터리 원두'},{icon:'wifi',title:'빠른 와이파이',text:'워케이션도 문제없어요'},{icon:'car',title:'전용 주차',text:'2대까지 가능'}]},
 {type:'contact',anchor:'location',bg:'dark',eyebrow:'LOCATION & BOOKING',title:'찾아오시는 길',text:'제주공항에서 차로 50분. 정확한 주소는 예약 확정 후 안내드려요.',items:[{label:'위치',value:'제주시 구좌읍 어느 바다 마을'},{label:'요금',value:'주중 ₩280,000 / 주말 ₩340,000\n(2인 기준, 1인 추가 ₩30,000)'},{label:'예약 문의',value:'stay.baramgyeol@example.com'}],form:false,image:'ph5'},
 {type:'footer',brand:'바람결',text:'제주 동쪽의 독채 스테이',links:[L('인스타그램'),L('환불 규정'),L('이용 안내')],copy:'© 2026 Stay Baramgyeol · 숙박업 신고번호 0000-00'}]}});

X.TEMPLATES=T;
X.CATS=[['all','전체'],['biz','비즈니스'],['personal','개인 · 포트폴리오'],['place','매장 · 공간'],['event','행사 · 초대'],['edu','교육']];
X.blankSite=function(){return {name:'새 웹사이트',title:'새 웹사이트',desc:'',
  theme:{bg:'#ffffff',fg:'#111114',acc:'#111114',accfg:'#ffffff',alt:'#f5f5f6',dark:'#111114',darkfg:'#ffffff',fh:'pretendard',fb:'pretendard',hw:750,ht:-0.035,r:14,mw:1160,h1:72},
  sections:['nav','hero','footer'].map(t=>Object.assign({type:t},JSON.parse(JSON.stringify(X.DEF[t]))))}};
})();
