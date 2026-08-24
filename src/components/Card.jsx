import { card as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';

export default function Card({
  number,
  text,
  className,
  inverted,
  background = 'rgba(14, 14, 14, 0.15)',
}) {
  const inv = inverted && styles.inverted;
  const cls = cn(className, styles.wrapper, inv);
  const style = { '--background': background };
  const num = number ? (
    <p className={cn(styles.number, 'h2')}>{String(number).padStart(2, '0')}</p>
  ) : null;
  const txt = text ? <p className={cn(styles.text, 'h4')}>{text}</p> : null;
  return (
    <div className={cls} style={style}>
      {num}
      {txt}
    </div>
  );
}
