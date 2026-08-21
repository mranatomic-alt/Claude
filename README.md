# Academic Maths Promo (Remotion)

A 15-second, vertical (9:16) promo video for an academic maths course, built with [Remotion](https://www.remotion.dev/).

- Composition: `AcademicMathsPromo`
- Duration: 360 frames @ 24 fps (15s)
- Size: 1080×1920

## Development

```bash
npm install
npm start        # opens Remotion Studio
```

## Render

```bash
npm run build     # renders out/academic-maths-promo.mp4
npm run still     # renders a single preview frame as PNG
```

## Structure

- `src/Root.tsx` — registers the `AcademicMathsPromo` composition.
- `src/PromoVideo.tsx` — the video: intro title, floating maths symbols, topic list, and call-to-action.
- `src/index.ts` — Remotion entry point.
