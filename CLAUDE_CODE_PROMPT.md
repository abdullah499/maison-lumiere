# Claude Code Handoff — Dental Clinic Demo (Production Build)

## Project context

This is a finished design mockup for **Maison Lumière**, a fictional Manhattan cosmetic dental clinic. It's the showcase build for the **$18K "Dominate" tier** of my web design agency for dental clinics. I'll use this as a public demo on my agency's site so prospects can see what they're buying.

The project is a multi-page React SPA, currently rendered via in-browser Babel from inline JSX files. Your job is purely **production build prep** — convert it to a precompiled, optimized static site I can host on Netlify with fast first-load performance.

The design, copy, layout, components, colors, typography, animations, interactions, and content are **FINAL and APPROVED**. Do not change them.

---

## 🚫 STRICT RULES — DO NOT VIOLATE

1. **DO NOT change ANY design.** No colors, no fonts, no spacing, no layouts, no component structures, no visual styling whatsoever.
2. **DO NOT change ANY copy or text content.** Every word stays exactly as written, including the conversion-optimized landing page (`pages-features/landing.jsx`) which was carefully written using the 6P's framework (Problem → Promise → Proof → Picture → Push → Price).
3. **DO NOT add, remove, rename, or reorder any pages, components, or features.**
4. **DO NOT "improve" anything visually** — no "while I'm here" UX suggestions, no a11y rewrites that change appearance, no font swaps, no responsive tweaks, no animation changes.
5. **DO NOT touch `<image-slot>` placeholders or any user-facing assets.**
6. **DO NOT modify the Tweaks panel or its persistence protocol.**
7. **DO NOT replace the dental clinic's content** with your own placeholder/lorem ipsum content. The fictional patient names, testimonials, prices, and addresses stay exactly as-is.
8. If you think something should change visually, **STOP and ask me first.** Do not act unilaterally.

---

## ✅ WHAT YOU SHOULD DO

The current setup uses in-browser Babel + `<script type="text/babel">` to compile JSX at runtime. This causes a 2–4 second blank-screen delay on first load over mobile data. Convert it to a precompiled production build, nothing more.

### Required tasks

1. **Set up a Vite project** (preferred) or esbuild. Vite is simpler and matches the existing React 18 + JSX pattern.
   - Vite config should:
     - Precompile all `.jsx` files to plain JS at build time
     - Bundle them into optimized chunks (code-split where natural; do not force aggressive splitting)
     - Output a static `dist/` folder
     - Preserve the exact same runtime behavior as the current `index.html`
   - Use React 18.3.1, React-DOM 18.3.1 (npm versions, same as the unpkg CDN currently used).
   - Use the `@vitejs/plugin-react` plugin so JSX compiles cleanly.

2. **Replace the unpkg React + Babel CDN `<script>` tags** in `index.html` with bundled imports. Same React versions, just bundled via npm.

3. **Keep all JSX files in their current folder structure.** Specifically:
   ```
   /
   ├── index.html
   ├── app.jsx
   ├── tokens.jsx
   ├── components.jsx
   ├── features.jsx
   ├── nav.jsx
   ├── desktop-nav.jsx
   ├── brand-directions.jsx
   ├── ios-frame.jsx
   ├── tweaks-panel.jsx
   ├── image-slot.js                 (web component, plain JS — keep as-is)
   ├── pages/
   │   ├── home.jsx
   │   ├── services.jsx
   │   ├── service-detail.jsx
   │   ├── about.jsx
   │   ├── insurance.jsx
   │   ├── reviews.jsx
   │   ├── journal.jsx
   │   └── contact.jsx
   ├── pages-desktop/
   │   ├── home.jsx
   │   ├── services-about.jsx
   │   └── tools.jsx
   └── pages-features/
       ├── finder.jsx
       ├── calculator.jsx
       ├── compare.jsx
       ├── gallery.jsx
       ├── journey.jsx
       └── landing.jsx                ★ The conversion landing page — DO NOT TOUCH
   ```
   Do not consolidate, split, rename, or reorganize these files.

4. **Preserve the load order** defined in the current `index.html`:
   ```
   tokens.jsx → components.jsx → features.jsx → nav.jsx →
   pages/*.jsx → desktop-nav.jsx → pages-desktop/*.jsx →
   pages-features/*.jsx → ios-frame.jsx → tweaks-panel.jsx → app.jsx
   ```
   The order matters because each file assigns its exports to `window` for the next file to consume. You'll need to convert this pattern to proper ES module imports for Vite to bundle correctly (see #5).

