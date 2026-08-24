import { home as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';

export default function Reveal({ children, introOut }) {
  const showText = introOut && styles['show-text'];
  const cls = cn(styles['hide-text'], showText);
  return <div className={cls}>{children}</div>;
}
