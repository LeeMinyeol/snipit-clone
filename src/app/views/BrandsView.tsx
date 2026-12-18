// 브랜드 아카이브: 브랜드 목록 + 브랜드 상세(지표, 플랫폼 비중, 월별 집행, 전체 레퍼런스)
import { ArrowLeft, Search } from 'lucide-react';
import { useState } from 'react';
import { Masonry } from '../components/RefCard';
import { BrandAvatar, Chip, Empty, PLATFORM_COLOR } from '../components/ui';
import { BRANDS, CATEGORIES, PLATFORMS, REFS, TODAY, type Category, type Platform } from '../data';
import { href } from '../router';

const refsOf = (id: string) => REFS.filter((r) => r.brandId === id);

export function BrandsView() {
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [q, setQ] = useState('');
  const list = BRANDS.filter((b) => (cat === 'all' || b.category === cat) && (b.name + b.handle).includes(q.trim()));

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-8">
      <h1 className="text-2xl font-extrabold text-ink">브랜드 아카이브</h1>
      <p className="mt-1 text-[14px] text-ink-2">브랜드별로 광고와 콘텐츠를 모아 보고, 집행 흐름을 분석해요.</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <label className="flex w-full items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 sm:w-64">
          <Search className="size-4 text-ink-3" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="브랜드 검색" className="min-w-0 flex-1 text-[14px] outline-none" />
        </label>
        <Chip active={cat === 'all'} onClick={() => setCat('all')}>
          전체
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
            {c}
          </Chip>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="mt-6">
          <Empty title="찾는 브랜드가 없어요" desc="실제 서비스에서는 여기서 새 브랜드 추적을 요청할 수 있어요." />
        </div>
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => {
            const rs = refsOf(b.id);
            const active = rs.filter((r) => r.isAd && r.status === 'active').length;
            return (
              <a key={b.id} href={href(`brand/${b.id}`)} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md">
                <BrandAvatar brandId={b.id} size={48} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-ink">{b.name}</p>
                  <p className="truncate text-[12px] text-ink-3">
                    {b.handle} · {b.category}
                  </p>
                  <p className="mt-1 text-[12px] text-ink-2">
                    레퍼런스 {rs.length} · <span className="text-emerald-600">게재 중 광고 {active}</span>
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function BrandDetail({ id }: { id: string }) {
  const b = BRANDS.find((x) => x.id === id);
  const [pf, setPf] = useState<Platform | 'all'>('all');
  if (!b)
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Empty title="브랜드를 찾을 수 없어요">
          <a href={href('brands')} className="btn-soft px-5 py-2">
            브랜드 목록으로
          </a>
        </Empty>
      </div>
    );

  const rs = refsOf(b.id);
  const ads = rs.filter((r) => r.isAd);
  const active = ads.filter((r) => r.status === 'active');
  const avgDays = ads.length ? Math.round(ads.reduce((s, r) => s + r.days, 0) / ads.length) : 0;
  const byPf = PLATFORMS.map((p) => ({ p, n: rs.filter((r) => r.platform === p).length })).filter((x) => x.n > 0);
  const top = [...byPf].sort((a, c) => c.n - a.n)[0];

  // 최근 6개월 시작 건수
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(TODAY.getFullYear(), TODAY.getMonth() - 5 + i, 1);
    const key = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
    return { label: `${d.getMonth() + 1}월`, n: rs.filter((r) => r.start.startsWith(key)).length };
  });
  const maxN = Math.max(1, ...months.map((m) => m.n));
  const shown = pf === 'all' ? rs : rs.filter((r) => r.platform === pf);

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-8">
      <a href={href('brands')} className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-3 hover:text-ink">
        <ArrowLeft className="size-4" />
        브랜드 아카이브
      </a>
      <div className="mt-4 flex items-center gap-4">
        <BrandAvatar brandId={b.id} size={64} />
        <div>
          <h1 className="text-2xl font-extrabold text-ink">{b.name}</h1>
          <p className="text-[13px] text-ink-3">
            {b.handle} · {b.category} · 팔로워 {b.followers}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ['전체 레퍼런스', `${rs.length}개`],
          ['게재 중 광고', `${active.length}개`],
          ['광고 평균 게재일', `${avgDays}일`],
          ['주력 플랫폼', top?.p ?? '-'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-[12px] text-ink-3">{k}</p>
            <p className="mt-1 text-xl font-extrabold text-ink">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-[14px] font-bold text-ink">플랫폼 비중</h2>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full">
            {byPf.map(({ p, n }) => (
              <div key={p} style={{ width: `${(n / rs.length) * 100}%`, background: PLATFORM_COLOR[p] }} title={`${p} ${n}`} />
            ))}
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
            {byPf.map(({ p, n }) => (
              <li key={p} className="inline-flex items-center gap-1.5 text-[12px] text-ink-2">
                <span className="size-2.5 rounded-sm" style={{ background: PLATFORM_COLOR[p] }} />
                {p} <b className="text-ink">{Math.round((n / rs.length) * 100)}%</b>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-[14px] font-bold text-ink">월별 신규 집행</h2>
          <div className="mt-4 flex h-28 items-end gap-3">
            {months.map((m) => (
              <div key={m.label} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-[11px] font-semibold text-ink-2">{m.n}</span>
                <div className="w-full rounded-t-md bg-brand" style={{ height: `${(m.n / maxN) * 72 + 4}px`, opacity: m.n ? 1 : 0.15 }} />
                <span className="text-[11px] text-ink-3">{m.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mb-4 mt-8 flex flex-wrap items-center gap-2">
        <h2 className="mr-2 font-bold text-ink">전체 레퍼런스</h2>
        <Chip active={pf === 'all'} onClick={() => setPf('all')}>
          전체 {rs.length}
        </Chip>
        {byPf.map(({ p, n }) => (
          <Chip key={p} active={pf === p} onClick={() => setPf(p)}>
            {p} {n}
          </Chip>
        ))}
      </div>
      <Masonry items={shown} />
    </div>
  );
}
