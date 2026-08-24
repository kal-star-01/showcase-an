import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { horizontalSlides as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';
import { useMediaQuery, useRect, useWindowSize, useScroll } from '../lib/hooks.js';
import { clamp, mapRange } from '../lib/math.js';

export default function HorizontalSlides({ children }) {
  const ref = useRef(null);
  const isMobile = useMediaQuery('(max-width: 800px)');
  const [setRectRef, rect] = useRect();
  const [setRectRef2, rect2] = useRect();
  const { height } = useWindowSize();
  const [state, setState] = useState(0);

  useScroll(({ scroll }) => {
    if (!(rect2 && ref.current)) return;
    const from = rect.top - height;
    const to = rect.top + rect.height;
    let p = mapRange(from, to, scroll, 0, 1);
    p = clamp(0, p, 1);
    const amount = p * (rect2.width - state);
    const nodes = [...ref.current.children];
    gsap.to(nodes, { x: -amount, ease: 'none', duration: 0 });
  });

  useEffect(() => {
    const onResize = () =>
      setState(Math.min(window.innerWidth, document.documentElement.offsetWidth));
    window.addEventListener('resize', onResize, false);
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const style = rect2 && !isMobile ? { height: `${rect2.width}px` } : {};
  const setRef = (e) => {
    ref.current = e;
    setRectRef2(e);
  };

  const overflow = (
    <div ref={setRef} className={cn(styles.overflow, 'desktop-only')}>
      {children}
    </div>
  );
  const mobile = <div className={cn(styles.cards, 'mobile-only')}>{children}</div>;

  return (
    <div className={styles.wrapper} ref={setRectRef} style={style}>
      <div className={styles.inner}>
        {overflow}
        {mobile}
      </div>
    </div>
  );
}
