import React from 'react';

// Maison Lumière — design tokens, theme, fonts, accent system, hash router.

// Accent presets — bordeaux (default), champagne, midnight.
// Each accent has bg/fg pair for buttons + on-light surface use.
const ACCENTS = {
  bordeaux:  { bg: '#5C1F2A', fg: '#F4EBDD', tint: 'rgba(92,31,42,0.08)', soft: 'rgba(92,31,42,0.18)' },
  champagne: { bg: '#9C7A2A', fg: '#F4EBDD', tint: 'rgba(156,122,42,0.08)', soft: 'rgba(156,122,42,0.20)' },
  midnight:  { bg: '#14182E', fg: '#F4EBDD', tint: 'rgba(20,24,46,0.06)', soft: 'rgba(20,24,46,0.16)' },
};

const TOKENS = {
  bg:    '#F4EBDD',     // pearl
  card:  '#FBF6EC',     // lighter card
  ink:   '#1A1416',     // near-black warm
  sub:   'rgba(26,20,22,0.62)',
  mute:  'rgba(26,20,22,0.42)',
  rule:  'rgba(26,20,22,0.14)',
  gold:  '#C9A664',     // champagne secondary (always present as flourish)
  goldSoft: 'rgba(201,166,100,0.20)',
  display: '"Cormorant Garamond", "Times New Roman", serif',
  body:    '"Hanken Grotesk", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  mono:    'ui-monospace, "SF Mono", Menlo, monospace',
};

// ─── Theme context ─────────────────────────────────────────────────────
const ThemeCtx = React.createContext({ ...TOKENS, accent: ACCENTS.bordeaux });

function useTheme() { return React.useContext(ThemeCtx); }

function ThemeProvider({ accentKey = 'bordeaux', children }) {
  const theme = React.useMemo(() => ({ ...TOKENS, accent: ACCENTS[accentKey] || ACCENTS.bordeaux, accentKey }), [accentKey]);
  return <ThemeCtx.Provider value={theme}>{children}</ThemeCtx.Provider>;
}

// ─── Hash router ───────────────────────────────────────────────────────
function useHashRoute() {
  const get = () => (typeof window !== 'undefined' ? window.location.hash.replace(/^#\/?/, '') : '') || 'home';
  const [route, setRoute] = React.useState(get);
  React.useEffect(() => {
    const onChange = () => {
      setRoute(get());
      // Scroll the frame content to top on route change.
      const scroller = document.querySelector('[data-ml-scroll]');
      if (scroller) scroller.scrollTop = 0;
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return [route, (next) => { window.location.hash = '/' + next; }];
}

function nav(to) {
  window.location.hash = '/' + to;
}

// Fonts injected once.
if (typeof document !== 'undefined' && !document.getElementById('ml-fonts')) {
  const link = document.createElement('link');
  link.id = 'ml-fonts';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap';
  document.head.appendChild(link);
}

export { ACCENTS, TOKENS, ThemeCtx, ThemeProvider, nav, useHashRoute, useTheme };
