// 레퍼런스 상세 모달: 미디어(캐러셀/영상) + 광고 정보 + 대사·장면 + 비슷한 레퍼런스
import { ArrowUpRight, Building2, Calendar, ChevronLeft, ChevronRight, Copy, Pause, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { brandById, compact, MEDIA_LABEL, type Ref } from '../data';
import { href, openRef } from '../router';
import { similar } from '../search';
import { useStore } from '../store';
import { SaveMenu } from './SaveMenu';
import { BrandAvatar, fmtDur, PlatformBadge, StatusDot, Thumb } from './ui';

type Tab = 'info' | 'script' | 'similar';

export function DetailModal({ r }: { r: Ref }) {
  const b = brandById(r.brandId);
  const { toast } = useStore();
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState<Tab>('info');
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const sims = similar(r, 6);

  // 레퍼런스가 바뀌면 상태 초기화
  useEffect(() => {
    setSlide(0);
    setTab('info');
    setPlaying(false);
    setPos(0);
    panel.current?.scrollTo(0, 0);
  }, [r.id]);

  // 키보드: Esc 닫기, ←/→ 캐러셀
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Escape') openRef(null);
      if (r.media === 'carousel' && e.key === 'ArrowRight') setSlide((s) => Math.min(r.slides - 1, s + 1));
      if (r.media === 'carousel' && e.key === 'ArrowLeft') setSlide((s) => Math.max(0, s - 1));
    };
    addEventListener('keydown', on);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', on);
      document.body.style.overflow = prev;
    };
  }, [r]);

  // 가짜 재생 진행
  useEffect(() => {
    if (!playing || !r.duration) return;
    const t = setInterval(() => setPos((p) => (p + 1 > r.duration! ? (setPlaying(false), 0) : p + 1)), 1000);
    return () => clearInterval(t);
  }, [playing, r.duration]);

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast(`${label}을 복사했어요`);
    } catch {
      toast('복사하지 못했어요');
    }
  };

  const tabs: { id: Tab; label: string; show: boolean }[] = [
    { id: 'info', label: '정보', show: true },
    { id: 'script', label: r.media === 'video' ? '대사·장면' : '장면 분석', show: true },
    { id: 'similar', label: '비슷한 레퍼런스', show: true },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-black/55 sm:items-center sm:p-6" onClick={() => openRef(null)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${b.name} ${r.headline}`}
        className="relative flex max-h-full w-full max-w-5xl flex-col overflow-y-auto bg-white sm:rounded-2xl md:flex-row md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => openRef(null)}
          className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-ink shadow hover:bg-white"
          aria-label="닫기"
        >
          <X className="size-5" />
        </button>

        {/* 미디어 */}
        <div className="relative flex shrink-0 items-center justify-center bg-[#111] md:w-[46%]">
          <div className={`w-full ${r.ratio === 'wide' ? '' : 'max-w-[240px] md:max-w-[380px]'}`}>
            <Thumb r={r} slide={slide} big />
          </div>
          {r.media === 'carousel' && (
            <>
              <button
                type="button"
                disabled={slide === 0}
                onClick={() => setSlide((s) => s - 1)}
                className="absolute left-3 grid size-9 place-items-center rounded-full bg-white/90 shadow disabled:opacity-30"
                aria-label="이전 장"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                disabled={slide === r.slides - 1}
                onClick={() => setSlide((s) => s + 1)}
                className="absolute right-3 grid size-9 place-items-center rounded-full bg-white/90 shadow disabled:opacity-30"
                aria-label="다음 장"
              >
                <ChevronRight className="size-5" />
              </button>
              <div className="absolute bottom-3 flex gap-1.5">
                {Array.from({ length: r.slides }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlide(i)}
                    className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-5 bg-white' : 'w-1.5 bg-white/50'}`}
                    aria-label={`${i + 1}번째 장`}
                  />
                ))}
              </div>
            </>
          )}
          {r.media === 'video' && (
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-white">
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? '일시정지' : '재생'}>
                {playing ? <Pause className="size-5 fill-white" /> : <Play className="size-5 fill-white" />}
              </button>
              <input
                type="range"
                min={0}
                max={r.duration}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                className="h-1 flex-1 accent-white"
                aria-label="재생 위치"
              />
              <span className="text-[12px] tabular-nums">
                {fmtDur(pos)} / {fmtDur(r.duration)}
              </span>
            </div>
          )}
        </div>

        {/* 정보 */}
        <div ref={panel} className="flex flex-1 flex-col md:min-h-0 md:overflow-y-auto">
          <div className="border-b border-line px-5 pb-4 pt-5 sm:px-6">
            <div className="flex items-center gap-2.5 pr-10">
              <BrandAvatar brandId={r.brandId} size={36} />
              <div className="min-w-0">
                <a href={href(`brand/${b.id}`)} className="block truncate font-bold text-ink hover:underline">
                  {b.name}
                </a>
                <p className="text-[12px] text-ink-3">
                  {b.handle} · 팔로워 {b.followers}
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <PlatformBadge platform={r.platform} />
              <span className="rounded-md bg-canvas px-1.5 py-1 text-[11px] font-medium text-ink-2">
                {r.isAd ? '광고' : '오가닉'} · {MEDIA_LABEL[r.media]}
                {r.media === 'carousel' ? ` ${r.slides}장` : ''}
                {r.media === 'video' ? ` ${fmtDur(r.duration)}` : ''}
              </span>
              <span className="rounded-md bg-canvas px-1.5 py-1 text-[11px] font-medium text-ink-2">{r.category}</span>
            </div>
            <div role="tablist" className="mt-4 flex gap-1">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold ${tab === t.id ? 'bg-ink text-white' : 'text-ink-2 hover:bg-canvas'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-5 px-5 py-5 sm:px-6">
            {tab === 'info' && (
              <>
                <section>
                  <h3 className="text-[12px] font-semibold text-ink-3">{r.isAd ? '게재 기간' : '게시일'}</h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[14px] text-ink">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-4 text-ink-3" />
                      {r.start}
                      {r.isAd && ` ~ ${r.end ?? '게재 중'}`}
                    </span>
                    {r.isAd && <StatusDot r={r} />}
                  </div>
                  {r.isAd && r.days >= 60 && (
                    <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-[12px] text-amber-800">
                      {r.days}일 넘게 집행된 광고예요. 오래 돌린 광고는 성과가 검증됐을 가능성이 높아요.
                    </p>
                  )}
                </section>

                {!r.isAd && (
                  <section className="grid grid-cols-3 gap-2">
                    {[
                      ['좋아요', compact(r.likes)],
                      ['댓글', compact(r.comments)],
                      ['조회', r.views !== undefined ? compact(r.views) : '-'],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl bg-canvas px-3 py-2.5">
                        <p className="text-[11px] text-ink-3">{k}</p>
                        <p className="text-[16px] font-bold text-ink">{v}</p>
                      </div>
                    ))}
                  </section>
                )}

                <section>
                  <div className="flex items-center justify-between">
                    <h3 className="text-[12px] font-semibold text-ink-3">{r.isAd ? '광고 문구' : '캡션'}</h3>
                    <button type="button" onClick={() => copy(`${r.headline}\n${r.body}`, '문구')} className="inline-flex items-center gap-1 text-[12px] font-medium text-ink-2 hover:text-ink">
                      <Copy className="size-3.5" />
                      복사
                    </button>
                  </div>
                  <p className="mt-1.5 font-bold text-ink">{r.headline}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{r.body}</p>
                </section>

                {r.isAd && (
                  <section className="flex items-center justify-between gap-3 rounded-xl border border-line px-3.5 py-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-ink-3">랜딩 페이지</p>
                      <p className="truncate text-[13px] font-medium text-ink">{r.landing}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-ink px-2.5 py-1.5 text-[12px] font-semibold text-white">
                      {r.cta}
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </section>
                )}

                <section>
                  <h3 className="text-[12px] font-semibold text-ink-3">키워드</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {r.tags.map((t) => (
                      <a key={t} href={href('search', { q: t })} className="rounded-full bg-canvas px-2.5 py-1 text-[12px] font-medium text-ink-2 hover:bg-brand-soft hover:text-brand">
                        #{t}
                      </a>
                    ))}
                  </div>
                </section>

                <a href={href(`brand/${b.id}`)} className="flex items-center gap-2 rounded-xl bg-canvas px-3.5 py-3 text-[13px] font-semibold text-ink hover:bg-brand-soft">
                  <Building2 className="size-4 text-ink-3" />
                  {b.name}의 다른 광고·콘텐츠 보기
                  <ChevronRight className="ml-auto size-4 text-ink-3" />
                </a>
              </>
            )}

            {tab === 'script' && (
              <>
                {r.transcript && (
                  <section>
                    <h3 className="text-[12px] font-semibold text-ink-3">대사 (자동 추출)</h3>
                    <ol className="mt-2 space-y-1">
                      {r.transcript.map((l) => (
                        <li key={l.t}>
                          <button
                            type="button"
                            onClick={() => {
                              const [m, s] = l.t.split(':').map(Number);
                              setPos(m * 60 + s);
                            }}
                            className="flex w-full gap-3 rounded-lg px-2 py-1.5 text-left text-[14px] hover:bg-canvas"
                          >
                            <span className="shrink-0 font-mono text-[12px] leading-6 text-brand">{l.t}</span>
                            <span className="text-ink">{l.text}</span>
                          </button>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
                <section>
                  <h3 className="text-[12px] font-semibold text-ink-3">장면 (자동 분석)</h3>
                  <ul className="mt-2 grid gap-2">
                    {(r.scenes ?? []).map((s, i) => (
                      <li key={s} className="flex items-center gap-3 rounded-xl border border-line p-2">
                        <div className="w-16 shrink-0 overflow-hidden rounded-lg">
                          <Thumb r={r} slide={i} ratio="aspect-square" mini />
                        </div>
                        <span className="text-[13px] text-ink">{s}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <p className="text-[12px] leading-relaxed text-ink-3">
                  샘플 데이터예요. 실제 서비스에서는 영상 프레임 추출 + 음성 인식(STT) + 이미지 설명 모델로 이 항목을 채워요.
                </p>
              </>
            )}

            {tab === 'similar' && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {sims.map((s) => (
                  <button key={s.id} type="button" onClick={() => openRef(s.id)} className="overflow-hidden rounded-xl border border-line text-left hover:shadow-md">
                    <Thumb r={s} ratio="aspect-[4/5]" />
                    <div className="p-2">
                      <p className="truncate text-[12px] font-semibold text-ink">{brandById(s.brandId).name}</p>
                      <p className="truncate text-[11px] text-ink-3">{s.platform}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="sticky bottom-0 border-t border-line bg-white px-5 py-3 sm:px-6">
            <SaveMenu refId={r.id} variant="full" align="left" />
          </div>
        </div>
      </div>
    </div>
  );
}
