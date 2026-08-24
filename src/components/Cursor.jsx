import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { cursor as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';

export default function Cursor() {
  const ref = useRef(null);
  const [pointer, setPointer] = useState(false);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      const { clientX, clientY } = e;
      if (ref.current) {
        gsap.to(ref.current, {
          x: clientX,
          y: clientY,
          duration: 0.6 * !!moved,
          ease: 'expo.out',
        });
      }
      setMoved(true);
    };
    window.addEventListener('mousemove', onMove, false);
    return () => window.removeEventListener('mousemove', onMove, false);
  }, [moved]);

  useEffect(() => {
    const els = [...document.querySelectorAll("button,a,input,label,[data-cursor='pointer']")];
    const enter = () => setPointer(true);
    const leave = () => setPointer(false);
    els.forEach((el) => {
      el.addEventListener('mouseenter', enter, false);
      el.addEventListener('mouseleave', leave, false);
    });
    return () => {
      els.forEach((el) => {
        el.removeEventListener('mouseenter', enter, false);
        el.removeEventListener('mouseleave', leave, false);
      });
    };
  }, []);

  const opacity = +!!moved;
  const cursorCls = cn(styles.cursor, pointer && styles.pointer);

  return (
    <div style={{ opacity }} className={styles.container}>
      <div ref={ref}>
        <div className={cursorCls} />
      </div>
    </div>
  );
}
