import React from 'react';
import { MLButton } from '../components.jsx';
import { FeatureHero, TreatmentJourney } from '../features.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Treatment Journey page (uses TreatmentJourney widget).

function Journey({ compact = false }) {
  const t = useTheme();
  return (
    <div>
      <FeatureHero
        eyebrow="The Journey"
        title="Every step,"
        accent="laid out plainly."
        lede="From the first photograph to the final polish — what happens, when it happens, and how long it actually takes."
        compact={compact}
      />

      <section style={{
        padding: compact ? '24px 20px 48px' : '72px clamp(24px, 4vw, 72px) 96px',
      }}>
        <TreatmentJourney initial="veneers" compact={compact} />
      </section>

      {/* Trust strip */}
      <section style={{
        padding: compact ? '0 20px 48px' : '0 clamp(24px, 4vw, 72px) 96px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr 1fr' : 'repeat(4, 1fr)',
          gap: 1, background: t.rule, border: `1px solid ${t.rule}`, borderRadius: 4, overflow: 'hidden',
        }}>
          {[
            ['1,240+',  'cases since 2018'],
            ['4.9',     'aggregate rating'],
            ['42',      'insurance carriers'],
            ['98%',     'on-time delivery'],
          ].map(([k, v]) => (
            <div key={k} style={{
              background: t.bg, padding: compact ? '22px 16px' : '32px 24px',
              display: 'flex', flexDirection: 'column', gap: 6,
            }}>
              <div style={{
                fontFamily: t.display, fontSize: compact ? 28 : 44, color: t.accent.bg,
                letterSpacing: '-0.02em', lineHeight: 1,
              }}>{k}</div>
              <div style={{
                fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub,
              }}>{v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: compact ? '0 20px 64px' : '0 clamp(24px, 4vw, 72px) 120px',
      }}>
        <div style={{
          background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4,
          padding: compact ? 24 : '48px 40px',
          display: compact ? 'flex' : 'grid',
          flexDirection: compact ? 'column' : undefined,
          gridTemplateColumns: compact ? undefined : '1.4fr 1fr',
          gap: compact ? 18 : 32, alignItems: 'center',
        }}>
          <div>
            <h3 style={{
              fontFamily: t.display, fontWeight: 400, margin: 0,
              fontSize: compact ? 26 : 36, lineHeight: 1.1,
              color: t.ink, letterSpacing: '-0.015em', textWrap: 'balance',
            }}>
              Curious where you would start?<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>Forty-five minutes is all it takes.</span>
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <MLButton variant="primary" size="lg" full as="a" href="#/contact">Book Smile Design · $240</MLButton>
            <MLButton variant="secondary" full as="a" href="#/finder">Not sure? Try the quiz →</MLButton>
          </div>
        </div>
      </section>
    </div>
  );
}

export { Journey };
