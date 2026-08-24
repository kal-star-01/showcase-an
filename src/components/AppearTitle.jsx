import { useEffect, useRef, useState } from 'react';
import SplitText from 'gsap/SplitText';
import { appearTitle as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';
import { useMediaQuery } from '../lib/hooks.js';

export default function AppearTitle({ children, visible }) {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useMediaQuery('(max-width: 800px)');
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const el = ref.current;
    if (!el) return;
    const split = new SplitText(el, {
      type: 'lines',
      lineThreshold: 0.3,
      tag: 'span',
      linesClass: styles.line,
    });
    split.lines.forEach((line, i) => {
      line.style.setProperty('--i', i);
      const html = line.innerHTML;
      line.innerHTML = '';
      const span = document.createElement('span');
      span.innerHTML = html;
      line.appendChild(span);
    });
    return () => split.revert();
  }, [isMobile]);

  const shown = isVisible && (visible === undefined || visible);
  const cls = cn(styles.title, shown && styles.visible);
  return (
    <span ref={ref} className={cls}>
      {children}
    </span>
  );
}
