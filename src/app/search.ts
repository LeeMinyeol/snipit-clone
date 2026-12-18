// ─────────────────────────────────────────────────────────────
// 검색 로직 (샘플용). 실제 서비스에서는 서버의 벡터 검색 API로 바꾸면 됩니다.
// 여기서는 키워드·동의어 매칭 점수로 "의미 검색" 흉내를 냅니다.
// ─────────────────────────────────────────────────────────────
import { brandById, REFS, TODAY, type Category, type MediaType, type Platform, type Ref } from './data';

export type Period = 'all' | '7' | '30' | '90';
export type Sort = 'relevance' | 'recent' | 'longest' | 'popular';
export type Scope = 'all' | 'ad' | 'organic';

export type Filters = {
  q: string;
  scope: Scope;
  platforms: Platform[];
  media: MediaType[];
  status: 'all' | 'active' | 'ended';
  period: Period;
  categories: Category[];
  sort: Sort;
};

export const DEFAULT_FILTERS: Filters = {
  q: '',
  scope: 'all',
  platforms: [],
  media: [],
  status: 'all',
  period: 'all',
  categories: [],
  sort: 'relevance',
};

// 비슷한 뜻의 단어를 묶어 둡니다. 임베딩 검색이 하는 일을 흉내 낸 것입니다.
const SYNONYMS: string[][] = [
  ['수분', '보습', '촉촉', '건조', '물광'],
  ['광채', '윤기', '물광', '글로우', '톤업'],
  ['할인', '세일', '시즌오프', '프로모션', '쿠폰', '1+1', '무료배송'],
  ['선물', '기프트', '선물세트', '연말', '크리스마스'],
  ['마감', '마감임박', '오늘만', '한정', '한정수량', '타이머'],
  ['다이어트', '단백질', '홈트', '운동', '건강'],
  ['숙면', '수면', '잠', '침구', '마그네슘', '허브티'],
  ['신제품', '출시', '리뉴얼', '재입고', '런칭'],
  ['인플루언서', '후기', '리뷰', '추천', '추천템', '테스트'],
  ['겨울', '아우터', '코트', '패딩', '니트'],
  ['인테리어', '조명', '무드등', '수납', '정리'],
];

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, '');

function expand(token: string): string[] {
  const t = norm(token);
  const out = new Set([t]);
  for (const group of SYNONYMS) {
    if (group.some((w) => t.includes(norm(w)) || norm(w).includes(t))) group.forEach((w) => out.add(norm(w)));
  }
  return [...out];
}

function haystack(r: Ref) {
  const b = brandById(r.brandId);
  return {
    strong: norm([r.headline, ...r.tags, b.name].join(' ')),
    weak: norm([r.body, r.cta ?? '', ...(r.scenes ?? []), ...(r.transcript ?? []).map((x) => x.text)].join(' ')),
  };
}

export function score(r: Ref, q: string): number {
  const tokens = q.split(/\s+/).filter(Boolean);
  if (!tokens.length) return 1;
  const h = haystack(r);
  let total = 0;
  for (const tok of tokens) {
    let best = 0;
    for (const [i, w] of expand(tok).entries()) {
      const direct = i === 0 ? 1 : 0.6;
      if (h.strong.includes(w)) best = Math.max(best, 3 * direct);
      else if (h.weak.includes(w)) best = Math.max(best, 1.5 * direct);
    }
    total += best;
  }
  return total;
}

const daysAgo = (date: string) => (TODAY.getTime() - new Date(date.replaceAll('.', '-')).getTime()) / 86400000;
const popularity = (r: Ref) => (r.isAd ? r.days * 120 : (r.likes ?? 0) + (r.views ?? 0) / 20);

export function search(f: Filters, pool: Ref[] = REFS): { ref: Ref; score: number }[] {
  const rows = pool
    .map((ref) => ({ ref, score: score(ref, f.q) }))
    .filter(({ ref, score }) => {
      if (f.q.trim() && score <= 0) return false;
      if (f.scope === 'ad' && !ref.isAd) return false;
      if (f.scope === 'organic' && ref.isAd) return false;
      if (f.platforms.length && !f.platforms.includes(ref.platform)) return false;
      if (f.media.length && !f.media.includes(ref.media)) return false;
      if (f.status !== 'all' && ref.status !== f.status) return false;
      if (f.categories.length && !f.categories.includes(ref.category)) return false;
      if (f.period !== 'all' && daysAgo(ref.start) > Number(f.period)) return false;
      return true;
    });

  const by: Record<Sort, (a: (typeof rows)[0], b: (typeof rows)[0]) => number> = {
    relevance: (a, b) => b.score - a.score || popularity(b.ref) - popularity(a.ref),
    recent: (a, b) => daysAgo(a.ref.start) - daysAgo(b.ref.start),
    longest: (a, b) => b.ref.days - a.ref.days,
    popular: (a, b) => popularity(b.ref) - popularity(a.ref),
  };
  return rows.sort(by[f.sort]);
}

/** 비슷한 레퍼런스: 같은 카테고리 + 태그 겹침 + 같은 매체 */
export function similar(r: Ref, n = 8): Ref[] {
  return REFS.filter((x) => x.id !== r.id)
    .map((x) => {
      const overlap = x.tags.filter((t) => r.tags.includes(t)).length;
      const s = overlap * 2 + (x.category === r.category ? 2 : 0) + (x.media === r.media ? 1 : 0) + (x.headline === r.headline ? 3 : 0);
      return { x, s };
    })
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map(({ x }) => x);
}

/** 검색어가 어디에 걸렸는지 보여주기 위한 근거 텍스트 */
export function matchReason(r: Ref, q: string): string | null {
  const tokens = q.split(/\s+/).filter(Boolean);
  if (!tokens.length) return null;
  const words = tokens.flatMap(expand);
  const hit = (s: string) => words.some((w) => norm(s).includes(w));
  const line = r.transcript?.find((x) => hit(x.text));
  if (line) return `대사 ${line.t} · “${line.text}”`;
  const scene = r.scenes?.find(hit);
  if (scene && r.media === 'video') return `장면 · ${scene}`;
  const tag = r.tags.find(hit);
  if (tag) return `#${tag}`;
  return null;
}
