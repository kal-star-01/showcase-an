import { useEffect, useRef, useState } from 'react';
import useStore from '../lib/store.js';
import { scrollbar as styles } from '../lib/styles.js';
import { useWindowSize, useScroll } from '../lib/hooks.js';
import { clamp, mapRange } from '../lib/math.js';

export default function Scrollbar() {
  const ref = useRef(null);
  const { height } = useWindowSize();
  const lenis = useStore((s) => s.lenis);
  const [active, setActive] = useState(false);

  useScroll(({ scroll, limit }) => {
    if (ref.current) ref.current.style.transform = `scaleX(${scroll / limit})`;
  });

  useEffect(() => {
    if (!active) return;
    const onMove = (e) => {
      e.preventDefault();
      const t = (height - innerHeight) / 2;
      const l = mapRange(0, height, e.clientY, -t, innerHeight + t);
      const r = clamp(0, l / innerHeight, 1);
      const s = lenis?.limit ? lenis.limit * r : 0;
      if (lenis?.direction === 'vertical') window.scrollTo(0, s);
      else window.scrollTo(s, 0);
    };
    const onUp = () => setActive(false);
    window.addEventListener('pointermove', onMove, false);
    window.addEventListener('pointerup', onUp, false);
    return () => {
      window.removeEventListener('pointermove', onMove, false);
      window.removeEventListener('pointerup', onUp, false);
    };
  }, [active, lenis, height]);

  return (
    <div className={styles.scrollbar} onPointerDown={() => setActive(true)}>
      <div ref={ref} className={styles.inner} />
    </div>
  );
}
