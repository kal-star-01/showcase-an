import { Fragment, useRef, useState } from 'react';
import { featureCards as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';
import { useRect, useWindowSize, useScroll } from '../lib/hooks.js';
import { clamp, mapRange } from '../lib/math.js';
import Card from './Card.jsx';
import AppearTitle from './AppearTitle.jsx';
import SmartLink from './SmartLink.jsx';

const ITEMS = [
  { text: 'One line setup — new Lenis()' },
  { text: 'No-code with the Framer plugin', href: 'https://lenis.framer.website/' },
  {
    text: 'Scroll snapping with lenis/snap',
    href: 'https://github.com/darkroomengineering/lenis/blob/main/packages/snap/README.md',
  },
  { text: 'Attach Lenis to any element' },
  { text: 'Scroll horizontally and vertically' },
  { text: 'Infinite scrolling' },
  {
    text: (
      <Fragment>
        Lightweight <br /> (under 4kb)
      </Fragment>
    ),
  },
];

function FeatureCardItem({ text, number, index, current, href }) {
  const linkCard = href && styles['link-card'];
  const card = (
    <Card
      className={linkCard}
      background="rgba(239, 239, 239, 0.8)"
      number={number}
      text={text}
    />
  );
  const currentCls = current && styles.current;
  const cls = cn(styles.card, currentCls);
  const style = { '--i': index };
  const wrapped = href ? (
    <SmartLink href={href} style={{ display: 'contents' }}>
      {card}
    </SmartLink>
  ) : (
    card
  );
  return (
    <div className={cls} style={style}>
      {wrapped}
    </div>
  );
}

export default function FeatureCards() {
  const ref = useRef(null);
  const [setRectRef, rect] = useRect();
  const { height } = useWindowSize();
  const [state, setState] = useState(0);

  useScroll(
    ({ scroll }) => {
      if (!rect) return;
      const l = rect.top - 2 * height;
      const r = rect.top + rect.height - height;
      const p = clamp(0, mapRange(l, r, scroll, 0, 1), 1);
      if (ref.current) {
        ref.current.style.setProperty(
          '--progress',
          clamp(0, mapRange(rect.top, r, scroll, 0, 1), 1)
        );
      }
      setState(Math.floor(p * (ITEMS.length + 1)));
    },
    [rect, height]
  );

  const title = (
    <aside className={styles.title}>
      <p className="h3">
        <AppearTitle>
          Lenis brings
          <br />
          <span className="grey">the heat</span>
        </AppearTitle>
      </p>
    </aside>
  );

  const d = { '--count': ITEMS.length };
  const cards = ITEMS.map((item, i) => (
    <FeatureCardItem
      index={i}
      text={item.text}
      href={item.href}
      number={i + 1}
      current={i <= state - 1}
      key={i}
    />
  ));

  return (
    <div ref={setRectRef} className={styles.features}>
      <div className={cn('dr-layout-block-inner', styles.sticky)}>
        {title}
        <div ref={ref} style={d}>
          {cards}
        </div>
      </div>
    </div>
  );
}
