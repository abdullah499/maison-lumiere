import React from 'react';
import { Monogram } from './components.jsx';
import { NAV_LINKS } from './nav.jsx';
import { Calculator } from './pages-features/calculator.jsx';
import { Compare } from './pages-features/compare.jsx';
import { Finder } from './pages-features/finder.jsx';
import { Journey } from './pages-features/journey.jsx';
import { Contact } from './pages/contact.jsx';
import { Insurance } from './pages/insurance.jsx';
import { Journal } from './pages/journal.jsx';
import { Reviews } from './pages/reviews.jsx';
import { nav, useTheme } from './tokens.jsx';

// Maison Lumière — DESKTOP site chrome (top nav, big editorial footer).

function DesktopHeader({ route }) {
  const t = useTheme();
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 30,
      background: `${t.bg}f2`, backdropFilter: 'blur(10px)',
      borderBottom: `1px solid ${t.rule}`,
    }}>
      {/* Top utility row */}
      <div style={{
        padding: '8px clamp(24px, 4vw, 64px)', display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', fontSize: 9.5, letterSpacing: '0.22em',
        textTransform: 'uppercase', color: t.sub, borderBottom: `1px solid ${t.rule}`,
        fontFamily: t.body, gap: 24,
      }}>
        <span style={{ whiteSpace: 'nowrap' }}>Est. 2018 · By appointment only</span>
        <div style={{ display: 'flex', gap: 22, whiteSpace: 'nowrap' }}>
          <span>(212) 477-0600</span>
        </div>
      </div>
      {/* Main nav row */}
      <div style={{
        padding: '18px clamp(24px, 4vw, 64px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24,
      }}>
        <a href="#/home" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', flexShrink: 0 }}>
          <Monogram size={34} />
          <span style={{
            fontFamily: t.display, fontSize: 15, color: t.ink,
            letterSpacing: '0.24em', textTransform: 'uppercase', lineHeight: 1,
          }}>Maison Lumière</span>
        </a>
        <nav style={{ display: 'flex', gap: 'clamp(16px, 2vw, 32px)', flexShrink: 1, minWidth: 0 }}>
          {NAV_LINKS.map((l) => {
            const active = route === l.id;
            return (
              <a key={l.id} href={`#/${l.id}`} style={{
                fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase',
                color: active ? t.accent.bg : t.ink, textDecoration: 'none',
                fontStyle: active ? 'italic' : 'normal', fontFamily: t.body,
                fontWeight: active ? 500 : 400, whiteSpace: 'nowrap',
                paddingBottom: 4, borderBottom: active ? `1px solid ${t.gold}` : '1px solid transparent',
                transition: 'color .15s, border-color .15s',
              }}>{l.label}</a>
            );
          })}
        </nav>
        <a href="#/contact" style={{
          background: t.accent.bg, color: t.accent.fg, textDecoration: 'none',
          padding: '12px 22px', borderRadius: 999,
          fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 500,
          fontFamily: t.body, whiteSpace: 'nowrap', flexShrink: 0,
        }}>Book consultation</a>
      </div>
    </header>
  );
}

