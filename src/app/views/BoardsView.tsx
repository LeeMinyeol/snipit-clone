// 보드 화면: 보드 목록(만들기) + 보드 상세(이름 변경, 공유 링크, 삭제, 레퍼런스 목록)
import { ArrowLeft, Check, Link2, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Masonry } from '../components/RefCard';
import { Empty, Thumb } from '../components/ui';
import { refById, type Ref } from '../data';
import { go, href } from '../router';
import { useStore } from '../store';

const EMOJIS = ['📁', '🎁', '🎬', '✨', '🔥', '💡', '🛍️', '📌'];

export function BoardsView() {
  const { boards, createBoard, toast } = useStore();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('📁');

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-8">
      <h1 className="text-2xl font-extrabold text-ink">내 보드</h1>
      <p className="mt-1 text-[14px] text-ink-2">마음에 드는 레퍼런스를 주제별로 모아두고 팀과 공유하세요.</p>

      <form
        className="mt-5 flex max-w-xl flex-wrap items-center gap-2 rounded-2xl border border-line bg-white p-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          const b = createBoard(name, emoji);
          toast(`‘${b.name}’ 보드를 만들었어요`);
          setName('');
        }}
      >
        <select value={emoji} onChange={(e) => setEmoji(e.target.value)} className="rounded-lg bg-canvas px-2 py-2 text-[16px] outline-none" aria-label="보드 아이콘">
          {EMOJIS.map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="새 보드 이름 (예: 봄 시즌 캠페인)" className="min-w-0 flex-1 px-2 text-[14px] outline-none" />
        <button type="submit" disabled={!name.trim()} className="btn-primary gap-1 px-4 py-2 text-[14px] disabled:opacity-40">
          <Plus className="size-4" />
          만들기
        </button>
      </form>

      {boards.length === 0 ? (
        <div className="mt-6">
          <Empty title="아직 보드가 없어요" desc="위에서 보드를 만들거나, 검색 결과에서 ‘저장’을 눌러보세요." />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {boards.map((b) => {
            const refs = b.refIds.map(refById).filter(Boolean) as Ref[];
            return (
              <a key={b.id} href={href(`board/${b.id}`)} className="overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="grid aspect-[16/10] grid-cols-3 grid-rows-2 gap-0.5 bg-canvas">
                  {[0, 1, 2].map((i) =>
                    refs[i] ? (
                      <div key={i} className={`overflow-hidden ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                        <Thumb r={refs[i]} ratio="h-full" mini={i > 0} />
                      </div>
                    ) : (
                      <div key={i} className={`grid place-items-center bg-canvas text-2xl ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                        {i === 0 ? b.emoji : ''}
                      </div>
                    ),
                  )}
                </div>
                <div className="p-3.5">
                  <p className="truncate font-bold text-ink">
                    {b.emoji} {b.name}
                  </p>
                  <p className="text-[12px] text-ink-3">레퍼런스 {refs.length}개</p>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function BoardDetail({ id }: { id: string }) {
  const { boards, renameBoard, deleteBoard, toast } = useStore();
  const b = boards.find((x) => x.id === id);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(b?.name ?? '');

  if (!b)
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Empty title="보드를 찾을 수 없어요">
          <a href={href('boards')} className="btn-soft px-5 py-2">
            보드 목록으로
          </a>
        </Empty>
      </div>
    );

  const refs = b.refIds.map(refById).filter(Boolean) as Ref[];

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`${location.origin}${location.pathname}${href(`board/${b.id}`)}`);
      toast('공유 링크를 복사했어요');
    } catch {
      toast('복사하지 못했어요');
    }
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-8">
      <a href={href('boards')} className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-3 hover:text-ink">
        <ArrowLeft className="size-4" />
        내 보드
      </a>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {editing ? (
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              renameBoard(b.id, name.trim() || b.name);
              setEditing(false);
            }}
          >
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} className="rounded-lg border border-brand px-3 py-1.5 text-xl font-extrabold outline-none" aria-label="보드 이름" />
            <button type="submit" className="grid size-9 place-items-center rounded-lg bg-brand text-white" aria-label="이름 저장">
              <Check className="size-4" />
            </button>
          </form>
        ) : (
          <h1 className="text-2xl font-extrabold text-ink">
            {b.emoji} {b.name}
          </h1>
        )}
        <span className="text-[13px] text-ink-3">레퍼런스 {refs.length}개</span>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={() => (setName(b.name), setEditing(true))} className="btn-soft gap-1.5 px-3 py-2 text-[13px]">
            <Pencil className="size-4" />
            이름 변경
          </button>
          <button type="button" onClick={share} className="btn-soft gap-1.5 px-3 py-2 text-[13px]">
            <Link2 className="size-4" />
            공유 링크
          </button>
          <button
            type="button"
            onClick={() => {
              if (!confirm(`‘${b.name}’ 보드를 삭제할까요? 저장한 레퍼런스 목록도 함께 사라져요.`)) return;
              deleteBoard(b.id);
              toast('보드를 삭제했어요');
              go('boards');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="size-4" />
            삭제
          </button>
        </div>
      </div>

      <div className="mt-6">
        {refs.length === 0 ? (
          <Empty title="아직 저장한 레퍼런스가 없어요" desc="검색 결과나 상세 화면에서 ‘저장’을 눌러 이 보드에 담아보세요.">
            <a href={href('search')} className="btn-primary px-5 py-2.5">
              레퍼런스 찾으러 가기
            </a>
          </Empty>
        ) : (
          <Masonry items={refs} />
        )}
      </div>
    </div>
  );
}
