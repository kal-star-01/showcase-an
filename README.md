# showcase-an

A smooth-scroll marketing site for the Lenis scroll library, built with React + Vite.
- [Demo](https://showcase-an.vercel.app/)
## Tech

- **React 18** + **React Router** — SPA routing
- **Vite** — build tooling
- **Lenis** — smooth scrolling, rAF-driven via `@darkroom.engineering/tempus`
- **GSAP** — SplitText reveals, ScrollTrigger parallax, cursor easing
- **Three.js / @react-three/fiber / drei** — WebGL scene (shader particles + GLB arm models)
- **Zustand** — global store for Lenis instance, scroll thresholds, and intro state
- **ESLint + eslint-plugin-boundaries** — enforces the layered architecture (`shared` / `feature` / `neverImport`)

## Structure

```
src/
  main.jsx            entry
  App.jsx             routes
  components/         shared UI (cursor, scrollbar, intro, footer, WebGL, ...)
  data/               shared content
  lib/                shared hooks, math, styles maps, store
  styles/             global CSS
  features/home/      home page feature
```

## Scripts

```
npm run dev      # start dev server
npm run build    # production build
npm run lint     # lint (incl. boundaries rules)
```
