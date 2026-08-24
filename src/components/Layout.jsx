import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import useStore from '../lib/store.js';
import { layout as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';
import { useTempus } from '../lib/hooks.js';
import Intro from './Intro.jsx';
import Cursor from './Cursor.jsx';
import Scrollbar from './Scrollbar.jsx';
import Footer from './Footer.jsx';

export default function Layout({ children, theme = 'light', className }) {
  const lenis = useStore((s) => s.lenis);
  const setLenis = useStore((s) => s.setLenis);
  const { pathname } = useLocation();
  const [target, setTarget] = useState();

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenisInstance = new Lenis({ smoothWheel: true, syncTouch: true });
    window.lenis = lenisInstance;
    setLenis(lenisInstance);
    return () => {
      lenisInstance.destroy();
      setLenis(null);
    };
  }, [setLenis]);

  useEffect(() => {
    if (lenis && target) {
      const el = document.querySelector(target);
      lenis.scrollTo(el, { offset: 0 });
    }
  }, [lenis, target]);

  useEffect(() => {
    if (window.location.hash) setTarget(window.location.hash);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      const t = e.currentTarget.href.split('#').pop();
      setTarget(`#${t}`);
      setTimeout(() => {
        window.location.hash = t;
      }, 0);
    };
    const links = [...document.querySelectorAll('[href]')].filter((a) =>
      a.href.includes(`${pathname}#`)
    );
    links.forEach((l) => l.addEventListener('click', handler, false));
    return () => links.forEach((l) => l.removeEventListener('click', handler, false));
  }, [pathname]);

  useTempus((t) => lenis?.raf(t), 0);

  const themeClass = `theme-${theme}`;
  const cls = cn(themeClass, styles.layout, className);

  return (
    <div className={cls} data-theme={theme}>
      <Intro />
      <Cursor />
      <Scrollbar />
      <main className={styles.main}>{children}</main>
      <Footer theme={theme} />
    </div>
  );
}
