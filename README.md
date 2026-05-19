# Maison Lumière

Production build of the Maison Lumière cosmetic dentistry demo — a multi-page React SPA showcasing the agency's "Dominate" tier. Migrated from in-browser Babel to a precompiled Vite bundle for fast first-paint.

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

Outputs an optimized static site to `dist/`.

## Preview the production build

```sh
npm run preview
```

## Deploy to Netlify

- **Drag-and-drop**: run `npm run build` and drag the `dist/` folder onto the Netlify deploys page.
- **Auto-deploy**: connect this repo on Netlify; `netlify.toml` configures the build command, publish dir, and SPA redirect.

## Notes

Design and content are frozen. See `CLAUDE_CODE_PROMPT.md` for the original handoff brief that defined what is and isn't allowed to change.
