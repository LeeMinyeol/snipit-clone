// 보드에 저장 드롭다운: 보드 체크/해제 + 새 보드 만들기
import { Bookmark, Check, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store';

export function SaveMenu({
  refId,
  variant = 'card',
  align = 'right',
}: {
  refId: string;
  variant?: 'card' | 'full';
  align?: 'left' | 'right';
}) {
  const { boards, toggleRef, createBoard, boardsOf, toast } = useStore();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const saved = boardsOf(refId).length > 0;

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && (e.stopPropagation(), setOpen(false));
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc, true);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc, true);
    };
  }, [open]);

  const toggle = (id: string, boardName: string) => {
    const added = toggleRef(id, refId);
    toast(added ? `‘${boardName}’에 저장했어요` : `‘${boardName}’에서 뺐어요`);
  };

  const create = () => {
    if (!name.trim()) return;
    const b = createBoard(name);
    toggleRef(b.id, refId);
    toast(`새 보드 ‘${b.name}’에 저장했어요`);
    setName('');
    setOpen(false);
  };

  return (
    <div ref={box} className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={
          variant === 'full'
            ? `btn w-full gap-2 py-3 ${saved ? 'bg-brand-soft text-brand' : 'bg-brand text-white hover:bg-brand-dark'}`
            : `inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1.5 text-[12px] font-semibold transition ${
                saved ? 'bg-brand-soft text-brand' : 'bg-brand text-white hover:bg-brand-dark'
              }`
        }
      >
        <Bookmark className={`size-3.5 ${saved ? 'fill-brand' : ''}`} />
        {saved ? '저장됨' : '저장'}
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute z-30 mt-2 w-64 rounded-xl border border-line bg-white p-2 text-left shadow-xl ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${variant === 'full' ? 'bottom-full mb-2' : ''}`}
        >
          <p className="px-2 pb-1.5 pt-1 text-[12px] font-semibold text-ink-3">보드에 저장</p>
          <div className="max-h-56 overflow-y-auto">
            {boards.map((b) => {
              const on = b.refIds.includes(refId);
              return (
                <button
                  key={b.id}
                  role="menuitemcheckbox"
                  aria-checked={on}
                  onClick={() => toggle(b.id, b.name)}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-[14px] text-ink hover:bg-canvas"
                >
                  <span>{b.emoji}</span>
                  <span className="flex-1 truncate text-left">{b.name}</span>
                  <span className="text-[12px] text-ink-3">{b.refIds.length}</span>
                  <span className={`grid size-5 place-items-center rounded ${on ? 'bg-brand text-white' : 'border border-line'}`}>
                    {on && <Check className="size-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
          <form
            className="mt-1 flex gap-1.5 border-t border-line pt-2"
            onSubmit={(e) => {
              e.preventDefault();
              create();
            }}
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="새 보드 이름"
              className="min-w-0 flex-1 rounded-lg border border-line px-2.5 py-1.5 text-[13px] outline-none focus:border-brand"
            />
            <button type="submit" className="grid size-8 place-items-center rounded-lg bg-ink text-white disabled:opacity-40" disabled={!name.trim()} aria-label="보드 만들고 저장">
              <Plus className="size-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
