import SmartLink from './SmartLink.jsx';
import Arrow from './Arrow.jsx';
import { button as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';

export default function Button({
  href,
  icon,
  arrow,
  small,
  children,
  className,
  style,
  type = 'button',
  ...rest
}) {
  const isSmall = small && styles.small;
  const cls = cn(styles.button, 'cta', className, isSmall);
  const prepend = icon ? <span className={styles.icon}>{icon}</span> : null;
  const visible = (
    <span className={styles.visible}>
      {children} {arrow && <Arrow className={cn(styles.arrow, 'icon')} />}
    </span>
  );
  const hidden = (
    <span aria-hidden="true" className={styles.hidden}>
      {children} {arrow && <Arrow className={cn(styles.arrow, 'icon')} />}
    </span>
  );

  const inner = (
    <span className={styles.text}>
      {visible}
      {hidden}
    </span>
  );

  if (href) {
    return (
      <SmartLink href={href} className={cls} {...rest}>
        {prepend}
        {inner}
      </SmartLink>
    );
  }
  return (
    <button {...rest} type={type} className={cls} style={style}>
      {prepend}
      {inner}
    </button>
  );
}
