// 해시 라우터. 예) #/search?q=수분  #/brand/moistlab  #/board/b1?ref=r003
import { useEffect, useState } from 'react';

export type Route = { path: string[]; params: URLSearchParams };

function parse(): Route {
  const raw = location.hash.replace(/^#\/?/, '');
  const [p, qs = ''] = raw.split('?');
  const path = p.split('/').filter(Boolean).map(decodeURIComponent);
  return { path: path.length ? path : ['search'], params: new URLSearchParams(qs) };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof location === 'undefined' ? { path: ['search'], params: new URLSearchParams() } : parse(),
  );
  useEffect(() => {
    const on = () => {
      const r = parse();
      if (!r.params.has('ref')) pushedModal = false;
      setRoute(r);
    };
    on();
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function href(path: string, params?: Record<string, string | undefined> | URLSearchParams) {
  const sp = params instanceof URLSearchParams ? params : new URLSearchParams();
  if (params && !(params instanceof URLSearchParams))
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== '') sp.set(k, v);
  const qs = sp.toString();
  return `#/${path}${qs ? `?${qs}` : ''}`;
}

export function go(path: string, params?: Record<string, string | undefined> | URLSearchParams, replace = false) {
  const h = href(path, params);
  if (replace) history.replaceState(null, '', h), dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = h;
}

/** 현재 화면 위에 상세 모달 열기/닫기 (ref 파라미터만 바꿈) */
let pushedModal = false;
export function openRef(id: string | null) {
  const r = parse();
  if (id) {
    const replacing = r.params.has('ref'); // 모달 안에서 다른 레퍼런스로 이동하면 기록을 쌓지 않음
    r.params.set('ref', id);
    go(r.path.join('/'), r.params, replacing);
    if (!replacing) pushedModal = true;
    return;
  }
  if (pushedModal) {
    pushedModal = false;
    history.back();
    return;
  }
  r.params.delete('ref');
  go(r.path.join('/'), r.params, true);
}
