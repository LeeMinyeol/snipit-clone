import { Layers, Play } from 'lucide-react';
import type { ReactNode } from 'react';
import { brandById, type Platform, type Ref } from '../data';

export const PLATFORM_COLOR: Record<Platform, string> = {
  Instagram: 'linear-gradient(135deg,#feda75,#fa7e1e 30%,#d62976 60%,#962fbf 85%)',
  'Meta 광고': '#0866ff',
  YouTube: '#ff0033',
  TikTok: '#111111',
  Google: 'conic-gradient(#ea4335 0 25%,#fbbc05 0 50%,#34a853 0 75%,#4285f4 0)',
};

export function PlatformBadge({ platform, className = '' }: { platform: Platform; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-1.5 py-1 text-[11px] font-medium leading-none text-ink ${className}`}>
      <span className="size-3 rounded-[3px]" style={{ background: PLATFORM_COLOR[platform] }} />
      {platform}
    </span>
  );
}

export function BrandAvatar({ brandId, size = 28 }: { brandId: string; size?: number }) {
  const b = brandById(brandId);
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-full font-bold text-ink/70"
      style={{ width: size, height: size, background: b.color, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      {b.name.slice(0, 1)}
    </span>
  );
}

const RATIO: Record<Ref['ratio'], string> = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  tall: 'aspect-[9/14]',
  wide: 'aspect-video',
};

export const fmtDur = (s?: number) => (s === undefined ? '' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`);

/** 실제 이미지 대신 쓰는 썸네일. 서비스에서는 <img src={ref.thumbUrl}>로 바꾸면 됩니다. */
export function Thumb({ r, slide = 0, ratio, big = false, mini = false }: { r: Ref; slide?: number; ratio?: string; big?: boolean; mini?: boolean }) {
  const [a, b] = r.tone;
  const angle = 135 + slide * 40;
  return (
    <div
      className={`relative w-full overflow-hidden ${ratio ?? RATIO[r.ratio]}`}
      style={{ background: `linear-gradient(${angle}deg, ${a}, ${b})` }}
    >
      <div className="absolute -right-6 -top-6 size-28 rounded-full bg-white/25" />
      <div className="absolute -bottom-10 -left-8 size-36 rounded-full bg-white/20" />
      {!mini && (
      <div className={`absolute inset-x-0 bottom-0 p-3 ${big ? 'p-6' : ''}`}>
        <p className={`font-extrabold leading-tight text-ink/85 ${big ? 'text-2xl sm:text-3xl' : 'text-[15px]'}`}>
          {slide > 0 ? `${slide + 1}. ${r.tags[slide % r.tags.length]}` : r.headline}
        </p>
        {big && <p className="mt-2 max-w-md text-sm text-ink/70">{r.body}</p>}
      </div>
      )}
      {r.media === 'video' && !mini && (
        <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-black/60 px-1.5 py-1 text-[11px] font-medium text-white">
          <Play className="size-3 fill-white" />
          {fmtDur(r.duration)}
        </span>
      )}
      {r.media === 'carousel' && !big && !mini && (
        <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-black/60 px-1.5 py-1 text-[11px] font-medium text-white">
          <Layers className="size-3" />
          {r.slides}
        </span>
      )}
    </div>
  );
}

export function Chip({
  active,
  onClick,
  children,
  className = '',
}: {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[13px] font-medium transition ${
        active ? 'border-brand bg-brand-soft text-brand' : 'border-line bg-white text-ink-2 hover:border-ink-3'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function StatusDot({ r }: { r: Ref }) {
  return r.status === 'active' ? (
    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-emerald-600">
      <span className="size-1.5 rounded-full bg-emerald-500" />
      게재 중 · {r.days}일째
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-ink-3">
      <span className="size-1.5 rounded-full bg-ink-3" />
      종료 · {r.days}일 게재
    </span>
  );
}

export function Empty({ title, desc, children }: { title: string; desc?: string; children?: ReactNode }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center">
      <p className="text-lg font-bold text-ink">{title}</p>
      {desc && <p className="mt-1.5 text-sm text-ink-2">{desc}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
