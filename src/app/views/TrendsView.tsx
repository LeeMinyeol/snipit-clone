// 트렌드 화면: 업종별 인기 키워드 + 오래 게재 중인 광고 + 새로 시작한 광고 + 반응 좋은 콘텐츠
import { Clock, Flame, Rocket, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { Chip, PlatformBadge, Thumb } from '../components/ui';
import { brandById, CATEGORIES, compact, REFS, TRENDING, type Category, type Ref } from '../data';
import { href, openRef } from '../router';

export function TrendsView() {
  const [cat, setCat] = useState<Category | 'all'>('all');
  const pool = cat === 'all' ? REFS : REFS.filter((r) => r.category === cat);
  const longest = pool.filter((r) => r.isAd && r.status === 'active').sort((a, b) => b.days - a.days).slice(0, 6);
  const fresh = pool.filter((r) => r.isAd && r.status === 'active').sort((a, b) => a.days - b.days).slice(0, 6);
  const popular = pool.filter((r) => !r.isAd).sort((a, b) => (b.likes ?? 0) - (a.likes ?? 0)).slice(0, 6);
  const keywords = cat === 'all' ? CATEGORIES.flatMap((c) => TRENDING[c].slice(0, 2)) : TRENDING[cat];

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-8">
      <h1 className="text-2xl font-extrabold text-ink">트렌드</h1>
      <p className="mt-1 text-[14px] text-ink-2">지금 많이 집행되고 반응 좋은 레퍼런스를 업종별로 모았어요.</p>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        <Chip active={cat === 'all'} onClick={() => setCat('all')}>
          전체
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
            {c}
          </Chip>
        ))}
      </div>

      <section className="mt-6 rounded-2xl border border-line bg-white p-5">
        <h2 className="flex items-center gap-2 font-bold text-ink">
          <TrendingUp className="size-5 text-brand" />
          급상승 키워드
        </h2>
        <ol className="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {keywords.map((k, i) => (
            <li key={k}>
              <a href={href('search', { q: k })} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-canvas">
                <span className={`w-5 text-center font-extrabold ${i < 3 ? 'text-brand' : 'text-ink-3'}`}>{i + 1}</span>
                <span className="text-[14px] font-medium text-ink">{k}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <Row icon={<Clock className="size-5 text-amber-500" />} title="오래 게재 중인 광고" desc="오래 돌리는 광고는 성과가 좋을 가능성이 높아요" items={longest} meta={(r) => `${r.days}일째 게재 중`} />
      <Row icon={<Rocket className="size-5 text-emerald-500" />} title="새로 시작한 광고" desc="최근 시작된 캠페인" items={fresh} meta={(r) => `${r.start} 시작`} />
      <Row icon={<Flame className="size-5 text-rose-500" />} title="반응 좋은 오가닉 콘텐츠" desc="좋아요가 많은 게시물" items={popular} meta={(r) => `좋아요 ${compact(r.likes)}`} />
    </div>
  );
}

function Row({ icon, title, desc, items, meta }: { icon: React.ReactNode; title: string; desc: string; items: Ref[]; meta: (r: Ref) => string }) {
  if (!items.length) return null;
  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 font-bold text-ink">
        {icon}
        {title}
      </h2>
      <p className="mt-0.5 text-[13px] text-ink-3">{desc}</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((r) => (
          <button key={r.id} type="button" onClick={() => openRef(r.id)} className="overflow-hidden rounded-xl border border-line bg-white text-left transition hover:-translate-y-0.5 hover:shadow-md">
            <Thumb r={r} ratio="aspect-[4/5]" />
            <div className="space-y-1 p-2.5">
              <p className="truncate text-[13px] font-semibold text-ink">{brandById(r.brandId).name}</p>
              <PlatformBadge platform={r.platform} />
              <p className="text-[12px] text-ink-3">{meta(r)}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
