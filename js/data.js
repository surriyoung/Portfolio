/* 프로젝트 데이터 — 리스트·뷰 공통 */
/* year: '2026' | '2025' | '2023-2024' / pub·design·webapp·app: 작업 범위 / ing: 진행 중 (비밀번호 잠금)
   ── 뷰 페이지용 (선택) ──
   sub: 홈 카드 부제 / cat·cb·cf: 카테고리 칩 / type: 구분 / desc: 한 줄 소개 / url: 사이트 링크
   sw: 대표 컬러 / designPoints·webappPoints: 설명 (있는 것만 노출)
   퍼블리싱 설명은 자동 — 2023~2024는 LEGACY_PUB, 빌더 작업은 BUILDER_PUB, 나머지는 PUB_BASE / 앱은 APP_BASE 면 퍼블리싱 기본 항목(PUB_BASE) 노출 — 공통 뼈대로 작업한 사이트만
   platform: 그누보드 · 아임웹 · 퍼스트몰 · Flutter (직접 코딩은 비워둠)
   pages: [{ name: '메인', src: 'img/xxx.webp', w: 1440, h: 3000 }, { name: '서브 - 회사소개', ... }] */
const PROJECTS = [
  /* 2026 */
  { id: 'klhausol', title: '케이엘하우솔', year: '2026', pub: true, design: true, webapp: false, app: false, scope: '', platform: '', note: '', ing: true, role: '', thumb: 'img/web-klhausol-th.webp',
    pages: [
      { name: '메인', src: 'img/web-klhausol.webp', w: 1440, h: 7089 },
      { name: '서브 - 인사말', src: 'img/web-klhausol-sub1.webp', w: 1440, h: 4307 }
    ],
    type: '제조 기업 홈페이지' },
  { id: 'sparkland', title: '스파크랜드', year: '2026', pub: true, design: true, webapp: true, app: false, scope: '', platform: '', note: '', ing: true, role: '', thumb: 'img/web-sparkland-a-th.webp',
    pages: [
      { name: '메인 A안', src: 'img/web-sparkland-a.webp', w: 1440, h: 4706 },
      { name: '메인 B안', src: 'img/web-sparkland-b.webp', w: 1440, h: 4851 }
    ],
    type: '복합 놀이시설',
    webappPoints: ['Flutter 웹앱 제작', '토스페이먼츠 결제 연동', 'NFC 태그 기능'] },
  { id: 'chimhyang', title: '침향협회', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: true, role: '', thumb: 'img/web-chimhyang-th.webp',
    pages: [{ name: '메인', src: 'img/web-chimhyang.webp', w: 1440, h: 5196 }],
    url: 'https://chimhyang.webpreme.net/',
    type: '협회 홈페이지' },
  { id: 'dbitron', title: '디비트론', year: '2026', pub: true, design: true, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '', thumb: 'img/web-dbtron-th.webp',
    sub: 'RF·마이크로파 솔루션 기업', cat: '기업', cb: '#E4F1FF', cf: '#0B1A33', type: '기업 홈페이지', desc: '방산·항공우주 RF 부품 기업의 홈페이지로, 기술 기업다운 무드를 목표로 했습니다.', sw: ['#0B1A33', '#2F6BFF', '#FFFFFF'],
    designPoints: ['다크 네이비 기반의 테크니컬 무드', '이미지–텍스트 교차 지그재그 레이아웃으로 강점 3가지 전달', '5대 사업 영역을 가로 패널로 한눈에 비교'],
    webappPoints: [],
    pages: [
      { name: '메인', src: 'img/web-dbtron.webp', w: 1440, h: 6419 },
      { name: '서브 - About Us', src: 'img/web-dbtron-sub1.webp', w: 1440, h: 3773 }
    ],
    url: 'https://dbtron.co.kr/' },
  { id: 'ktda', title: '한국교통장애인협회', year: '2026', pub: false, design: true, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '', thumb: 'img/web-ktda-th.webp',
    sub: '공공 협회 홈페이지 리뉴얼', cat: '기관 · 협회', cb: '#E8EEFB', cf: '#0F2557', type: '기관 홈페이지 리뉴얼', desc: '공지·교육·영상·웹진 등 콘텐츠가 많은 협회 사이트를 한 페이지에서 탐색할 수 있게 정리했습니다.', sw: ['#0F2557', '#2B5BD7', '#F3F6FB'],
    designPoints: ['많은 콘텐츠를 탭과 카드 단위로 묶어 스캔하기 쉽게 구성', '네이비 톤으로 공공기관다운 신뢰감 표현', '주요 수치를 통계 섹션에서 크게 강조'],
    pages: [{ name: '메인', src: 'img/web-ktda.webp', w: 1440, h: 7371 }] },
  { id: 'haeumlee', title: '해움리', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '', thumb: 'img/web-haeumlee-th.webp',
    pages: [{ name: '메인', src: 'img/web-haeumlee.webp', w: 1440, h: 3222 }],
    url: 'https://haeumlee.com/',
    type: '의류 쇼핑몰' },
  { id: 'nonprofit', title: '비영리단체', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '', thumb: 'img/web-nonprofit-th.webp',
    pages: [{ name: '메인', src: 'img/web-nonprofit.webp', w: 1440, h: 3105 }],
    url: 'https://futureforafricanchildren.org/',
    type: '비영리단체 홈페이지 (영문)' },
  { id: 'carncook', title: '카앤쿡', year: '2026', pub: true, design: false, webapp: true, app: false, scope: '공홈 · 웹앱 · 관리자 · 직원용 · 작업자용', platform: '', note: '', ing: true, role: '', thumb: 'img/web-carncook-th.webp',
    pages: [{ name: '메인', src: 'img/web-carncook.webp', w: 1440, h: 4528 }],
    url: 'https://carncook.webpreme.net/',
    type: '카케어 브랜드',
    webappPoints: ['Flutter 웹앱 제작', '토스페이먼츠 결제 연동'] },
  { id: 'massage', title: '동남아마사지', year: '2026', pub: true, design: true, webapp: false, app: false, scope: '홈페이지 · 관리자', platform: '', note: '퍼블 완료 후 리디자인 → 퍼블 재진행', ing: true, role: '', thumb: 'img/web-massage-th.webp',
    sub: '해외 마사지샵 예약 플랫폼', cat: '예약 플랫폼', cb: '#E3F2EF', cf: '#1F6B5E', type: '플랫폼 메인', desc: '동남아 여행 전 마사지샵을 한국에서 미리 예약하는 플랫폼의 메인 페이지입니다.', sw: ['#1F6B5E', '#FFFFFF', '#222222'],
    designPoints: ['검색창 중심 히어로로 “지역 → 매장” 탐색 흐름 설계', '국가·도시 필터와 매장 카드 리스트를 한 화면에 배치', '후기·FAQ 섹션으로 예약 전 신뢰 요소 보강'],
    pages: [
      { name: '메인', src: 'img/web-massage.webp', w: 1440, h: 3509 },
      { name: '서브 - 국가별', src: 'img/web-massage-sub1.webp', w: 1440, h: 3098 }
    ],
    url: 'https://globalmsg.webpreme.net/' },
  { id: 'pluck', title: 'Pluck', year: '2026', pub: false, design: true, webapp: false, app: false, scope: '', platform: '', note: '', ing: true, role: '', thumb: 'img/web-pluck-th.webp',
    sub: '과일 쇼핑몰 · 공동구매', cat: '이커머스', cb: '#F8EEF1', cf: '#5B1E3A', type: '쇼핑몰 메인', desc: '제철 과일 판매와 인플루언서 공동구매를 함께 운영하는 쇼핑몰 메인 페이지입니다.', sw: ['#5B1E3A', '#FFB347', '#F8EEF1'],
    designPoints: ['일반 상품 카드와 공동구매 카드를 배경색으로 나눠 정보 위계 구분', '시즌 이벤트 배너와 브랜드 스토리 섹션으로 감성 소구', '고객센터·FAQ 퀵메뉴를 카드형으로 정리'],
    pages: [{ name: '메인', src: 'img/web-pluck.webp', w: 1440, h: 3505 }] },
  { id: 'sdflex', title: '에스디플렉스', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '', thumb: '' },
  { id: 'hansrealty', title: 'HANS REALTY', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: 'img/web-hansrealty-th.webp',
    pages: [{ name: '메인', src: 'img/web-hansrealty.webp', w: 1440, h: 2985 }],
    url: 'https://hansre.com/',
    type: '부동산 홈페이지 (영문)' },
  { id: 'siteeasy', title: '사이트이지', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '홈페이지 · 관리자 템플릿', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '',
    type: '홈페이지 제작 서비스' },
  { id: 'gbsa', title: '경상북도경제진흥원', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '홈페이지 · 관리자', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: 'img/web-gbsa-th.webp',
    pages: [{ name: '메인', src: 'img/web-gbsa.webp', w: 1440, h: 2618 }],
    url: 'https://korlogistics.gepa.kr/',
    type: '지원사업 신청 사이트' },
  { id: 'jkcar', title: 'JK car', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '', thumb: '' },
  { id: 'liz', title: '대치동리즈집현전원격학원', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '홈페이지 · 관리자(총관리자 · 강사 · 학부모 · 학생)', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '',
    type: '온라인 학원' },
  { id: 'gtkorea', title: 'GT KOREA(마컴)', year: '2026', pub: true, design: false, webapp: true, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '',
    webappPoints: ['웹사이트를 Flutter로 감싸 웹앱으로 제작', '토스페이먼츠 결제 연동', '위치 권한 요청·처리'],
    type: '마사지 예약 사이트' },
  { id: 'ktda-gb', title: '한국교통장애인협회경북협회', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '',
    type: '협회 홈페이지' },
  { id: 'webpreme-b', title: '웹프림 리뉴얼 B', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '', thumb: '',
    type: '회사 홈페이지' },
  { id: 'jhauto', title: 'JHauto 솔루션', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'labella', title: 'HOTEL LABELLA', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '',
    type: '호텔 홈페이지' },
  { id: 'stayera', title: '스테이에라', year: '2026', pub: true, design: false, webapp: true, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '',
    type: '홈스테이 커뮤니티',
    webappPoints: ['웹사이트를 Flutter로 감싸 웹앱으로 제작'] },
  { id: 'refit', title: '리핏의원', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '',
    type: '병원 홈페이지' },
  { id: 'poppop', title: '팝팝마켓', year: '2026', pub: true, design: true, webapp: false, app: false, scope: '', platform: '퍼스트몰', note: '외주', ing: false, role: '디자인 100% · 퍼블리싱 100%', thumb: '', url: 'https://poppopmarket.com',
    type: '쇼핑몰' },
  { id: 'jinbike', title: '진바이크', year: '2026', pub: true, design: false, webapp: false, app: false, scope: '', platform: '아임웹', note: '외주', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'goodsen', title: 'Goodsen', year: '2026', pub: true, design: true, webapp: false, app: false, scope: '', platform: '아임웹', note: '외주', ing: false, role: '디자인 100% · 퍼블리싱 100%', thumb: '' },

  /* 2025 */
  { id: 'dunamis', title: 'dunamismusic', year: '2025', pub: true, design: false, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'directfarm', title: '다이렉트팜', year: '2025', pub: true, design: true, webapp: true, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '디자인 100% · 퍼블리싱 100%', thumb: '',
    type: '쇼핑몰',
    webappPoints: ['Flutter 웹앱 제작', '토스페이먼츠 결제 연동'] },
  { id: 'freeresell', title: '프리리셀아이티', year: '2025', pub: true, design: false, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'royalens', title: '로얄엔스', year: '2025', pub: true, design: false, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'makreme', title: 'MAKREME', year: '2025', pub: true, design: true, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '', thumb: '' },
  { id: 'bridalmay', title: '브리달메이', year: '2025', pub: true, design: true, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '디자인 100% · 퍼블리싱 100%', thumb: '' },
  { id: 'webpreme-panel', title: '웹프림 사내패널', year: '2025', pub: true, design: true, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '디자인 100% · 퍼블리싱 100%', thumb: '',
    type: '사내 관리 패널' },
  { id: 'webpreme', title: '웹프림', year: '2025', pub: true, design: true, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '디자인 50% · 퍼블리싱 100%', thumb: '',
    type: '회사 홈페이지' },
  { id: 'yr-clinic', title: '영롱한한의원', year: '2025', pub: true, design: true, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '디자인 100% · 퍼블리싱 100%', thumb: '',
    type: '한의원 홈페이지' },
  { id: 'yr-marketing', title: '영롱한마케팅', year: '2025', pub: true, design: true, webapp: false, app: false, scope: '', platform: '그누보드', note: '', ing: false, role: '디자인 100% · 퍼블리싱 100%', thumb: '',
    type: '회사 홈페이지' },

  /* 2023-2024 */
  { id: 'dgtech-alumni', title: '대구공업고등학교 총동문회', year: '2023-2024', pub: false, design: false, webapp: false, app: true, scope: '', platform: 'Flutter', note: '', ing: false, role: '개발 50%', thumb: '' },
  { id: 'altrans', title: '알번역', year: '2023-2024', pub: false, design: false, webapp: false, app: true, scope: '', platform: 'Flutter', note: '', ing: false, role: '개발 50%', thumb: '' },
  { id: 'dgarchi-app', title: '대구광역시건축사회 (앱)', year: '2023-2024', pub: false, design: false, webapp: false, app: true, scope: '', platform: 'Flutter', note: '', ing: false, role: '개발 30%', thumb: '' },
  { id: 'gamtan', title: '감탄챌린지', year: '2023-2024', pub: false, design: false, webapp: false, app: true, scope: '', platform: 'Flutter', note: '', ing: false, role: '개발 50%', thumb: '' },
  { id: 'ceo100', title: '100년기업 차세대 CEO 과정', year: '2023-2024', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'cheonggu', title: '청구고등학교 총동창회', year: '2023-2024', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'rotary3700', title: '로타리 3700지구', year: '2023-2024', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'kidan', title: 'KIDAN건축사', year: '2023-2024', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 70%', thumb: '' },
  { id: 'mda', title: '주식회사 MDA', year: '2023-2024', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 70%', thumb: '' },
  { id: 'dgist', title: '대구경북과학기술원 포털', year: '2023-2024', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 100%', thumb: '' },
  { id: 'dgarchi-web', title: '대구광역시건축사회 (웹)', year: '2023-2024', pub: true, design: false, webapp: false, app: false, scope: '', platform: '', note: '', ing: false, role: '퍼블리싱 50%', thumb: '' }
];

/* 진행 중 프로젝트 잠금 — 휴대폰 번호 뒷자리 4자리 (해시값만 저장) */
const LOCK_KEY = '66ef316c';

/* 퍼블리싱 설명 — 빌더 없이 작업한 퍼블리싱 공통 */
const PUB_BASE = ['공통 뼈대 · 데이터 분리 구조', '섹션 기준 선택자 · 디자인 토큰', '접근성 · SEO 기본 세팅'];

/* 퍼블리싱 설명 — 2023~2024 (당시 작업 방식) */
const LEGACY_PUB = ['공통 클래스로 버튼 · 타이포 등 공통 디자인 통일', '웹표준을 지킨 시맨틱 HTML 마크업', 'CSS · jQuery · JavaScript로 인터랙션 구현'];

/* 앱 설명 — Flutter 앱 공통 */
const APP_BASE = ['공통 위젯으로 화면 구성 요소 재사용', 'REST API 연동 및 응답 데이터 모델 처리', 'API 응답 상태 · 데이터에 따라 화면을 나눠 출력'];

/* 퍼블리싱 설명 — 빌더별 */
const BUILDER_PUB = {
  '그누보드': ['그누보드 테마 · 스킨 커스터마이징', '게시판 · 회원 페이지 디자인 적용', '반응형 레이아웃 퍼블리싱'],
  '아임웹': ['아임웹 디자인 모드 · 섹션 구성', '코드 위젯으로 CSS · JS 커스텀', '반응형 레이아웃 적용'],
  '퍼스트몰': ['퍼스트몰 스킨 HTML · CSS 수정', '상품 · 주문 페이지 디자인 적용', '반응형 레이아웃 적용']
};

/* 홈 Selected Work에 노출할 작업 (순서대로) */
const FEATURED = ['dbitron', 'massage', 'ktda', 'pluck'];

/* 시기 탭 */
const YEARS = [
  { key: '2026', label: '2026' },
  { key: '2025', label: '2025' },
  { key: '2023-2024', label: '2023–2024' }
];

/* 역할 필터 — html의 '' 부분은 <em>으로 강조 */
const FILTERS = [
  { key: 'all', html: '전체', test: () => true },
  { key: 'pub', html: '퍼블리싱<em>만</em> 했어요', test: p => p.pub && !p.design && !p.webapp && !p.app },
  { key: 'design', html: '디자인<em>도</em> 했어요', test: p => p.design },
  { key: 'webapp', html: '웹앱<em>도</em> 만들었어요', test: p => p.webapp },
  { key: 'app', html: '앱<em>을</em> 만들었어요', test: p => p.app }
];
