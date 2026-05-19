import React from 'react';
import { BeforeAfter, Eyebrow, MLButton, Ornament, SectionHead, Stripe } from '../components.jsx';
import { Gallery } from '../pages-features/gallery.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Services index page.

const SERVICES = [
  { slug: 'veneers',    no: '01', title: 'Porcelain Veneers',  lede: 'Hand-layered porcelain, shaped by our in-house ceramist. The most-requested service at Maison Lumière.', meta: '8 visits · from $1,400 per tooth' },
  { slug: 'whitening',  no: '02', title: 'Whitening',          lede: 'In-office whitening with custom take-home trays. Two to eight shades brighter, in one afternoon.', meta: '1 visit · from $480' },
  { slug: 'invisalign', no: '03', title: 'Invisalign®',        lede: 'Clear aligners, digitally planned to the millimeter. Quiet correction over eight to fourteen months.', meta: '8–14 months · from $4,200' },
  { slug: 'bonding',    no: '04', title: 'Composite Bonding',  lede: 'Sculpted composite resin for chipped edges, small gaps, and reshaping. Same-day, no anesthesia.', meta: '1–2 visits · from $380' },
  { slug: 'design',     no: '05', title: 'Smile Design',       lede: 'A 45-minute consultation, a digital scan, and a mock-up of every option open to you. No obligation.', meta: 'Consultation · $240' },
];

function Services() {
  const t = useTheme();
  return (
    <div>
      <section style={{ padding: '28px 20px 24px' }}>
        <Eyebrow>The Practice</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: 'clamp(46px, 13vw, 64px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          Five services,<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>performed slowly.</span>
        </h1>
        <p style={{ margin: '20px 0 0', color: t.sub, fontSize: 15.5, lineHeight: 1.55, textWrap: 'pretty' }}>
          From a single chip to a complete smile. We will not propose a treatment we
          would not recommend to a member of our own family.
        </p>
      </section>

      {/* Service list */}
      <section style={{ padding: '12px 20px 0' }}>
        {SERVICES.map((s, i) => (
          <a key={s.slug} href={`#/service/${s.slug}`} style={{
            display: 'block', padding: '28px 0',
            borderTop: i === 0 ? `1px solid ${t.rule}` : 'none',
            borderBottom: `1px solid ${t.rule}`,
            textDecoration: 'none', color: t.ink,
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 14 }}>
              <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 14, color: t.gold }}>{s.no}</span>
              <h2 style={{
                fontFamily: t.display, fontSize: 30, lineHeight: 1.05, margin: 0,
                color: t.ink, fontWeight: 400, letterSpacing: '-0.01em', flex: 1,
              }}>{s.title}</h2>
              <span style={{ fontFamily: t.display, color: t.accent.bg, fontSize: 22 }}>→</span>
            </div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 86, flexShrink: 0 }}>
                <Stripe id={`svc-${s.slug}`} label={s.slug} ratio="1 / 1" radius={2} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, color: t.sub, fontSize: 14, lineHeight: 1.5, textWrap: 'pretty' }}>{s.lede}</p>
                <div style={{
                  fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: t.ink, marginTop: 12, fontFamily: t.body,
                }}>{s.meta}</div>
              </div>
            </div>
          </a>
        ))}
      </section>

      {/* Before / after gallery */}
      <section style={{ padding: '56px 20px 0' }}>
        <SectionHead
          eyebrow="The Gallery"
          title="Twenty-four cases. Side by side."
          accentWord="Side by side"
        />
        <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 26 }}>
          {[
            { label: 'Case 037 · 8 veneers',     meta: 'F · 38 · 6 wk' },
            { label: 'Case 109 · Whitening',     meta: 'M · 45 · 14 d' },
            { label: 'Case 162 · Bonding',       meta: 'F · 29 · 1 visit' },
          ].map((c, i) => (
            <div key={i}>
              <BeforeAfter id={`svc-ba-${i}`} />
              <div style={{
                marginTop: 12, display: 'flex', justifyContent: 'space-between',
                fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                color: t.sub, fontFamily: t.body,
              }}>
                <span style={{ color: t.ink }}>{c.label}</span>
                <span>{c.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '64px 20px 64px', textAlign: 'center' }}>
        <Ornament style={{ marginBottom: 20 }} />
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
          fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.015em',
        }}>
          Not sure which suits<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>your smile?</span>
        </h2>
        <p style={{ margin: '14px auto 24px', color: t.sub, fontSize: 14.5, maxWidth: 320 }}>
          Book a 45-minute Smile Design — we&rsquo;ll plan every option, on the day.
        </p>
        <MLButton variant="primary" size="lg" full as="a" href="#/contact">Book Smile Design · $240</MLButton>
      </section>
    </div>
  );
}

export { SERVICES, Services };
