import { useEffect, useRef, useState } from 'react';

/* 요소의 실제 렌더 폭 — SVG 글자 크기를 화면 픽셀 기준으로 맞출 때 쓴다 */
export const useElementWidth = <T extends Element>(fallback: number) => {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width);
      if (next > 0) setWidth(next);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
};
