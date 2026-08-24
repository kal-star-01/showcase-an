import { intro as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';
import { WORDMARK_DESKTOP } from './wordmark-data.js';

export default function Wordmark({
  paths = WORDMARK_DESKTOP,
  isLoaded,
  fill = 'var(--color-black)',
  className,
}) {
  const show = isLoaded && styles.show;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1360 336" className={className}>
      <g fill={fill}>
        {paths.map((p) => (
          <path key={p.index} className={cn(styles.start, show)} style={{ '--index': p.index }} d={p.d} />
        ))}
      </g>
    </svg>
  );
}
