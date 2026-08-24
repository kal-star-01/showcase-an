import { image as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';

export default function Image({ className, priority, ...rest }) {
  return (
    <img
      {...rest}
      className={cn(styles.image, className)}
      loading={priority ? 'eager' : 'lazy'}
    />
  );
}
