// 앱 셸: 왼쪽 메뉴(데스크톱) / 아래 탭(모바일) + 화면 전환 + 상세 모달 + 토스트
import { Building2, FolderHeart, Search, TrendingUp } from 'lucide-react';
import { SITE } from '../config';
import { DetailModal } from './components/DetailModal';
import { refById } from './data';
import { href, useRoute } from './router';
import { StoreProvider, useStore } from './store';
import { BoardDetail, BoardsView } from './views/BoardsView';
import { BrandDetail, BrandsView } from './views/BrandsView';
import { SearchView } from './views/SearchView';
import { TrendsView } from './views/TrendsView';

const NAV = [
  { id: 'search', label: '레퍼런스 검색', short: '검색', icon: Search, match: ['search'] },
  { id: 'trends', label: '트렌드', short: '트렌드', icon: TrendingUp, match: ['trends'] },
  { id: 'brands', label: '브랜드 아카이브', short: '브랜드', icon: Building2, match: ['brands', 'brand'] },
  { id: 'boards', label: '내 보드', short: '보드', icon: FolderHeart, match: ['boards', 'board'] },
];

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}

function Shell() {
  const { path, params } = useRoute();
  const { boards, toastMsg } = useStore();
  const [page, id] = path;
  const open = params.get('ref');
  const openRef = open ? refById(open) : undefined;

  let view;
  if (page === 'trends') view = <TrendsView />;
  else if (page === 'brands') view = <BrandsView />;
  else if (page === 'brand') view = <BrandDetail key={id} id={id} />;
  else if (page === 'boards') view = <BoardsView />;
  else if (page === 'board') view = <BoardDetail key={id} id={id} />;
  else view = <SearchView params={params} />;

  return (
    <div className="min-h-dvh bg-canvas">
      {/* 데스크톱 사이드바 */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-white px-3 py-4 lg:flex">
        <a href="/" className="flex items-center gap-1.5 px-2 text-ink" aria-label={`${SITE.name} 홈`}>
          <LogoMark />
          <span className="text-[20px] font-extrabold tracking-[-0.02em]">{SITE.wordmark}</span>
        </a>
        <nav className="mt-6 space-y-0.5" aria-label="앱 메뉴">
          {NAV.map((n) => {
            const on = n.match.includes(page);
            return (
              <a
                key={n.id}
                href={href(n.id)}
                aria-current={on ? 'page' : undefined}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] font-semibold transition ${on ? 'bg-brand-soft text-brand' : 'text-ink-2 hover:bg-canvas hover:text-ink'}`}
              >
                <n.icon className="size-[18px]" />
                {n.label}
              </a>
            );
          })}
        </nav>
        <p className="mt-6 px-3 text-[12px] font-semibold text-ink-3">보드</p>
        <div className="mt-1 min-h-0 flex-1 space-y-0.5 overflow-y-auto">
          {boards.map((b) => (
            <a
              key={b.id}
              href={href(`board/${b.id}`)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] ${page === 'board' && id === b.id ? 'bg-canvas font-semibold text-ink' : 'text-ink-2 hover:bg-canvas'}`}
            >
              <span>{b.emoji}</span>
              <span className="flex-1 truncate">{b.name}</span>
              <span className="text-[11px] text-ink-3">{b.refIds.length}</span>
            </a>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-canvas p-3 text-[12px] leading-relaxed text-ink-2">
          샘플 데이터로 동작하는 화면이에요. 브랜드와 광고는 모두 가상입니다.
        </div>
      </aside>

      {/* 모바일 상단 바 */}
      <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-line bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        <a href="/" className="flex items-center gap-1.5 text-ink" aria-label={`${SITE.name} 홈`}>
          <LogoMark />
          <span className="text-[18px] font-extrabold">{SITE.wordmark}</span>
        </a>
      </header>

      <main className="pb-16 lg:ml-60 lg:pb-0">{view}</main>

      {/* 모바일 하단 탭 */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-white lg:hidden" aria-label="앱 메뉴">
        {NAV.map((n) => {
          const on = n.match.includes(page);
          return (
            <a key={n.id} href={href(n.id)} aria-current={on ? 'page' : undefined} className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${on ? 'text-brand' : 'text-ink-3'}`}>
              <n.icon className="size-5" />
              {n.short}
            </a>
          );
        })}
      </nav>

      {openRef && <DetailModal r={openRef} />}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex justify-center lg:bottom-8">
        {toastMsg && <div className="rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-white shadow-lg">{toastMsg}</div>}
      </div>
    </div>
  );
}

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true">
      <defs>
        <linearGradient id="app-logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b7cff" />
          <stop offset="1" stopColor="var(--color-brand)" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="10.5" fill="none" stroke="url(#app-logo-g)" strokeWidth="5.5" />
    </svg>
  );
}
