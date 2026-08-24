import { useEffect, useRef, useState } from 'react';
import useStore from '../../../lib/store.js';
import { home as styles, intro as introStyles } from '../../../lib/styles.js';
import cn from '../../../lib/cn.js';
import { useRect, useWindowSize, useScroll } from '../../../lib/hooks.js';
import { clamp, mapRange } from '../../../lib/math.js';
import Layout from '../../../components/Layout.jsx';
import Reveal from '../../../components/Reveal.jsx';
import AppearTitle from '../../../components/AppearTitle.jsx';
import Parallax from '../../../components/Parallax.jsx';
import HorizontalSlides from '../../../components/HorizontalSlides.jsx';
import ShowcaseCard from '../../../components/ShowcaseCard.jsx';
import FeatureCards from '../../../components/FeatureCards.jsx';
import WebGL from '../../../components/WebGL.jsx';
import Button from '../../../components/Button.jsx';
import SmartLink from '../../../components/SmartLink.jsx';
import Arrow from '../../../components/Arrow.jsx';
import Wordmark from '../../../components/Wordmark.jsx';
import { WORDMARK_DESKTOP, WORDMARK_MOBILE } from '../../../components/wordmark-data.js';
import { SHOWCASE } from '../../../data/showcase.js';
import { usePageMeta } from '../../../lib/usePageMeta.js';

function HeroTitle({ className }) {
  const introOut = useStore((s) => s.introOut);
  return (
    <div className={className}>
      <Wordmark paths={WORDMARK_DESKTOP} fill="var(--color-pink)" isLoaded />
      <Wordmark
        paths={WORDMARK_MOBILE}
        fill="var(--color-pink)"
        className={cn(introOut && introStyles.translate, introStyles.mobile)}
        isLoaded
      />
    </div>
  );
}

