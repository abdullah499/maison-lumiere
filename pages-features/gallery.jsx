import React from 'react';
import { BeforeAfter, MLButton } from '../components.jsx';
import { FeatureHero } from '../features.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Before/After Gallery. Adaptive grid of sliders.

const GALLERY_CASES = [
  { id: 'g1', title: 'Front four, refined',      service: 'Veneers',   note: '4 e.max veneers · 14 days · age 32' },
  { id: 'g2', title: 'Bright, but warm',         service: 'Whitening', note: 'In-chair + trays · age 41' },
  { id: 'g3', title: 'Crowding, quietly fixed',  service: 'Invisalign', note: '11 months · age 28' },
  { id: 'g4', title: 'Chipped edge restored',    service: 'Bonding',   note: 'Single visit · age 24' },
  { id: 'g5', title: 'Full upper makeover',      service: 'Veneers',   note: '10 feldspathic · 4 weeks · age 47' },
  { id: 'g6', title: 'Closing a gap',            service: 'Bonding',   note: 'Two visits · age 36' },
];

const GALLERY_SERVICE_SLUG = { Veneers: 'veneers', Whitening: 'whitening', Invisalign: 'invisalign', Bonding: 'bonding' };

function Gallery({ compact = false }) {
  const t = useTheme();
  const [filter, setFilter] = React.useState('All');
  const filters = ['All', 'Veneers', 'Whitening', 'Invisalign', 'Bonding'];
  const shown = filter === 'All' ? GALLERY_CASES : GALLERY_CASES.filter((c) => c.service === filter);

  return (
    <div>
      <FeatureHero
        eyebrow="Before · After"
        title="The work,"
        accent="without retouching."
        lede="Every case below is photographed under the same lighting, in the same chair. Drag the slider to see what one visit can change."
        compact={compact}
      />

      <section style={{
        padding: compact ? '24px 20px 0' : '72px clamp(24px, 4vw, 72px) 0',
      }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: compact ? 22 : 36 }}>
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: compact ? '10px 14px' : '12px 20px', borderRadius: 999,
              border: `1px solid ${filter === f ? t.accent.bg : t.rule}`,
              background: filter === f ? t.accent.bg : 'transparent',
              color: filter === f ? t.accent.fg : t.ink,
              fontFamily: t.body, fontSize: compact ? 10.5 : 11, letterSpacing: '0.18em',
              textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
            }}>{f}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(3, 1fr)',
          gap: compact ? 22 : 28,
        }}>
          {shown.map((c) => (
            <div key={c.id}>
              <BeforeAfter id={`ba-${c.id}`} />
              <div style={{
                marginTop: 14, display: 'flex', justifyContent: 'space-between',
                alignItems: 'baseline', gap: 12,
              }}>
                <div>
                  <div style={{
                    fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.gold,
                  }}>{c.service}</div>
                  <div style={{
                    fontFamily: t.display, fontSize: compact ? 20 : 22, color: t.ink,
                    marginTop: 6, lineHeight: 1.2, letterSpacing: '-0.005em',
                  }}>{c.title}</div>
                </div>
                <a href={`#/service/${GALLERY_SERVICE_SLUG[c.service] || 'veneers'}`} style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.accent.bg, textDecoration: 'none', fontWeight: 500, whiteSpace: 'nowrap',
                }}>Case →</a>
              </div>
              <div style={{
                marginTop: 8, fontSize: 12, color: t.sub, lineHeight: 1.5,
              }}>{c.note}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{
        padding: compact ? '48px 20px 64px' : '120px clamp(24px, 4vw, 72px)',
      }}>
        <div style={{
          background: t.accent.bg, color: t.accent.fg, borderRadius: 4,
          padding: compact ? 28 : '56px 48px',
          display: compact ? 'flex' : 'grid',
          flexDirection: compact ? 'column' : undefined,
          gridTemplateColumns: compact ? undefined : '1.5fr 1fr',
          gap: compact ? 18 : 32, alignItems: 'center',
        }}>
          <div>
            <div style={{
              fontSize: 10.5, letterSpacing: '0.26em', textTransform: 'uppercase',
              color: 'rgba(244,235,221,0.7)', marginBottom: 16,
            }}>Photographs · honest, never retouched</div>
            <h3 style={{
              fontFamily: t.display, fontWeight: 400, margin: 0,
              fontSize: compact ? 28 : 44, lineHeight: 1.08,
              color: t.accent.fg, letterSpacing: '-0.015em',
            }}>
              See yours next.<br />
              <span style={{ fontStyle: 'italic', color: t.gold }}>Try a smile mock-up in 45 minutes.</span>
            </h3>
          </div>
          <MLButton variant="inverse" size="lg" full={compact} as="a" href="#/contact">
            Book Smile Design · $240
          </MLButton>
        </div>
      </section>
    </div>
  );
}

export { GALLERY_CASES, Gallery };
