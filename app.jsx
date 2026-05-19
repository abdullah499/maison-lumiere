import React from 'react';
import ReactDOM from 'react-dom/client';
import { DesktopFooter, DesktopHeader } from './desktop-nav.jsx';
import { IOSDevice } from './ios-frame.jsx';
import { Drawer, Footer, Header } from './nav.jsx';
import { DHome } from './pages-desktop/home.jsx';
import { DAbout, DServiceDetail, DServices } from './pages-desktop/services-about.jsx';
import { DContact, DInsurance, DJournal, DReviews } from './pages-desktop/tools.jsx';
import { Calculator } from './pages-features/calculator.jsx';
import { Compare } from './pages-features/compare.jsx';
import { Finder } from './pages-features/finder.jsx';
import { Gallery } from './pages-features/gallery.jsx';
import { Journey } from './pages-features/journey.jsx';
import { Landing } from './pages-features/landing.jsx';
import { About } from './pages/about.jsx';
import { Contact } from './pages/contact.jsx';
import { Home } from './pages/home.jsx';
import { Insurance } from './pages/insurance.jsx';
import { Journal } from './pages/journal.jsx';
import { Reviews } from './pages/reviews.jsx';
import { ServiceDetail } from './pages/service-detail.jsx';
import { Services } from './pages/services.jsx';
import { ACCENTS, ThemeProvider, useHashRoute, useTheme } from './tokens.jsx';
import { TweakRadio, TweakRow, TweakSection, TweaksPanel, useTweaks } from './tweaks-panel.jsx';
import './image-slot.js';

// Maison Lumière — app shell. Hash router + responsive device frame + Tweaks.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "bordeaux",
  "device": "auto"
}/*EDITMODE-END*/;

