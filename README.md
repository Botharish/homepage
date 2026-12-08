# RILLIX creative studio

Next.js App Router website with the supplied Floo scroll animation customized for RILLIX.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

- `/`: animated RILLIX studio homepage
- `/podcasting`: podcast production
- `/launch-video`: launch video and tech media
- `/about`: studio approach
- `/contact`: project brief download (local only; no submission backend)

The homepage component lives in `components/ui/floo-landing-scroll.tsx`. Its scenic backgrounds and fonts load from external hosts. The production cards illustrate a workflow and are not live project data.

## Validate

```bash
npm run typecheck
npm run build
```
