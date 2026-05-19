import React from 'react';
import { MLButton, Monogram } from './components.jsx';
import { Calculator } from './pages-features/calculator.jsx';
import { Compare } from './pages-features/compare.jsx';
import { Finder } from './pages-features/finder.jsx';
import { Journey } from './pages-features/journey.jsx';
import { Contact } from './pages/contact.jsx';
import { Home } from './pages/home.jsx';
import { Insurance } from './pages/insurance.jsx';
import { Journal } from './pages/journal.jsx';
import { Reviews } from './pages/reviews.jsx';
import { Services } from './pages/services.jsx';
import { nav, useTheme } from './tokens.jsx';

// Maison Lumière — site chrome (header, mobile drawer menu, footer).

const NAV_LINKS = [
  { id: 'home',      label: 'Home' },
  { id: 'services',  label: 'Services' },
  { id: 'about',     label: 'The Studio' },
  { id: 'insurance', label: 'Insurance' },
  { id: 'reviews',   label: 'Reviews' },
  { id: 'journal',   label: 'Journal' },
  { id: 'contact',   label: 'Contact' },
];

const TOOL_LINKS = [
  { id: 'finder',     label: 'Treatment Finder' },
  { id: 'calculator', label: 'Cost Calculator' },
  { id: 'compare',    label: 'Compare' },
  { id: 'gallery',    label: 'Before · After' },
  { id: 'journey',    label: 'The Journey' },
];

function Header({ onMenu, route }) {
  const t = useTheme();
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 30,
      background: `${t.bg}f0`, backdropFilter: 'blur(8px)',
      borderBottom: `1px solid ${t.rule}`,
      padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <button onClick={onMenu} aria-label="Menu" style={{
        background: 'transparent', border: 'none', cursor: 'pointer',
        width: 36, height: 36, display: 'grid', placeItems: 'center',
        margin: '-6px 0 -6px -8px', color: t.ink,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ width: 18, height: 1, background: t.ink }} />
          <div style={{ width: 18, height: 1, background: t.ink }} />
          <div style={{ width: 12, height: 1, background: t.ink }} />
        </div>
      </button>
      <a href="#/home" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <Monogram size={26} />
        <span style={{
          fontFamily: t.display, fontSize: 14, color: t.ink,
          letterSpacing: '0.22em', textTransform: 'uppercase',
        }}>Maison Lumière</span>
      </a>
      <a href="#/contact" style={{
        fontFamily: t.body, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
        color: t.accent.bg, textDecoration: 'none', fontWeight: 500,
      }}>Book</a>
    </header>
  );
}

