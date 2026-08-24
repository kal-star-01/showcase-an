import { useEffect, useState } from 'react';
import useStore from '../lib/store.js';
import { intro as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';
import { useMediaQuery } from '../lib/hooks.js';
import Wordmark from './Wordmark.jsx';
import { WORDMARK_MOBILE } from './wordmark-data.js';

export default function Intro() {
  const isMobile = useMediaQuery('(max-width: 800px)');
  const [state, setState] = useState(false);
  const [outDone, setOutDone] = useState(false);
  const introOut = useStore((s) => s.introOut);
  const setIntroOut = useStore((s) => s.setIntroOut);
  const lenis = useStore((s) => s.lenis);

  useEffect(() => {
    const t = setTimeout(() => setState(true), 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (isMobile) {
      lenis?.start();
      document.documentElement.classList.toggle('intro', false);
      return;
    }
    if (!outDone) document.documentElement.classList.toggle('intro', true);
    if (lenis) {
      if (outDone) {
        lenis.start();
        document.documentElement.classList.toggle('intro', false);
      } else {
        setTimeout(() => lenis.stop(), 0);
        document.documentElement.classList.toggle('intro', true);
      }
    }
  }, [outDone, lenis, isMobile]);

  const out = state && styles.out;
  const wrapperCls = cn(styles.wrapper, out);

  const onTransitionEnd = (e) => {
    e.target.classList.forEach((cls) => {
      if (cls.includes('out')) setOutDone(true);
      if (cls.includes('show')) setIntroOut(true);
    });
  };

  const relative = state && styles.relative;
  const translate = introOut && styles.translate;

  return (
    <div className={wrapperCls} onTransitionEnd={onTransitionEnd}>
      <div className={cn(relative)}>
        <Wordmark isLoaded={state} fill="var(--color-black)" />
        <Wordmark isLoaded={state} fill="var(--color-black)" paths={WORDMARK_MOBILE} className={cn(translate)} />
      </div>
    </div>
  );
}
