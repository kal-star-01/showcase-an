import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import tempus from '@darkroom.engineering/tempus';

export function useRect() {
  const [rect, setRect] = useState(null);
  const [node, setNode] = useState(null);
  const setRectRef = useCallback((n) => setNode(n), []);

  useLayoutEffect(() => {
    if (!node) return;
    const measure = () => {
      const r = node.getBoundingClientRect();
      const docEl = document.documentElement;
      setRect({
        top: r.top + window.scrollY,
        bottom: r.bottom + window.scrollY,
        left: r.left + window.scrollX,
        right: r.right + window.scrollX,
        width: r.width,
        height: r.height,
        x: r.x,
        y: r.y + window.scrollY,
      });
    };
    measure();
    window.addEventListener('resize', measure);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(node);
    return () => {
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
    };
  }, [node]);

  return [setRectRef, rect];
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function useTempus(callback, priority = 0) {
  const cbRef = useRef(callback);
  cbRef.current = callback;
  useEffect(() => {
    return tempus.add((now) => cbRef.current(now), priority);
  }, [priority]);
}

export function useScroll(callback, deps = []) {
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const scroll = window.scrollY;
        const limit = Math.max(
          0,
          (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight
        );
        cbRef.current({ scroll, limit, direction: 'vertical' });
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

export function useWindowSize() {
  const [size, setSize] = useState(() => ({
    width: typeof window === 'undefined' ? 0 : window.innerWidth,
    height: typeof window === 'undefined' ? 0 : window.innerHeight,
  }));

  useEffect(() => {
    const onResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return size;
}
