// 레퍼런스 검색 화면: 검색창 + 필터 + 정렬 + 결과(메이슨리) + 더 보기
import { ChevronDown, RotateCcw, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Masonry } from '../components/RefCard';
import { Chip, Empty, PLATFORM_COLOR } from '../components/ui';
import { CATEGORIES, MEDIA_LABEL, PLATFORMS, SUGGESTIONS, TRENDING, type Category, type MediaType, type Platform } from '../data';
import { go } from '../router';
import { matchReason, search, type Filters, type Period, type Scope, type Sort } from '../search';

const PAGE = 24;

const SORTS: { id: Sort; label: string }[] = [
  { id: 'relevance', label: '관련도순' },
  { id: 'recent', label: '최신순' },
  { id: 'longest', label: '오래 게재된 순' },
  { id: 'popular', label: '인기순' },
];
const PERIODS: { id: Period; label: string }[] = [
  { id: 'all', label: '전체 기간' },
  { id: '7', label: '최근 7일' },
  { id: '30', label: '최근 30일' },
  { id: '90', label: '최근 90일' },
];
const SCOPES: { id: Scope; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'ad', label: '광고' },
  { id: 'organic', label: '오가닉 콘텐츠' },
];

const list = <T extends string>(s: string | null) => (s ? (s.split(',') as T[]) : []);

export function fromParams(p: URLSearchParams): Filters {
  return {
    q: p.get('q') ?? '',
    scope: (p.get('scope') as Scope) ?? 'all',
    platforms: list<Platform>(p.get('pf')),
    media: list<MediaType>(p.get('media')),
    status: (p.get('status') as Filters['status']) ?? 'all',
    period: (p.get('period') as Period) ?? 'all',
    categories: list<Category>(p.get('cat')),
    sort: (p.get('sort') as Sort) ?? 'relevance',
  };
}

