import { Eye, Heart, Sparkles } from 'lucide-react';
import { brandById, compact, type Ref } from '../data';
import { openRef } from '../router';
import { SaveMenu } from './SaveMenu';
import { BrandAvatar, PlatformBadge, StatusDot, Thumb } from './ui';

export function RefCard({ r, reason }: { r: Ref; reason?: string | null }) {
  const b = brandById(r.brandId);
  return (
    <article className="group mb-4 break-inside-avoid overflow-hidden rounded-xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <BrandAvatar brandId={r.brandId} size={26} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-ink">{b.name}</p>
          <p className="truncate text-[11px] text-ink-3">{r.isAd ? '광고' : '오가닉'} · {r.start}</p>
        </div>
        <PlatformBadge platform={r.platform} />
      </div>
      <button type="button" onClick={() => openRef(r.id)} className="block w-full text-left" aria-label={`${b.name} ${r.headline} 상세 보기`}>
        <Thumb r={r} />
      </button>
      <div className="space-y-2 px-3 py-2.5">
        <p className="line-clamp-2 text-[13px] leading-snug text-ink-2">{r.body}</p>
        {reason && (
          <p className="flex items-start gap-1 rounded-md bg-brand-soft px-2 py-1.5 text-[12px] leading-snug text-brand">
            <Sparkles className="mt-0.5 size-3 shrink-0" />
            <span className="line-clamp-2">{reason}</span>
          </p>
        )}
        <div className="flex items-center justify-between gap-2">
          {r.isAd ? (
            <StatusDot r={r} />
          ) : (
            <span className="inline-flex items-center gap-2.5 text-[12px] text-ink-3">
              <span className="inline-flex items-center gap-1">
                <Heart className="size-3" />
                {compact(r.likes)}
              </span>
              {r.views !== undefined && (
                <span className="inline-flex items-center gap-1">
                  <Eye className="size-3" />
                  {compact(r.views)}
                </span>
              )}
            </span>
          )}
          <SaveMenu refId={r.id} />
        </div>
      </div>
    </article>
  );
}

export function Masonry({ items, reasons }: { items: Ref[]; reasons?: Record<string, string | null> }) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5">
      {items.map((r) => (
        <RefCard key={r.id} r={r} reason={reasons?.[r.id]} />
      ))}
    </div>
  );
}
