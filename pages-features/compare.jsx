import React from 'react';
import { Eyebrow, MLButton } from '../components.jsx';
import { ComparisonTable, FeatureHero, ReviewsWidget } from '../features.jsx';
import { Finder } from './finder.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Treatment Comparison page (uses ComparisonTable widget).

function Compare({ compact = false }) {
  const t = useTheme();
  return (
    <div>
      <FeatureHero
        eyebrow="Compare"
        title="Side by side,"
        accent="no jargon."
        lede="Four most-asked treatments, laid out plainly. Time, money, longevity, and what each one actually fixes."
        compact={compact}
      />

      <section style={{
        padding: compact ? '24px 20px 0' : '72px clamp(24px, 4vw, 72px) 0',
      }}>
        <ComparisonTable compact={compact} />

        <div style={{
          marginTop: compact ? 28 : 48,
          padding: compact ? 22 : 32,
          background: t.card, border: `1px solid ${t.rule}`,
          borderRadius: 4,
          display: compact ? 'flex' : 'grid',
          flexDirection: compact ? 'column' : undefined,
          gridTemplateColumns: compact ? undefined : '1.4fr 1fr',
          gap: compact ? 18 : 32, alignItems: 'center',
        }}>
          <div>
            <Eyebrow>Still unsure?</Eyebrow>
            <h3 style={{
              fontFamily: t.display, fontWeight: 400, margin: '16px 0 0',
              fontSize: compact ? 26 : 36, lineHeight: 1.1,
              letterSpacing: '-0.015em', color: t.ink, textWrap: 'balance',
            }}>
              Let our Treatment Finder<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>narrow it down for you.</span>
            </h3>
            <p style={{ margin: '14px 0 0', color: t.sub, fontSize: compact ? 14 : 15, lineHeight: 1.55, maxWidth: 460 }}>
              Four questions, one or two recommendations — no email gate.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <MLButton variant="primary" size="lg" full as="a" href="#/finder">Take the quiz →</MLButton>
            <MLButton variant="secondary" full as="a" href="#/calculator">Estimate cost →</MLButton>
          </div>
        </div>
      </section>

      <section style={{ padding: compact ? '48px 20px 64px' : '120px clamp(24px, 4vw, 72px)' }}>
        <ReviewsWidget compact={compact} />
      </section>
    </div>
  );
}

export { Compare };
