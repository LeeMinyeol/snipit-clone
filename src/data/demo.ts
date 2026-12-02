// 목업에 쓰이는 가상의 샘플 데이터입니다. 실제 브랜드가 아닙니다.
// 실제 이미지를 쓰려면 image 에 경로를 넣으세요 (예: '/demo/1.webp').

export type DemoCard = {
  platform: 'Instagram' | 'Meta 광고' | 'YouTube' | 'TikTok' | 'Google';
  brand: string;
  handle: string;
  date: string;
  likes?: string;
  comments?: string;
  /** 자리표시 이미지 그라데이션 */
  tone: [string, string];
  /** 자리표시 이미지 위 문구 */
  caption: string;
  ratio: 'square' | 'portrait' | 'tall';
  image?: string;
};

export const DEMO_CARDS: DemoCard[] = [
  { platform: 'Instagram', brand: '모이스트랩', handle: '@moistlab', date: '2026.10.22', likes: '312', comments: '18', tone: ['#f6e9df', '#e8cdb9'], caption: '72시간 수분 지속', ratio: 'portrait' },
  { platform: 'Meta 광고', brand: '아쿠아베일', handle: '@aquaveil', date: '2026.11.03', tone: ['#2d8fd5', '#7cc7f2'], caption: '미스트 한 번에 맑은 결', ratio: 'portrait' },
  { platform: 'Instagram', brand: '데일리글로우', handle: '@dailyglow', date: '2026.09.14', likes: '1.2K', comments: '46', tone: ['#eaf3fb', '#cfe2f5'], caption: '수분 에센스 68%', ratio: 'portrait' },
  { platform: 'TikTok', brand: '선데이스킨', handle: '@sundayskin', date: '2026.08.30', likes: '8.4K', comments: '210', tone: ['#fde4e1', '#f7b9b0'], caption: '바르는 순간 톤업', ratio: 'tall' },
  { platform: 'YouTube', brand: '그린노트', handle: '@greennote', date: '2026.07.11', likes: '540', comments: '32', tone: ['#e3f1e4', '#a9d4ad'], caption: '민감 피부 4주 테스트', ratio: 'square' },
  { platform: 'Google', brand: '루미에르', handle: 'lumiere.co.kr', date: '2026.10.02', tone: ['#efe9fb', '#cbbcf0'], caption: '첫 구매 30% 할인', ratio: 'square' },
  { platform: 'Instagram', brand: '퓨어리프', handle: '@pureleaf', date: '2026.06.21', likes: '96', comments: '7', tone: ['#fff4d6', '#f6d98a'], caption: '비타민 앰플 리뉴얼', ratio: 'portrait' },
  { platform: 'Meta 광고', brand: '오브제홈', handle: '@objethome', date: '2026.11.18', tone: ['#ede7df', '#cbbba6'], caption: '오늘만 무료 배송', ratio: 'square' },
  { platform: 'TikTok', brand: '핏앤밀', handle: '@fitnmeal', date: '2026.05.09', likes: '23K', comments: '880', tone: ['#e0f4f2', '#8fd3cb'], caption: '단백질 20g 간편식', ratio: 'tall' },
];

export const PLATFORMS = ['Meta 광고', 'Instagram', 'Google', 'YouTube', 'TikTok'] as const;
