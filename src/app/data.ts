// ─────────────────────────────────────────────────────────────
// 앱 화면용 샘플 데이터 (가상의 브랜드와 광고입니다)
// 실제 서비스에서는 이 파일 대신 API 응답을 쓰면 됩니다.
// 같은 결과가 나오도록 고정된 시드로 생성합니다.
// ─────────────────────────────────────────────────────────────

export type Platform = 'Meta 광고' | 'Instagram' | 'Google' | 'YouTube' | 'TikTok';
export type MediaType = 'image' | 'video' | 'carousel';
export type Status = 'active' | 'ended';
export type Category = '뷰티' | '패션' | '식품' | '리빙' | '헬스';

export const PLATFORMS: Platform[] = ['Meta 광고', 'Instagram', 'Google', 'YouTube', 'TikTok'];
export const CATEGORIES: Category[] = ['뷰티', '패션', '식품', '리빙', '헬스'];
export const MEDIA_LABEL: Record<MediaType, string> = { image: '이미지', video: '영상', carousel: '캐러셀' };
export const AD_PLATFORMS: Platform[] = ['Meta 광고', 'Google'];

/** 데이터 기준일 */
export const TODAY = new Date('2026-12-02T00:00:00+09:00');

export type Brand = {
  id: string;
  name: string;
  handle: string;
  category: Category;
  color: string;
  followers: string;
};

export type Ref = {
  id: string;
  brandId: string;
  category: Category;
  platform: Platform;
  isAd: boolean;
  media: MediaType;
  slides: number;
  duration?: number;
  status: Status;
  start: string;
  end?: string;
  days: number;
  headline: string;
  body: string;
  cta?: string;
  landing?: string;
  tags: string[];
  transcript?: { t: string; text: string }[];
  scenes?: string[];
  likes?: number;
  comments?: number;
  views?: number;
  tone: [string, string];
  ratio: 'square' | 'portrait' | 'tall' | 'wide';
};

export const BRANDS: Brand[] = [
  { id: 'moistlab', name: '모이스트랩', handle: '@moistlab', category: '뷰티', color: '#e8cdb9', followers: '12.4만' },
  { id: 'aquaveil', name: '아쿠아베일', handle: '@aquaveil', category: '뷰티', color: '#7cc7f2', followers: '8.1만' },
  { id: 'dailyglow', name: '데일리글로우', handle: '@dailyglow', category: '뷰티', color: '#cfe2f5', followers: '21.7만' },
  { id: 'sundayskin', name: '선데이스킨', handle: '@sundayskin', category: '뷰티', color: '#f7b9b0', followers: '5.3만' },
  { id: 'pureleaf', name: '퓨어리프', handle: '@pureleaf', category: '뷰티', color: '#f6d98a', followers: '3.9만' },
  { id: 'moodnco', name: '무드앤코', handle: '@moodnco', category: '패션', color: '#d9c7e8', followers: '15.2만' },
  { id: 'urbanfit', name: '어반핏', handle: '@urbanfit', category: '패션', color: '#b7c3d0', followers: '9.8만' },
  { id: 'linenday', name: '린넨데이', handle: '@linenday', category: '패션', color: '#e6dccb', followers: '4.4만' },
  { id: 'fitnmeal', name: '핏앤밀', handle: '@fitnmeal', category: '식품', color: '#8fd3cb', followers: '18.6만' },
  { id: 'granola', name: '그래놀라하우스', handle: '@granolahouse', category: '식품', color: '#f2c38b', followers: '6.7만' },
  { id: 'todaytea', name: '오늘의차', handle: '@todaytea', category: '식품', color: '#bcd9a7', followers: '2.8만' },
  { id: 'objethome', name: '오브제홈', handle: '@objethome', category: '리빙', color: '#cbbba6', followers: '11.3만' },
  { id: 'cozyroom', name: '코지룸', handle: '@cozyroom', category: '리빙', color: '#e9c9b5', followers: '7.5만' },
  { id: 'bodylab', name: '바디랩', handle: '@bodylab', category: '헬스', color: '#a9c6f0', followers: '13.9만' },
  { id: 'sleepwell', name: '슬립웰', handle: '@sleepwell', category: '헬스', color: '#b9b4e6', followers: '4.1만' },
];