function Drawer({ open, onClose, route }) {
  const t = useTheme();
  return (
    <>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, zIndex: 40,
        background: 'rgba(26,20,22,0.32)',
        opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity .25s ease',
      }} />
      <aside style={{
        position: 'absolute', top: 0, bottom: 0, left: 0, width: '82%', maxWidth: 340,
        zIndex: 41, background: t.bg,
        transform: open ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform .3s cubic-bezier(.2,.7,.25,1)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '8px 0 32px rgba(26,20,22,0.10)',
      }}>
        <div style={{
          padding: '20px 22px', borderBottom: `1px solid ${t.rule}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Monogram size={26} />
            <span style={{
              fontFamily: t.display, fontSize: 13, color: t.ink,
              letterSpacing: '0.22em', textTransform: 'uppercase',
            }}>Maison Lumière</span>
          </div>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            fontSize: 22, lineHeight: 1, color: t.ink, padding: 4,
          }}>×</button>
        </div>
        <nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto' }}>
          {NAV_LINKS.map((l) => {
            const active = route === l.id;
            return (
              <a
                key={l.id}
                href={`#/${l.id}`}
                onClick={onClose}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '18px 22px',
                  fontFamily: t.display, fontSize: 26, color: active ? t.accent.bg : t.ink,
                  textDecoration: 'none', fontWeight: 400, lineHeight: 1,
                  fontStyle: active ? 'italic' : 'normal',
                }}
              >
                <span>{l.label}</span>
                {active ? <span style={{ color: t.gold, fontSize: 14 }}>✦</span> : null}
              </a>
            );
          })}

          {/* Tools subsection */}
          <div style={{
            margin: '14px 22px 8px', paddingTop: 18,
            borderTop: `1px solid ${t.rule}`,
            fontSize: 10, letterSpacing: '0.26em', textTransform: 'uppercase',
            color: t.gold, fontFamily: t.body,
          }}>Tools</div>
          {TOOL_LINKS.map((l) => {
            const active = route === l.id;
            return (
              <a
                key={l.id}
                href={`#/${l.id}`}
                onClick={onClose}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 22px',
                  fontFamily: t.body, fontSize: 14,
                  letterSpacing: '0.04em',
                  color: active ? t.accent.bg : t.ink,
                  textDecoration: 'none', fontWeight: 500,
                }}
              >
                <span>{l.label}</span>
                <span style={{ color: t.mute, fontFamily: t.display, fontSize: 16 }}>→</span>
              </a>
            );
          })}
        </nav>
        <div style={{ padding: 22, borderTop: `1px solid ${t.rule}` }}>
          <MLButton variant="primary" full as="a" href="#/contact" onClick={onClose}>Book a consultation</MLButton>
          <div style={{
            marginTop: 16, fontFamily: t.body, fontSize: 11, color: t.sub,
            lineHeight: 1.6, letterSpacing: '0.04em',
          }}>
            127 Madison Avenue · Suite 04<br />
            New York, NY 10075 · By appointment
          </div>
        </div>
      </aside>
    </>
  );
}

function Footer() {
  const t = useTheme();
  return (
    <footer style={{
      background: t.ink, color: t.bg,
      padding: '48px 24px 28px', display: 'flex', flexDirection: 'column', gap: 36,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          border: `1px solid ${t.gold}`,
          display: 'grid', placeItems: 'center',
        }}>
          <span style={{ fontFamily: t.display, fontSize: 15, color: t.gold, paddingBottom: 1 }}>ML</span>
        </div>
        <span style={{
          fontFamily: t.display, fontSize: 16, letterSpacing: '0.22em',
        }}>MAISON LUMIÈRE</span>
      </div>
      <div style={{
        fontFamily: t.display, fontStyle: 'italic', fontSize: 22, lineHeight: 1.3,
        color: t.bg, maxWidth: 320, textWrap: 'pretty',
      }}>
        A quiet practice for considered cosmetic dentistry.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div>
          <div style={{
            fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
            color: 'rgba(244,235,221,0.5)', marginBottom: 12,
          }}>Visit</div>
          <div style={{ fontSize: 13, lineHeight: 1.6 }}>
            127 Madison Avenue<br />
            Suite 04 · NY 10075
          </div>
        </div>
        <div>
          <div style={{
            fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
            color: 'rgba(244,235,221,0.5)', marginBottom: 12,
          }}>Contact</div>
          <div style={{ fontSize: 13, lineHeight: 1.6 }}>
            (212) 477-0600<br />
            care@maisonlumiere.com
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4,
        borderTop: `1px solid rgba(244,235,221,0.18)`, paddingTop: 22,
      }}>
        {NAV_LINKS.concat(TOOL_LINKS).map((l) => (
          <a key={l.id} href={`#/${l.id}`} style={{
            color: t.bg, textDecoration: 'none', padding: '8px 0',
            fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
          }}>{l.label}</a>
        ))}
      </div>

      <div style={{
        borderTop: `1px solid rgba(244,235,221,0.18)`, paddingTop: 18,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 10, color: 'rgba(244,235,221,0.5)', letterSpacing: '0.16em',
      }}>
        <span>© 2026 MAISON LUMIÈRE</span>
        <span>HIPAA · NY DOH</span>
      </div>
    </footer>
  );
}

export { Drawer, Footer, Header, NAV_LINKS, TOOL_LINKS };
