import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useWindowSize } from '../lib/hooks.js';
import { mapRange } from '../lib/math.js';

gsap.registerPlugin(ScrollTrigger);

export default function Parallax({ className, children, speed = 1, id = 'parallax', position }) {
  const ref = useRef(null);
  const inner = useRef(null);
  const { width } = useWindowSize();

  useEffect(() => {
    const amount = width * speed * 0.1;
    const setY = gsap.quickSetter(inner.current, 'y', 'px');
    const setForce = gsap.quickSetter(inner.current, 'force3D');
    const tl = gsap.timeline({
      scrollTrigger: {
        id,
        trigger: ref.current,
        scrub: true,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          if (position === 'top') setY(self.progress * amount);
          else setY(-mapRange(0, 1, self.progress, -amount, amount));
          setForce(self.progress > 0 && self.progress < 1);
        },
      },
    });
    return () => tl.kill();
  }, [id, position, speed, width]);

  return (
    <div ref={ref}>
      <div ref={inner} className={className}>
        {children}
      </div>
    </div>
  );
}