export const brandById = (id: string) => BRANDS.find((b) => b.id === id)!;

// ── 카테고리별 문구 재료 ──
type Copy = { headline: string; body: string; tags: string[]; scene: string; line: string };
const COPY: Record<Category, Copy[]> = {
  뷰티: [
    { headline: '72시간 수분 지속', body: '건조한 겨울에도 하루 종일 촉촉하게. 피부 장벽까지 채우는 수분 크림.', tags: ['수분', '보습', '크림', '피부장벽', '겨울'], scene: '세안 후 크림을 손등에 바르는 클로즈업', line: '아침에 바르면 밤까지 촉촉해요' },
    { headline: '미스트 한 번에 맑은 결', body: '메이크업 위에도 가볍게. 미세한 입자로 수분 광채를 더하세요.', tags: ['미스트', '수분', '광채', '메이크업'], scene: '햇살 아래 얼굴에 미스트를 뿌리는 장면', line: '한 번 뿌리면 바로 광채가 올라와요' },
    { headline: '수분 에센스 68%', body: '첫 단계에 바르는 고농축 에센스. 2주 만에 피부결 개선을 느껴보세요.', tags: ['에센스', '수분', '피부결', '고농축'], scene: '에센스가 떨어지는 슬로모션', line: '2주 만에 피부결이 달라졌어요' },
    { headline: '바르는 순간 톤업', body: '백탁 없이 자연스러운 톤업 선크림. SPF50+ PA++++.', tags: ['선크림', '톤업', '자외선', '데일리'], scene: '야외에서 선크림을 바르고 웃는 모델', line: '백탁 없이 자연스럽게 톤업돼요' },
    { headline: '비타민 앰플 리뉴얼', body: '칙칙한 피부에 비타민 C 15%. 리뉴얼 기념 1+1.', tags: ['비타민', '앰플', '미백', '리뉴얼', '1+1'], scene: '오렌지 슬라이스와 앰플이 나란히 놓인 정물', line: '리뉴얼 기념으로 하나 더 드려요' },
    { headline: '민감 피부 4주 테스트', body: '피부과 테스트 완료. 자극 없이 진정되는 시카 크림.', tags: ['진정', '시카', '민감피부', '테스트'], scene: '실험실 가운을 입은 연구원이 결과를 설명', line: '4주 동안 직접 테스트해봤어요' },
    { headline: '연말 선물 세트 출시', body: '소중한 사람에게 건네는 스킨케어 3종 세트. 한정 패키지.', tags: ['선물세트', '연말', '한정판', '기프트'], scene: '리본으로 포장된 선물 상자를 여는 손', line: '올해 선물은 이걸로 정했어요' },
  ],
  패션: [
    { headline: '겨울 아우터 시즌 오프', body: '울 코트부터 패딩까지 최대 50% 할인. 이번 주말까지.', tags: ['아우터', '코트', '패딩', '할인', '겨울'], scene: '눈 내리는 거리를 걷는 모델', line: '이번 주말까지만 50% 할인해요' },
    { headline: '데일리 니트 컬렉션', body: '부드러운 캐시미어 블렌드. 어떤 하의에도 잘 어울리는 7가지 컬러.', tags: ['니트', '캐시미어', '데일리룩', '컬러'], scene: '여러 색 니트를 차례로 갈아입는 컷 전환', line: '컬러별로 다 사고 싶어지는 니트' },
    { headline: '출근룩 고민 끝', body: '구김 없는 셋업 한 벌로 일주일 코디 완성.', tags: ['셋업', '출근룩', '오피스룩', '코디'], scene: '사무실에서 셋업을 입고 걸어가는 장면', line: '셋업 하나로 일주일 코디 끝' },
    { headline: '린넨 셔츠 재입고', body: '품절됐던 그 셔츠가 돌아왔어요. 사이즈별 한정 수량.', tags: ['셔츠', '린넨', '재입고', '한정수량'], scene: '바람에 흔들리는 린넨 셔츠', line: '기다리던 그 셔츠, 다시 들어왔어요' },
  ],
  식품: [
    { headline: '단백질 20g 간편식', body: '전자레인지 2분이면 완성. 바쁜 아침을 위한 고단백 한 끼.', tags: ['단백질', '간편식', '다이어트', '아침'], scene: '전자레인지에서 꺼낸 도시락을 여는 장면', line: '2분이면 단백질 한 끼 완성' },
    { headline: '수제 그래놀라 정기배송', body: '매주 갓 구운 그래놀라를 문 앞까지. 첫 달 30% 할인.', tags: ['그래놀라', '정기배송', '아침식사', '할인'], scene: '요거트 위에 그래놀라를 뿌리는 탑뷰', line: '매주 갓 구운 그래놀라가 와요' },
    { headline: '하루 한 잔 루틴', body: '카페인 없이 따뜻하게. 잠들기 전 마시는 허브티.', tags: ['허브티', '디카페인', '루틴', '숙면'], scene: '김이 나는 찻잔을 두 손으로 감싸는 장면', line: '자기 전에 한 잔, 제 루틴이에요' },
    { headline: '오늘만 무료 배송', body: '전 상품 무료 배송. 밤 12시까지 주문하세요.', tags: ['무료배송', '마감임박', '프로모션'], scene: '타이머 숫자가 줄어드는 그래픽', line: '오늘 밤 12시까지 무료 배송이에요' },
  ],
  리빙: [
    { headline: '공간을 바꾸는 조명 하나', body: '따뜻한 3단계 밝기. 침실 분위기를 바꾸는 무드등.', tags: ['조명', '무드등', '인테리어', '침실'], scene: '어두운 방에 조명이 켜지는 순간', line: '조명 하나로 방 분위기가 달라졌어요' },
    { headline: '호텔 침구 그대로', body: '400수 순면 침구 세트. 집에서 누리는 호텔 컨디션.', tags: ['침구', '호텔', '순면', '숙면'], scene: '하얀 침구 위로 몸을 던지는 슬로모션', line: '호텔에서 자는 것 같아요' },
    { headline: '정리 수납 꿀팁', body: '좁은 원룸도 넓게 쓰는 수납 박스 활용법.', tags: ['수납', '정리', '원룸', '꿀팁'], scene: '어지러운 선반이 정리되는 비포 애프터', line: '좁은 방도 이렇게 넓어져요' },
  ],
  헬스: [
    { headline: '홈트 30일 챌린지', body: '하루 15분, 매트 하나로 시작하는 전신 운동.', tags: ['홈트', '챌린지', '운동', '다이어트'], scene: '거실 매트 위에서 스쿼트하는 모델', line: '하루 15분이면 충분해요' },
    { headline: '숙면을 위한 마그네슘', body: '깊은 잠을 돕는 마그네슘 영양제. 첫 구매 1+1.', tags: ['영양제', '숙면', '마그네슘', '1+1'], scene: '침대 옆 협탁에 놓인 영양제 병', line: '요즘 아침에 개운하게 일어나요' },
    { headline: '러닝화 착화감 비교', body: '쿠셔닝 vs 반발력, 직접 10km 뛰어보고 골랐어요.', tags: ['러닝', '러닝화', '리뷰', '비교'], scene: '새벽 강변을 달리는 러너의 발 클로즈업', line: '직접 10km 뛰어보고 골랐어요' },
  ],
};

