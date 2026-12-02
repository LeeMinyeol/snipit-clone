// ─────────────────────────────────────────────────────────────
// 사이트 전체 설정. 브랜드명·링크·회사 정보는 여기만 바꾸면 됩니다.
// 색상과 폰트는 src/styles/global.css 의 @theme 블록에서 바꿉니다.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  /** 서비스 이름 (한글). 히어로·본문 문구에 들어갑니다. */
  name: '브랜드명',
  /** 로고 워드마크 (영문) */
  wordmark: 'BRAND',
  title: '브랜드명 | 광고 레퍼런스 탐색·분석·저장',
  description:
    '여러 SNS의 광고와 콘텐츠를 한 번에 검색하고, 브랜드 전략을 분석하고, 보드에 모아 팀과 공유하세요.',
  /** 서비스(앱) 주소. 히어로 목업의 주소창에 표시됩니다. */
  appUrl: 'app.example.com/search',
  ctaHref: '#start',
  contactHref: '#contact',
  userCount: '10,000+',
};

export type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; desc?: string; href: string }[];
};

export const NAV: NavItem[] = [
  {
    label: '기능',
    children: [
      { label: '레퍼런스 탐색', desc: '여러 SNS의 광고·콘텐츠를 한 번에 검색', href: '#discover' },
      { label: '브랜드 아카이브', desc: '관심 브랜드의 광고를 매일 자동으로 수집·분석', href: '#analyze' },
      { label: '레퍼런스 보드', desc: '찾은 레퍼런스를 저장하고 팀과 공유', href: '#build' },
      { label: '확장 기능', desc: '크롬 확장 프로그램, API 연동', href: '#' },
    ],
  },
  {
    label: '레퍼런스',
    children: [
      { label: '업종별 레퍼런스', href: '#' },
      { label: '영상 레퍼런스', href: '#' },
      { label: '브랜드별 레퍼런스', href: '#' },
      { label: '상품별 광고 레퍼런스', href: '#' },
    ],
  },
  { label: '요금제', href: '#' },
  {
    label: '리소스',
    children: [
      { label: '서비스 소개서', desc: '모든 기능을 자세히 살펴보세요', href: '#' },
      { label: '블로그', desc: '업데이트와 활용 팁', href: '#' },
      { label: '매뉴얼', desc: '기능별 사용법 안내', href: '#' },
      { label: 'FAQ', desc: '자주 묻는 질문', href: '#' },
    ],
  },
];

export const FOOTER = {
  columns: [
    { title: '기능', links: ['레퍼런스 탐색', '브랜드 아카이브', '레퍼런스 보드', '확장 기능'] },
    { title: '레퍼런스', links: ['업종별 레퍼런스', '영상 레퍼런스', '브랜드별 레퍼런스', '상품별 광고'] },
    { title: '요금제', links: ['요금제 안내', '팀 플랜 문의'] },
    { title: '리소스', links: ['서비스 소개서', '블로그', '매뉴얼', 'FAQ'] },
  ],
  legal: ['이용약관', '개인정보처리방침'],
  // TODO: 실제 회사 정보로 바꾸세요.
  company: [
    '(주)회사명 | 대표 : 홍길동 | 사업자등록번호 : 000-00-00000 | 통신판매업신고번호 : 0000-서울-0000',
    '주소 : 서울특별시 OO구 OO로 00 | 이메일 : hello@example.com | 전화 : 02-000-0000',
  ],
  copyright: `© ${new Date().getFullYear()} Company Inc. All rights reserved.`,
};
