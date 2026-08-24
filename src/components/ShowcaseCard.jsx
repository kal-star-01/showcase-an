import { useEffect, useRef, useState } from 'react';
import { card as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';
import SmartLink from './SmartLink.jsx';
import Arrow from './Arrow.jsx';
import Image from './Image.jsx';

function useIntersectionObserver({ rootMargin, once, callback }) {
  const [ref, setRef] = useState(null);
  useEffect(() => {
    if (!ref) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((entry) => callback && callback(entry)),
      { rootMargin }
    );
    obs.observe(ref);
    return () => {
      if (once) obs.unobserve(ref);
      obs.disconnect();
    };
  }, [ref]);
  return [setRef];
}

export default function ShowcaseCard({
  className,
  title,
  featured,
  credits,
  thumbnail,
  thumbnailType,
  poster,
  href,
  sponsor,
  priority,
  onPreview,
}) {
  const [hover, setHover] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(priority ?? false);
  const videoRef = useRef(null);

  const [setPreviewRef] = useIntersectionObserver({
    rootMargin: '200px',
    once: true,
    callback: (entry) => entry?.isIntersecting && setInView(true),
  });

  useEffect(() => {
    const el = videoRef.current;
    if (el && !el.paused && el.readyState >= 2) setPlaying(true);
  }, []);

  const cardCls = cn(styles.card, hover && styles.hover, featured && styles.featured, className);

  const handlePreview = (e) => {
    if (onPreview) {
      e.preventDefault();
      onPreview();
    }
  };

  const media = (
    <div className={styles.imageInner}>
      {thumbnailType === 'image' ? (
        <Image src={thumbnail ?? ''} alt={title} priority={priority ?? false} />
      ) : (
        <>
          <video
            ref={(n) => {
              videoRef.current = n;
              setPreviewRef(n);
            }}
            src={inView && thumbnail ? thumbnail : undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-label={title}
            className={styles.video}
            onPlaying={() => setPlaying(true)}
          />
          {poster && !playing && <Image src={poster} alt={title} className={styles.poster} />}
        </>
      )}
    </div>
  );

  const sponsorBadge =
    typeof sponsor === 'number' && sponsor > 0 ? (
      <div className={cn('p-xs', styles.sponsor)}>Featured</div>
    ) : null;

  const link = (
    <SmartLink
      className={styles.image}
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={handlePreview}
      aria-label={title}
    >
      {media}
      {sponsorBadge}
      <div className={styles.arrow}>
        <Arrow className="icon" />
      </div>
    </SmartLink>
  );

  const titleLink = (
    <SmartLink className={cn(styles.title, 'p')} href={href} onClick={handlePreview}>
      {title}
    </SmartLink>
  );

  const creditSpans = credits?.map((c, i) => (
    <span key={c.id}>
      {c.url ? (
        <SmartLink
          href={c.url.includes('?aff=') ? c.url : `${c.url}${c.url.includes('?') ? '&' : '?'}utm_source=lenis`}
        >
          {c.name}
        </SmartLink>
      ) : (
        <span>{c.name}</span>
      )}
      {i < credits.length - 1 && <span>, </span>}
    </span>
  ));

  return (
    <div className={cardCls}>
      {link}
      <div className={styles.inner}>
        {titleLink}
        <div className={cn('p-r', styles.credits)}>{creditSpans}</div>
      </div>
    </div>
  );
}