5. **Handle the `window.X = X` global-export pattern.** The current code uses `Object.assign(window, { ComponentA, ComponentB })` at the bottom of each file to share components between Babel scripts. You'll need to:
   - Convert each `Object.assign(window, {...})` to named ES module exports.
   - Add the corresponding `import { ComponentA } from './path-to-file.jsx'` statements at the top of files that use them.
   - **Do NOT refactor component internals.** Only adjust the boundaries (top imports + bottom exports). Function bodies, JSX, styles, props — all stay byte-for-byte.
   - The components currently exported globally include (non-exhaustive — grep `Object.assign(window` for the full list):
     - From `tokens.jsx`: `ACCENTS, TOKENS, ThemeCtx, useTheme, ThemeProvider, useHashRoute, nav`
     - From `components.jsx`: `MLButton, SubscribeButton, Eyebrow, SectionHead, Stripe, Monogram, Rule, Ornament, BeforeAfter, FAQItem, Stars`
     - From `features.jsx`: `ReviewsWidget` (and any others)
     - From each page file: the page component itself (e.g. `Landing`, `Home`, `Services`, etc.)
     - From `tweaks-panel.jsx`: `TweaksPanel, useTweaks, TweakSection, TweakRow, TweakRadio, TweakSlider, TweakToggle, TweakColor, etc.`
     - From `ios-frame.jsx`: `IOSDevice`
   - The `app.jsx` file is the entry point — it does `ReactDOM.createRoot(...).render(<App />)`. After conversion, `index.html` should just load the Vite-bundled entry.

6. **Keep `image-slot.js`** loaded as-is. It's a vanilla web component (`customElements.define`), not JSX. Either:
   - Import it as a side-effect in `app.jsx`: `import './image-slot.js'`, OR
   - Keep the `<script src="image-slot.js"></script>` tag in `index.html` and copy the file to `dist/` during build.

7. **Add a `netlify.toml`** with:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```
   The SPA redirect is needed because the app uses hash routing — but better safe with the catch-all for any direct path hits.

8. **Add minimal production hygiene** (objective best practices, not design changes):
   - `<meta name="description" content="TODO">` in `index.html` head
   - `<meta property="og:title" content="TODO">`, `og:description`, `og:image` — leave content as `"TODO"` for me to fill in
   - A blank `favicon.ico` placeholder (or `favicon.svg` — your call). The existing project has no favicon.
   - Set `<html lang="en">` (already is — leave it).
   - **Nothing else.** No analytics, no tracking pixels, no fonts changes, no SEO content changes, no accessibility ARIA additions that weren't already there.

9. **Verify the production build runs identically to the dev version.**
   - Run `npm run build`, open `dist/index.html` (via `npm run preview` or any static server — `file://` won't work because of module loading).
   - Click through every route: `#/`, `#/services`, `#/services/veneers`, `#/about`, `#/insurance`, `#/reviews`, `#/journal`, `#/contact`, `#/finder`, `#/calculator`, `#/compare`, `#/gallery`, `#/journey`, `#/landing`.
   - Toggle the Tweaks panel — verify the Mobile/Desktop view toggle and the accent color (Bordeaux/Champagne/Midnight) all work.
   - Verify the landing page (`#/landing`) renders pixel-identical to the dev version. **This is the page I'll show prospects — it must look perfect.** Specifically check:
     - The 3-step hero form (concern → name/phone → confirm)
     - The countdown timer in the Push section actually counts down
     - The BeforeAfter slider drags smoothly
     - The FAQ accordion opens/closes
     - The testimonial cards have image placeholders (these stay as placeholders)
   - If anything renders differently in production vs. dev, **fix the build pipeline**, NOT the source.

10. **Write a `README.md`** at the project root with:
    - One paragraph about what this project is
    - Dev: `npm install && npm run dev`
    - Build: `npm run build`
    - Preview: `npm run preview`
    - Deploy: drag-drop the `dist/` folder onto Netlify, OR connect the repo and let Netlify auto-build via the `netlify.toml`
    - Note: "Design and content are frozen — see CLAUDE_CODE_PROMPT.md for the original handoff brief"

11. **First-load performance target**: under 1.5 seconds to interactive on a fast 3G connection (Chrome DevTools throttle). The current in-browser-Babel version takes 3–5 seconds; you should comfortably hit <1.5s with Vite's default optimizations. No need for fancy lazy-loading or service workers — just remove the Babel overhead and ship optimized JS.

---

## 📦 Deliverable

A working `npm run build` that outputs a `dist/` folder I can drag-drop into Netlify. First page load should be ≤1.5 seconds on a decent connection. Everything else looks and behaves identical to what's in the source folder.

Hand back:
- The Vite project files (`vite.config.js`, `package.json`, `index.html`, all source files unchanged-except-imports)
- A clean `dist/` folder from `npm run build`
- The `netlify.toml`
- The `README.md`

---

## ❓ When in doubt

**Ask.** Do not assume. The design and content are sacred — only the build pipeline changes. If a Vite quirk requires a code change to a `.jsx` file beyond the imports/exports boundary, flag it and ask before changing.

The landing page (`pages-features/landing.jsx`) is the most important page in the project — it's the one prospects will see first. If anything about it doesn't survive the build cleanly, stop and ask me before touching it.

---

## 🎯 The single most important thing

The landing page route — `index.html#/landing` — must render **byte-for-byte identical** in the production build as in the current dev build. That's the page that closes deals.
