import { footer as styles } from '../lib/styles.js';
import cn from '../lib/cn.js';
import SmartLink from './SmartLink.jsx';
import Button from './Button.jsx';
import Arrow from './Arrow.jsx';

export default function Footer({ theme = 'light' }) {
  const desktopTop = cn(styles.top, 'dr-layout-grid desktop-only');
  const firstDesktop = cn(styles['first-line'], 'h1 vh');
  const firstLine = (
    <p className={firstDesktop}>
      Lenis is <br />
      <span className="contrast">Open source</span>
    </p>
  );
  const lastDesktop = cn(styles['last-line'], 'h1 vh');
  const lastLine = (
    <p className={lastDesktop}>
      open to <span className="mobile-only">&nbsp;</span> features <br /> and sponsors
    </p>
  );
  const desktop = (
    <div className={desktopTop}>
      {firstLine}
      {lastLine}
      <Button className={styles.cta} icon={<Arrow />} href="/sponsor">
        Become a sponsor
      </Button>
    </div>
  );

  const mobileTop = cn(styles.top, 'dr-layout-block mobile-only');
  const mobile = (
    <div className={mobileTop}>
      <p className={cn(styles['first-line'], 'h1')}>
        Lenis is <br />
        <span className="contrast">Open source</span>
      </p>
      <p className={cn(styles['last-line'], 'h1')}>
        open to features <br /> and sponsors
      </p>
      <Button className={styles.cta} icon={<Arrow />} href="/sponsor">
        Become a sponsor
      </Button>
    </div>
  );

  const bottom = (
    <div className={styles.bottom}>
      <div className={styles.links}>
        <SmartLink
          className={cn(styles.link, 'link p-xs')}
          href="https://github.com/darkroomengineering/lenis"
        >
          GitHub
        </SmartLink>
        <SmartLink className={cn(styles.link, 'link p-xs')} href="https://twitter.com/LenisSmooth">
          X
        </SmartLink>
        <SmartLink
          className={cn(styles.link, 'link p-xs')}
          href="https://www.linkedin.com/company/lenis-smooth"
        >
          LinkedIn
        </SmartLink>
        <SmartLink className={cn(styles.link, 'link p-xs')} href="mailto:clement@lenis.dev">
          Mail
        </SmartLink>
        <SmartLink
          className={cn(styles.link, 'link desktop-only p-xs')}
          href="https://darkroom.engineering/"
        >
          darkroom.engineering
        </SmartLink>
      </div>
    </div>
  );

  return (
    <footer className={styles.footer} data-theme={theme}>
      {desktop}
      {mobile}
      {bottom}
    </footer>
  );
}