export default function Home() {
  usePageMeta({ title: 'Lenis – Smooth Scroll' });
  const [scrolled, setScrolled] = useState(false);
  const solRef = useRef(null);
  const [setSolRect, solRect] = useRect();
  const { height } = useWindowSize();
  const introOut = useStore((s) => s.introOut);
  const [theme, setTheme] = useState('dark');
  const lenis = useStore((s) => s.lenis);
  const addThreshold = useStore((s) => s.addThreshold);

  const [setWhyRef, whyRect] = useRect();
  const [setCardsRef, cardsRect] = useRect();
  const [setIntroRef, introRect] = useRect();
  const [setFeaturesRef, featuresRect] = useRect();

  useScroll(({ scroll }) => {
    setScrolled(scroll > 10);
    if (!solRect || !solRect.top) return;
    const start = solRect.top + 0.5 * height;
    const end = solRect.top + solRect.height - height;
    const p1 = clamp(0, mapRange(start, end, scroll, 0, 1), 1);
    const p2 = clamp(0, mapRange(0, 0.6, p1, 0, 1), 1);
    const p3 = clamp(0, mapRange(0.5449999999999999, 1, p1, 0, 1), 1);
    setTheme(p3 === 1 ? 'light' : 'dark');
    if (solRef.current) {
      solRef.current.style.setProperty('--progress1', p2);
      solRef.current.style.setProperty('--progress2', p3);
      if (p1 === 1) solRef.current.style.setProperty('background-color', 'currentColor');
      else solRef.current.style.removeProperty('background-color');
    }
  });

  useEffect(() => {
    addThreshold({ id: 'top', value: 0 });
  }, [addThreshold]);

  useEffect(() => {
    if (!whyRect) return;
    const e = whyRect.top - height / 2;
    addThreshold({ id: 'why-start', value: e });
    addThreshold({ id: 'why-end', value: e + whyRect.height });
  }, [whyRect, addThreshold, height]);

  useEffect(() => {
    if (!cardsRect) return;
    const e = cardsRect.top - height / 2;
    addThreshold({ id: 'cards-start', value: e });
    addThreshold({ id: 'cards-end', value: e + cardsRect.height });
    addThreshold({ id: 'red-end', value: e + cardsRect.height + height });
  }, [cardsRect, addThreshold, height]);

  useEffect(() => {
    if (!introRect) return;
    addThreshold({ id: 'light-start', value: introRect.top - height });
  }, [introRect, addThreshold, height]);

  useEffect(() => {
    if (!featuresRect) return;
    addThreshold({ id: 'features', value: featuresRect.top });
  }, [featuresRect, addThreshold]);

  useEffect(() => {
    addThreshold({ id: 'end', value: lenis?.limit });
  }, [lenis?.limit, addThreshold]);

  const canvas = (
    <div className={styles.canvas}>
      <WebGL />
    </div>
  );

  const scrollHint = cn(
    'desktop-only',
    styles['scroll-hint'],
    scrolled && styles.hide,
    introOut && styles.show
  );
  const heroBottom = (
    <div className={cn(styles.bottom, 'dr-layout-grid')}>
      <div className={scrollHint}>
        <div className={styles.text}>
          <Reveal introOut={introOut}>
            <p>scroll</p>
          </Reveal>
          <Reveal introOut={introOut}>
            <p> to explore</p>
          </Reveal>
        </div>
      </div>
      <h1 className={cn(styles.description, 'p-s')}>
        <Reveal introOut={introOut}>
          <p className="p-s">The smooth scroll library</p>
        </Reveal>
        <Reveal introOut={introOut}>
          <p className="p-s">
            by{' '}
            <SmartLink className="underline" href="https://darkroom.engineering">
              darkroom.engineering
            </SmartLink>
          </p>
        </Reveal>
      </h1>
      <div className={cn(styles.cta, styles.documentation, introOut && styles.in)}>
        <Button
          className={cn(styles.cta, styles.documentation, introOut && styles.in)}
          icon={<Arrow />}
          href="https://github.com/darkroomengineering/lenis/blob/main/README.md"
        >
          documentation
        </Button>
      </div>
      <div className={cn(styles.cta, styles.sponsor, introOut && styles.in)}>
        <Button
          className={cn(styles.cta, styles.sponsor, introOut && styles.in)}
          icon={<Arrow className="icon" />}
          href="/showcase"
        >
          showcase
        </Button>
      </div>
    </div>
  );

  const hero = (
    <section className={styles.hero}>
      <div className="dr-layout-grid-inner">
        <HeroTitle className={styles.title} />
        <span className={styles.sub}>
          <Reveal introOut={introOut}>
            <h2 className={cn('h3', styles.subtitle)}>Smooth Scroll</h2>
          </Reveal>
        </span>
      </div>
      {heroBottom}
    </section>
  );

  const why = (
    <section className={styles.why} data-lenis-scroll-snap-align="start">
      <div className="dr-layout-grid">
        <h2 className={cn(styles.sticky, 'h2')}>
          <AppearTitle>Why smooth scroll?</AppearTitle>
        </h2>
        <aside className={styles.features} ref={setWhyRef}>
          <div className={styles.feature}>
            <p className="p">
              Smooth scroll used to be a hard sell — hacky, heavy, inaccessible. Not anymore. Lenis
              settled the debate and quietly became the standard behind some of the web’s most
              ambitious work. Here’s what it unlocks for your sites.
            </p>
          </div>
          <div className={styles.feature}>
            <h3 className={cn(styles.title, 'h4')}>Create more immersive interfaces</h3>
            <p className="p">
              Unlock the creative potential and impact of your web experiences. Smoothing the scroll
              pulls users into the flow of the experience that feels so substantial that they forget
              they’re navigating a web page.
            </p>
          </div>
          <div className={styles.feature}>
            <h3 className={cn(styles.title, 'h4')}>One feel, every input</h3>
            <p className="p">
              Wheel, trackpad, or touch — Lenis gives everyone the same silky scroll. Dial in exactly
              how heavy, fast, or responsive it should feel, and it stays consistent across every
              device. Magic!
            </p>
          </div>
          <div className={styles.feature}>
            <h3 className={cn(styles.title, 'h4')}>Make your animations flawless</h3>
            <p className="p">
              Those jumps and delays in scroll-linked animations come from browsers running effects
              asynchronously with native scroll. Lenis was built to keep WebGL and the DOM perfectly
              in sync — so everything moves together, frame for frame.
            </p>
          </div>
          <div className={styles.feature}>
            <h3 className={cn(styles.title, 'h4')}>Ship it in a single line</h3>
            <p className="p">
              One call to <code>new Lenis()</code> and you’re done. Prefer no-code? Drop in the
              Framer plugin. Either way: no CSS transforms, no hijacked scrollbars, no accessibility
              trade-offs.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );

  const cardCta = (
    <div className={cn(styles.card, styles.ctaSlide)}>
      <p className={cn('p', styles.ctaHint)}>Want to see more?</p>
      <Button className={styles.showcaseCta} icon={<Arrow className="icon" />} href="/showcase">
        explore the showcase
      </Button>
      <p className={cn('p', styles.ctaHint)}>
        Need a site like these?{' '}
        <SmartLink className="underline" href="https://darkroom.engineering/contact">
          Work with darkroom
        </SmartLink>
      </p>
    </div>
  );

  const rethink = (
    <section className={styles.rethink}>
      <div className={cn('dr-layout-grid', styles.pre)}>
        <div className={styles.highlight} data-lenis-scroll-snap-align="start">
          <Parallax speed={-0.5}>
            <p className="h2">
              <AppearTitle>Lenis runs the web</AppearTitle>
            </p>
          </Parallax>
        </div>
        <div className={styles.comparison}>
          <Parallax speed={0.5}>
            <p className="p">
              What began as an internal tool for syncing WebGL and the DOM is now the default smooth
              scroll across the industry — even powering libraries like{' '}
              <SmartLink
                className="contrast semi-bold"
                href="https://github.com/locomotivemtl/locomotive-scroll"
              >
                Locomotive Scroll
              </SmartLink>
              . The smoothness was a happy accident. So we open-sourced the whole thing.
            </p>
          </Parallax>
        </div>
      </div>
      <div className={styles.cards} ref={setCardsRef}>
        <HorizontalSlides>
          {SHOWCASE.map((item, i) => (
            <ShowcaseCard {...item} priority={i < 2} key={item.title} className={styles.card} />
          ))}
          {cardCta}
        </HorizontalSlides>
      </div>
    </section>
  );

  const setSolutionRef = (n) => {
    solRef.current = n;
    setSolRect(n);
  };
  const solution = (
    <section ref={setSolutionRef} className={styles.solution}>
      <div className={styles.inner}>
        <div className={styles.zoom}>
          <h2 className={cn(styles.first, 'h1 vh')}>
            so we built <br />
            <span className="contrast">web scrolling</span>
          </h2>
          <h2 className={cn(styles.enter, 'h3 vh')}>
            Enter <br /> Lenis
          </h2>
          <h2 className={cn(styles.second, 'h1 vh')}>As it should be</h2>
        </div>
      </div>
    </section>
  );

  const featuring = (
    <section className={styles.featuring} data-theme="light" ref={setIntroRef}>
      <div className={styles.inner}>
        <div className={cn('dr-layout-block', styles.intro)}>
          <p className="p-l">
            Lenis is a free,{' '}
            <SmartLink
              className="contrast semi-bold"
              href="https://github.com/darkroomengineering/lenis"
            >
              open-source library
            </SmartLink>{' '}
            that turns native scroll into a silky, controllable experience in a single line of code.
            Go no-code with the{' '}
            <SmartLink className="contrast semi-bold" href="https://lenis.framer.website/">
              Framer plugin
            </SmartLink>
            , and keep everything accessible and under 4kb. Made by{' '}
            <SmartLink className="contrast semi-bold" href="https://darkroom.engineering">
              darkroom.engineering
            </SmartLink>
            .
          </p>
          <p className={cn('p', styles.introCtas)}>
            Using Lenis in your project?{' '}
            <SmartLink className="contrast semi-bold" href="/sponsor">
              Sponsor it
            </SmartLink>{' '}
            or{' '}
            <SmartLink className="contrast semi-bold" href="https://darkroom.engineering/contact">
              work with darkroom
            </SmartLink>
            .
          </p>
        </div>
      </div>
    </section>
  );

  const featureCards = (
    <section ref={setFeaturesRef}>
      <FeatureCards />
    </section>
  );

  return (
    <Layout theme={theme} className={styles.home}>
      {canvas}
      {hero}
      {why}
      {rethink}
      {solution}
      {featuring}
      {featureCards}
    </Layout>
  );
}
