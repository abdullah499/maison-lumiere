# Maison Lumière — Cosmetic Dentistry

A single-page React prototype for a cosmetic dentistry studio. No build step — JSX is transpiled in the browser via Babel Standalone, so you can host it on any static file server (GitHub Pages, Netlify, Vercel, S3 + CloudFront, etc.).

## What's inside

```
index.html               ← entry point (open this)
Responsive Mockup.html   ← presentation/marketing composite (laptop + tablet + phone)
app.jsx                  ← root + hash router + theme/tweak state
tokens.jsx               ← color/type/spacing tokens
components.jsx           ← shared UI primitives (Monogram, buttons, sections…)
nav.jsx                  ← mobile chrome (header / drawer / footer)
desktop-nav.jsx          ← desktop chrome (top nav + editorial footer)
features.jsx             ← reusable feature components used across pages
ios-frame.jsx            ← iPhone bezel + status bar (mobile preview)
tweaks-panel.jsx         ← floating "Tweaks" control panel (palette + device)
image-slot.js            ← drag-and-drop image placeholder web component
pages/                   ← mobile page components (home, services, about, …)
pages-desktop/           ← desktop versions of the same pages
pages-features/          ← Plan / Journey / Stories / tools (Finder, Calculator, …)
```

## Run locally

The simplest way — just open `index.html` in a browser. Because Babel transpilation runs in-page, you only need a static server if your browser blocks `file://` script loading.

```bash
# any of these works
python3 -m http.server 8000
npx serve .
caddy file-server --listen :8000
```

Then visit http://localhost:8000.

## Deploy to GitHub Pages

1. Create a new repo and push everything in this folder to the `main` branch.
2. Repo → **Settings** → **Pages**.
3. Source: **Deploy from a branch**.
4. Branch: `main` / folder `/ (root)`.
5. Save. After ~1 minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Deploy elsewhere

- **Netlify / Vercel** — drag the folder onto their dashboard; no build command needed (publish directory is the folder root).
- **Cloudflare Pages** — same; framework preset = "None", build command = empty, output directory = `/`.

## URL parameters

The app reads two optional query params (used by `Responsive Mockup.html`):

- `?device=mobile` or `?device=desktop` — force a layout regardless of the Tweaks panel selection.
- `?bare=1` — hide the Tweaks panel and (in mobile) the iPhone bezel, so the page can be embedded inside another device frame.

Example: `index.html?device=mobile&bare=1`

## Routing

The app uses simple hash routes — `#/home`, `#/services`, `#/about`, `#/plan`, `#/journey`, `#/stories`, `#/insurance`, `#/journal`, `#/contact`, plus tool pages `#/finder`, `#/calculator`, `#/compare`, `#/gallery`, `#/reviews`. No server rewrites needed.

## Notes

- Fonts (Cormorant Garamond, Hanken Grotesk) load from Google Fonts.
- React 18.3.1 + Babel Standalone 7.29.0 load from unpkg with SRI pinning — no offline mode out of the box. If you need offline, swap to local copies and drop the `integrity` attributes accordingly.
- All copy and imagery on the site are placeholders — see the `image-slot` drop targets to swap in real photography.