function DesktopFooter() {
  const t = useTheme();
  const [sub, setSub] = React.useState(false);
  const subscribe = () => { if (sub) return; setSub(true); setTimeout(() => setSub(false), 2400); };
  return (
    <footer style={{
      background: t.ink, color: t.bg,
      padding: '72px clamp(24px, 4vw, 64px) 32px',
      borderTop: `8px solid ${t.accent.bg}`,
    }}>
      {/* Top — mark + manifesto + newsletter */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1.4fr 1fr',
        gap: 64, paddingBottom: 48, borderBottom: '1px solid rgba(244,235,221,0.14)',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              border: `1px solid ${t.gold}`, display: 'grid', placeItems: 'center',
            }}>
              <span style={{ fontFamily: t.display, fontSize: 18, color: t.gold, paddingBottom: 1 }}>ML</span>
            </div>
            <span style={{ fontFamily: t.display, fontSize: 20, letterSpacing: '0.24em' }}>MAISON LUMIÈRE</span>
          </div>
          <div style={{
            fontFamily: t.display, fontStyle: 'italic', fontSize: 36, lineHeight: 1.18,
            color: t.bg, maxWidth: 520, textWrap: 'pretty', letterSpacing: '-0.01em',
          }}>
            A quiet practice for considered cosmetic dentistry — two floors above Madison Avenue.
          </div>
        </div>
        <div>
          <div style={{
            fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: t.gold, marginBottom: 16,
          }}>The first letter of each month</div>
          <p style={{ fontSize: 14, color: 'rgba(244,235,221,0.72)', lineHeight: 1.55, margin: '0 0 18px' }}>
            New essays from the studio. No advertising, no chatter. Unsubscribe in one tap.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <input placeholder="your@email" style={{
              flex: 1, background: 'rgba(244,235,221,0.06)',
              border: '1px solid rgba(244,235,221,0.20)', borderRadius: 2,
              padding: '14px 16px', fontSize: 14, color: t.bg, fontFamily: t.body,
              boxSizing: 'border-box',
            }} />
            <button onClick={subscribe} style={{
              padding: '0 22px', background: t.gold, color: t.ink, border: 'none',
              cursor: 'pointer', fontFamily: t.body, fontSize: 11, fontWeight: 500,
              letterSpacing: '0.22em', textTransform: 'uppercase', borderRadius: 2,
            }}>{sub ? 'Subscribed ✓' : 'Subscribe'}</button>
          </div>
        </div>
      </div>

      {/* Middle — columns */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 28,
        padding: '48px 0', borderBottom: '1px solid rgba(244,235,221,0.14)',
      }}>
        {[
          { title: 'The Practice', links: [
            ['Veneers', '#/service/veneers'],
            ['Whitening', '#/service/whitening'],
            ['Invisalign®', '#/service/invisalign'],
            ['Bonding', '#/service/bonding'],
            ['Smile Design', '#/service/design'],
            ['Compare treatments', '#/compare'],
          ]},
          { title: 'Tools', links: [
            ['Treatment Finder', '#/finder'],
            ['Cost Calculator', '#/calculator'],
            ['Insurance check', '#/insurance'],
            ['Before · After', '#/gallery'],
            ['Treatment Journey', '#/journey'],
            ['Reviews', '#/reviews'],
          ]},
          { title: 'The House', links: [
            ['The Studio', '#/about'],
            ['Team', '#/about'],
            ['Studio', '#/about'],
            ['Journal', '#/journal'],
            ['Press', '#/journal'],
          ]},
          { title: 'Patients', links: [
            ['Book', '#/contact'],
            ['Insurance', '#/insurance'],
            ['Financing', '#/insurance'],
            ['Aftercare', '#/journal'],
            ['FAQ', '#/contact'],
          ]},
          { title: 'Contact', links: [
            ['(212) 477-0600',           'tel:+12124770600'],
            ['care@maisonlumiere.com',   'mailto:care@maisonlumiere.com'],
            ['WhatsApp',                 'https://wa.me/19175550142'],
            ['Zocdoc',                   'https://www.zocdoc.com'],
            ['24/7 emergency line',      'tel:+12124770600'],
          ]},
        ].map((col) => (
          <div key={col.title}>
            <div style={{
              fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase',
              color: t.gold, marginBottom: 16,
            }}>{col.title}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {col.links.map(([label, href]) => {
                const isExternal = href && (href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel'));
                return (
                  <a key={label} href={href} target={isExternal && href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{
                    color: 'rgba(244,235,221,0.78)', textDecoration: 'none',
                    fontSize: 13, lineHeight: 1.3,
                  }}>{label}</a>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom strip */}
      <div style={{
        paddingTop: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 10, color: 'rgba(244,235,221,0.5)', letterSpacing: '0.20em', textTransform: 'uppercase',
      }}>
        <span>© 2026 MAISON LUMIÈRE · All works © their respective authors</span>
        <span style={{ display: 'flex', gap: 24 }}>
          <a href="#/contact" style={{ color: 'inherit', textDecoration: 'none' }}>HIPAA</a>
          <a href="#/contact" style={{ color: 'inherit', textDecoration: 'none' }}>NY DOH</a>
          <a href="#/about" style={{ color: 'inherit', textDecoration: 'none' }}>Accessibility</a>
          <a href="#/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a>
        </span>
        <span style={{ color: t.gold, fontStyle: 'italic', fontFamily: t.display, textTransform: 'none', letterSpacing: '0.02em', fontSize: 12 }}>
          Made slowly in New York.
        </span>
      </div>
    </footer>
  );
}

export { DesktopFooter, DesktopHeader };
