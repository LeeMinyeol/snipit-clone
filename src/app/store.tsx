// 보드(저장 폴더)와 토스트 알림 상태. 샘플에서는 브라우저 localStorage에 저장합니다.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Board = { id: string; name: string; emoji: string; refIds: string[]; createdAt: number };

const KEY = 'app.boards.v1';

const SEED: Board[] = [
  { id: 'b1', name: '연말 캠페인 레퍼런스', emoji: '🎁', refIds: ['r007', 'r012', 'r021'], createdAt: 1 },
  { id: 'b2', name: '숏폼 후킹 모음', emoji: '🎬', refIds: [], createdAt: 2 },
];

function load(): Board[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* 저장소를 못 쓰는 환경이면 기본값으로 */
  }
  return SEED;
}

type Ctx = {
  boards: Board[];
  createBoard: (name: string, emoji?: string) => Board;
  renameBoard: (id: string, name: string) => void;
  deleteBoard: (id: string) => void;
  toggleRef: (boardId: string, refId: string) => boolean;
  removeRef: (boardId: string, refId: string) => void;
  boardsOf: (refId: string) => Board[];
  toast: (msg: string) => void;
  toastMsg: string | null;
};

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [boards, setBoards] = useState<Board[]>(SEED);
  const [ready, setReady] = useState(false);
  const [toastMsg, setToast] = useState<string | null>(null);

  useEffect(() => {
    setBoards(load());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(boards));
    } catch {
      /* 무시 */
    }
  }, [boards, ready]);

  const toast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout((toast as any)._t);
    (toast as any)._t = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const value = useMemo<Ctx>(() => {
    const createBoard = (name: string, emoji = '📁') => {
      const b: Board = { id: `b${Date.now().toString(36)}`, name: name.trim() || '새 보드', emoji, refIds: [], createdAt: Date.now() };
      setBoards((prev) => [...prev, b]);
      return b;
    };
    return {
      boards,
      createBoard,
      renameBoard: (id, name) => setBoards((p) => p.map((b) => (b.id === id ? { ...b, name } : b))),
      deleteBoard: (id) => setBoards((p) => p.filter((b) => b.id !== id)),
      toggleRef: (boardId, refId) => {
        const has = boards.find((b) => b.id === boardId)?.refIds.includes(refId) ?? false;
        setBoards((p) =>
          p.map((b) =>
            b.id !== boardId ? b : { ...b, refIds: has ? b.refIds.filter((x) => x !== refId) : [refId, ...b.refIds] },
          ),
        );
        return !has;
      },
      removeRef: (boardId, refId) =>
        setBoards((p) => p.map((b) => (b.id === boardId ? { ...b, refIds: b.refIds.filter((x) => x !== refId) } : b))),
      boardsOf: (refId) => boards.filter((b) => b.refIds.includes(refId)),
      toast,
      toastMsg,
    };
  }, [boards, toast, toastMsg]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('StoreProvider missing');
  return c;
}
