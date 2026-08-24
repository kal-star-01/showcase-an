import { Link } from 'react-router-dom';

export default function SmartLink({ href, to, children, className, ...rest }) {
  const target = href || to;
  const external =
    typeof target === 'string' &&
    (target.startsWith('http') || target.startsWith('mailto:') || target.startsWith('#'));

  if (external) {
    return (
      <a href={target} className={className} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={target} className={className} {...rest}>
      {children}
    </Link>
  );
}