const TONES: [string, string][] = [
  ['#f6e9df', '#e8cdb9'], ['#2d8fd5', '#7cc7f2'], ['#eaf3fb', '#cfe2f5'], ['#fde4e1', '#f7b9b0'],
  ['#e3f1e4', '#a9d4ad'], ['#efe9fb', '#cbbcf0'], ['#fff4d6', '#f6d98a'], ['#ede7df', '#cbbba6'],
  ['#e0f4f2', '#8fd3cb'], ['#fbe7d3', '#f2c38b'], ['#e7eef6', '#b7c3d0'], ['#f3eefc', '#b9b4e6'],
];
const CTAS = ['지금 구매하기', '더 알아보기', '자세히 보기', '쿠폰 받기', '신청하기'];

// 고정 시드 난수
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const fmt = (d: Date) => d.toISOString().slice(0, 10).replaceAll('-', '.');
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

function build(): Ref[] {
  const r = rng(20261202);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const out: Ref[] = [];
  let n = 0;
  for (const brand of BRANDS) {
    const copies = COPY[brand.category];
    const count = 5 + Math.floor(r() * 4);
    for (let i = 0; i < count; i++) {
      const c = copies[(i + n) % copies.length];
      const platform = pick(PLATFORMS);
      const isAd = AD_PLATFORMS.includes(platform);
      const media: MediaType =
        platform === 'TikTok' || platform === 'YouTube' ? 'video' : platform === 'Google' ? 'image' : pick<MediaType>(['image', 'video', 'carousel']);
      const startOffset = 5 + Math.floor(r() * 300);
      const startD = addDays(TODAY, -startOffset);
      const ended = r() < 0.45;
      const days = ended ? Math.max(3, Math.floor(r() * startOffset)) : startOffset;
      const endD = ended ? addDays(startD, days) : undefined;
      const big = r();
      out.push({
        id: `r${String(++n).padStart(3, '0')}`,
        brandId: brand.id,
        category: brand.category,
        platform,
        isAd,
        media,
        slides: media === 'carousel' ? 3 + Math.floor(r() * 4) : 1,
        duration: media === 'video' ? 8 + Math.floor(r() * 50) : undefined,
        status: ended ? 'ended' : 'active',
        start: fmt(startD),
        end: endD ? fmt(endD) : undefined,
        days,
        headline: c.headline,
        body: c.body,
        cta: isAd ? pick(CTAS) : undefined,
        landing: isAd ? `${brand.id}.co.kr/event` : undefined,
        tags: [...c.tags, brand.category],
        transcript:
          media === 'video'
            ? [
                { t: '00:00', text: c.line },
                { t: '00:04', text: c.body.split('. ')[0] + '.' },
                { t: '00:09', text: `${brand.name}에서 지금 만나보세요.` },
              ]
            : undefined,
        scenes: media === 'video' ? [c.scene, '제품 패키지 클로즈업', '로고와 함께 마무리'] : [c.scene],
        likes: isAd ? undefined : Math.floor(big * big * 30000),
        comments: isAd ? undefined : Math.floor(big * big * 900),
        views: media === 'video' && !isAd ? Math.floor(big * 400000) : undefined,
        tone: pick(TONES),
        ratio: media === 'video' ? (platform === 'YouTube' ? 'wide' : 'tall') : pick(['square', 'portrait', 'portrait'] as const),
      });
    }
  }
  return out;
}

export const REFS: Ref[] = build();
export const refById = (id: string) => REFS.find((x) => x.id === id);

export const TRENDING: Record<Category, string[]> = {
  뷰티: ['수분 크림', '톤업 선크림', '연말 선물세트', '시카 진정', '비타민 앰플'],
  패션: ['시즌 오프', '캐시미어 니트', '출근 셋업', '재입고'],
  식품: ['단백질 간편식', '정기배송', '디카페인', '무료 배송'],
  리빙: ['무드등', '호텔 침구', '원룸 수납'],
  헬스: ['홈트 챌린지', '마그네슘', '러닝화 리뷰'],
};

export const SUGGESTIONS = ['연말 선물 세트', '수분 광채 피부', '인플루언서 추천템', '마감 임박', '신제품 출시', '1+1 프로모션'];

export const compact = (n?: number) =>
  n === undefined ? '' : n >= 10000 ? `${(n / 10000).toFixed(n >= 100000 ? 0 : 1)}만` : n >= 1000 ? `${(n / 1000).toFixed(1)}천` : String(n);