function toParams(f: Filters) {
  return {
    q: f.q || undefined,
    scope: f.scope !== 'all' ? f.scope : undefined,
    pf: f.platforms.join(',') || undefined,
    media: f.media.join(',') || undefined,
    status: f.status !== 'all' ? f.status : undefined,
    period: f.period !== 'all' ? f.period : undefined,
    cat: f.categories.join(',') || undefined,
    sort: f.sort !== 'relevance' ? f.sort : undefined,
  };
}

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export function SearchView({ params }: { params: URLSearchParams }) {
  const f = fromParams(params);
  const [text, setText] = useState(f.q);
  const [focus, setFocus] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => setText(f.q), [f.q]);
  useEffect(() => setLimit(PAGE), [params.toString()]);

  const set = (patch: Partial<Filters>, replace = true) => go('search', toParams({ ...f, ...patch }), replace);
  const submit = (q: string) => {
    setFocus(false);
    input.current?.blur();
    set({ q: q.trim() }, false);
  };

  const results = useMemo(() => search(f), [params.toString()]);
  const reasons = useMemo(() => Object.fromEntries(results.map(({ ref }) => [ref.id, matchReason(ref, f.q)])), [results]);
  const shown = results.slice(0, limit).map((x) => x.ref);

  const activeCount =
    f.platforms.length + f.media.length + f.categories.length + (f.status !== 'all' ? 1 : 0) + (f.period !== 'all' ? 1 : 0);

  const suggestions = text.trim()
    ? [...new Set([...Object.values(TRENDING).flat(), ...SUGGESTIONS])].filter((s) => s.replace(/\s/g, '').includes(text.replace(/\s/g, ''))).slice(0, 6)
    : SUGGESTIONS;

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-8">
      {/* 검색창 */}
      <div className="relative mx-auto max-w-3xl">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            submit(text);
          }}
          className={`flex items-center gap-2 rounded-2xl border-2 bg-white px-4 py-3 shadow-sm transition ${focus ? 'border-brand' : 'border-line'}`}
        >
          <Search className="size-5 shrink-0 text-ink-3" />
          <input
            ref={input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => setTimeout(() => setFocus(false), 150)}
            placeholder="찾고 싶은 장면, 문구, 분위기를 문장으로 적어보세요"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-3"
            aria-label="레퍼런스 검색"
          />
          {text && (
            <button type="button" onClick={() => (setText(''), submit(''))} className="text-ink-3 hover:text-ink" aria-label="검색어 지우기">
              <X className="size-5" />
            </button>
          )}
          <button type="submit" className="btn-primary hidden px-5 py-2 text-[14px] sm:inline-flex">
            검색
          </button>
        </form>
        {focus && suggestions.length > 0 && (
          <div className="absolute inset-x-0 top-full z-20 mt-2 rounded-xl border border-line bg-white p-2 shadow-xl">
            <p className="px-2 py-1 text-[12px] font-semibold text-ink-3">{text.trim() ? '추천 검색어' : '이런 검색은 어때요?'}</p>
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => (setText(s), submit(s))}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[14px] text-ink hover:bg-canvas"
              >
                <Sparkles className="size-4 text-brand" />
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 범위 탭 + 플랫폼 */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <div className="mr-2 flex rounded-xl bg-canvas p-1">
          {SCOPES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => set({ scope: s.id })}
              className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold transition ${f.scope === s.id ? 'bg-white text-ink shadow-sm' : 'text-ink-3 hover:text-ink'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {PLATFORMS.map((p) => (
            <Chip key={p} active={f.platforms.includes(p)} onClick={() => set({ platforms: toggle(f.platforms, p) })}>
              <span className="size-3 rounded-[3px]" style={{ background: PLATFORM_COLOR[p] }} />
              {p}
            </Chip>
          ))}
        </div>
      </div>

      {/* 상세 필터 */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[13px] font-semibold text-ink hover:border-ink-3"
        >
          <SlidersHorizontal className="size-4" />
          필터{activeCount > 0 && <span className="rounded-full bg-brand px-1.5 text-[11px] text-white">{activeCount}</span>}
          <ChevronDown className={`size-4 transition ${showFilters ? 'rotate-180' : ''}`} />
        </button>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={() => set({ platforms: [], media: [], categories: [], status: 'all', period: 'all' })}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-3 hover:text-ink"
          >
            <RotateCcw className="size-3.5" />
            초기화
          </button>
        )}
        <label className="ml-auto inline-flex items-center gap-2 text-[13px] text-ink-2">
          <span className="sr-only">정렬</span>
          <select
            value={f.sort}
            onChange={(e) => set({ sort: e.target.value as Sort })}
            className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-[13px] font-medium text-ink outline-none focus:border-brand"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {showFilters && (
        <div className="mt-3 grid gap-4 rounded-2xl border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
          <FilterGroup title="형식">
            {(Object.keys(MEDIA_LABEL) as MediaType[]).map((m) => (
              <Chip key={m} active={f.media.includes(m)} onClick={() => set({ media: toggle(f.media, m) })}>
                {MEDIA_LABEL[m]}
              </Chip>
            ))}
          </FilterGroup>
          <FilterGroup title="게재 상태 (광고)">
            {(
              [
                ['all', '전체'],
                ['active', '게재 중'],
                ['ended', '종료'],
              ] as const
            ).map(([id, label]) => (
              <Chip key={id} active={f.status === id} onClick={() => set({ status: id })}>
                {label}
              </Chip>
            ))}
          </FilterGroup>
          <FilterGroup title="기간 (시작일 기준)">
            {PERIODS.map((p) => (
              <Chip key={p.id} active={f.period === p.id} onClick={() => set({ period: p.id })}>
                {p.label}
              </Chip>
            ))}
          </FilterGroup>
          <FilterGroup title="업종">
            {CATEGORIES.map((c) => (
              <Chip key={c} active={f.categories.includes(c)} onClick={() => set({ categories: toggle(f.categories, c) })}>
                {c}
              </Chip>
            ))}
          </FilterGroup>
        </div>
      )}

      {/* 결과 */}
      <div className="mb-4 mt-6 flex items-baseline justify-between">
        <p className="text-[14px] text-ink-2">
          {f.q ? (
            <>
              <b className="text-ink">‘{f.q}’</b> 검색 결과 <b className="text-ink">{results.length}</b>개
            </>
          ) : (
            <>
              전체 레퍼런스 <b className="text-ink">{results.length}</b>개
            </>
          )}
        </p>
        {f.q && <p className="hidden text-[12px] text-ink-3 sm:block">비슷한 뜻의 표현까지 찾아요</p>}
      </div>

      {results.length === 0 ? (
        <Empty title="조건에 맞는 레퍼런스가 없어요" desc="검색어를 바꾸거나 필터를 줄여보세요.">
          <div className="flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.slice(0, 4).map((s) => (
              <Chip key={s} onClick={() => go('search', { q: s })}>
                {s}
              </Chip>
            ))}
          </div>
        </Empty>
      ) : (
        <>
          <Masonry items={shown} reasons={reasons} />
          {limit < results.length && (
            <div className="mt-6 text-center">
              <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn-soft px-6 py-2.5">
                더 보기 ({results.length - limit}개 남음)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[12px] font-semibold text-ink-3">{title}</legend>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </fieldset>
  );
}