// Hook that tracks whether the viewport is narrow enough to be treated as mobile.
function useViewportIsMobile(breakpoint = 900) {
  const get = () => typeof window !== 'undefined' && window.innerWidth < breakpoint;
  const [isMobile, setIsMobile] = React.useState(get);
  React.useEffect(() => {
    const onResize = () => setIsMobile(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);
  return isMobile;
}

// ─── Routers ───────────────────────────────────────────────────────────
function MobilePageRouter() {
  const [route] = useHashRoute();
  const page = route.split('/')[0];
  switch (page) {
    case 'services':   return <Services />;
    case 'service':    return <ServiceDetail />;
    case 'about':      return <About />;
    case 'insurance':  return <Insurance />;
    case 'reviews':    return <Reviews />;
    case 'journal':    return <Journal />;
    case 'contact':    return <Contact />;
    case 'finder':     return <Finder compact />;
    case 'calculator': return <Calculator compact />;
    case 'compare':    return <Compare compact />;
    case 'gallery':    return <Gallery compact />;
    case 'journey':    return <Journey compact />;
    case 'landing':    return <Landing compact />;
    case 'home':
    default:           return <Home />;
  }
}

function DesktopPageRouter() {
  const [route] = useHashRoute();
  const page = route.split('/')[0];
  switch (page) {
    case 'services':   return <DServices />;
    case 'service':    return <DServiceDetail />;
    case 'about':      return <DAbout />;
    case 'insurance':  return <DInsurance />;
    case 'reviews':    return <DReviews />;
    case 'journal':    return <DJournal />;
    case 'contact':    return <DContact />;
    case 'finder':     return <Finder />;
    case 'calculator': return <Calculator />;
    case 'compare':    return <Compare />;
    case 'gallery':    return <Gallery />;
    case 'journey':    return <Journey />;
    case 'landing':    return <Landing />;
    case 'home':
    default:           return <DHome />;
  }
}

// ─── Mobile shell ──────────────────────────────────────────────────────
function MobileShell() {
  const t = useTheme();
  const [route] = useHashRoute();
  const [menuOpen, setMenuOpen] = React.useState(false);
  return (
    <div style={{
      width: '100%', height: '100%', background: t.bg,
      display: 'flex', flexDirection: 'column', position: 'relative',
      fontFamily: t.body, color: t.ink,
    }}>
      <Header onMenu={() => setMenuOpen(true)} route={route} />
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} route={route} />
      <div data-ml-scroll style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', WebkitOverflowScrolling: 'touch' }}>
        <MobilePageRouter />
        <Footer />
      </div>
    </div>
  );
}

// ─── Desktop browser frame (fixed 1440×900, scales to fit viewport) ────
function DesktopBrowserFrame({ children }) {
  const W = 1440, H = 900;
  const [scale, setScale] = React.useState(0.6);
  React.useEffect(() => {
    const update = () => {
      const padX = 24, padY = 24;
      const vw = window.innerWidth - padX * 2;
      const vh = window.innerHeight - padY * 2;
      setScale(Math.min(vw / W, vh / H, 1));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return (
    <div style={{
      minHeight: '100vh', width: '100%', background: '#1a1416',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, boxSizing: 'border-box',
    }}>
      {/* Sizing wrapper takes scaled dimensions so flex centering uses true visual size */}
      <div style={{ width: W * scale, height: H * scale, flexShrink: 0 }}>
        <div style={{
          width: W, height: H, transform: `scale(${scale})`,
          transformOrigin: 'top left',
          boxShadow: '0 50px 120px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,0,0,0.06)',
          borderRadius: 14, overflow: 'hidden', background: '#F4EBDD',
          display: 'flex', flexDirection: 'column',
        }}>
          {/* Browser chrome */}
          <div style={{
            flexShrink: 0, height: 42, background: '#2a2426',
            display: 'flex', alignItems: 'center', padding: '0 18px', gap: 12,
          }}>
            <div style={{ display: 'flex', gap: 7 }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ED6A5E' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#F4BF50' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#61C554' }} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginLeft: 14, color: 'rgba(244,235,221,0.5)', fontSize: 14 }}>
              <span>‹</span><span>›</span><span style={{ marginLeft: 4 }}>↻</span>
            </div>
            <div style={{
              flex: 1, maxWidth: 560, margin: '0 auto', height: 28, borderRadius: 8,
              background: '#1a1416', border: '1px solid rgba(244,235,221,0.10)',
              display: 'flex', alignItems: 'center', padding: '0 14px', gap: 8,
              fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
              fontSize: 12.5, color: 'rgba(244,235,221,0.75)', letterSpacing: '0.02em',
            }}>
              <span style={{ color: '#C9A664' }}>◯</span>
              <span style={{ color: 'rgba(244,235,221,0.5)' }}>https://</span>
              <span>maisonlumiere.com</span>
            </div>
            <div style={{ width: 60 }} />
          </div>
          {/* Content (scrollable) */}
          <div data-ml-scroll style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

// Desktop shell — content only (chrome is provided by DesktopBrowserFrame).
function DesktopShell() {
  const t = useTheme();
  const [route] = useHashRoute();
  return (
    <div style={{ width: '100%', background: t.bg, color: t.ink, fontFamily: t.body }}>
      <DesktopHeader route={route} />
      <DesktopPageRouter />
      <DesktopFooter />
    </div>
  );
}

// ─── Root App ──────────────────────────────────────────────────────────
function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const accentKey = ACCENTS[tweaks.accent] ? tweaks.accent : 'bordeaux';
  const viewportIsMobile = useViewportIsMobile(900);
  const isMobile = tweaks.device === 'mobile' ? true
                 : tweaks.device === 'desktop' ? false
                 : viewportIsMobile;
  // True mobile viewport: skip the simulated iOS frame and render the mobile
  // page directly. The iOS frame is a presentation device for desktop demos.
  const useNativeMobile = isMobile && viewportIsMobile;

  return (
    <ThemeProvider accentKey={accentKey}>
      {isMobile ? (
        useNativeMobile ? (
          <MobileShell />
        ) : (
          <div style={{
            minHeight: '100vh', width: '100%',
            background: '#1a1416',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px 12px', boxSizing: 'border-box',
          }}>
            <IOSDevice width={402} height={874} title="maisonlumiere.com">
              <MobileShell />
            </IOSDevice>
          </div>
        )
      ) : (
        <DesktopBrowserFrame>
          <DesktopShell />
        </DesktopBrowserFrame>
      )}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Accent color">
          <TweakRadio
            label="Palette"
            value={tweaks.accent}
            options={[
              { value: 'bordeaux',  label: 'Bordeaux' },
              { value: 'champagne', label: 'Champagne' },
              { value: 'midnight',  label: 'Midnight' },
            ]}
            onChange={(v) => setTweak('accent', v)}
          />
          <TweakRow label="Swatch">
            <div style={{ display: 'flex', gap: 6 }}>
              {Object.entries(ACCENTS).map(([k, v]) => (
                <div key={k} title={k} style={{
                  width: 22, height: 22, borderRadius: '50%', background: v.bg,
                  boxShadow: k === tweaks.accent ? `0 0 0 2px #fff, 0 0 0 3.5px ${v.bg}` : '0 0 0 1px rgba(0,0,0,0.10)',
                }} />
              ))}
            </div>
          </TweakRow>
        </TweakSection>

        <TweakSection label="Device">
          <TweakRadio
            label="View"
            value={tweaks.device}
            options={[
              { value: 'auto',    label: 'Auto' },
              { value: 'mobile',  label: 'Mobile' },
              { value: 'desktop', label: 'Desktop' },
            ]}
            onChange={(v) => setTweak('device', v)}
          />
        </TweakSection>
      </TweaksPanel>
    </ThemeProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
