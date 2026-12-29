# False Saint — Underground Techno Festival (Static Build)

A high-fidelity static recreation of `https://falsesaint.space/` built with Vite, TypeScript, Three.js, Canvas 2D/WebGL, and the Web Audio API.

## Build

```bash
npm install
npm run build
```

This compiles and bundles the static site into `dist/`.

## Serve locally

Opening `dist/index.html` directly from the disk may block ES modules or fonts in some browsers. Serve `dist/` with any static HTTP server:

```bash
npx serve dist
```

Or run Vite's built-in static preview:

```bash
npm run preview
```

## Notes

- All images and fonts are stored locally under `public/assets/` and copied into `dist/assets/` on build.
- Audio previews and the ambient hall drone are synthesized live with the Web Audio API after an explicit user click (Enter with sound, Sound toggle, or selecting an artist). No external recordings are faked or autoplayed.
- The Release 02 email notification form validates addresses client-side and clearly states that this is a concept recreation — no emails are sent or stored.
