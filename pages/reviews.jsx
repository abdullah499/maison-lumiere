import React from 'react';
import { Eyebrow, MLButton, Stars } from '../components.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Reviews page.

const REVIEWS = [
  { name: 'Camille R.',  service: 'Porcelain Veneers',  date: 'March 2026',     stars: 5,
    body: 'Three appointments. No discomfort. My smile looks like mine — only the version I had at twenty-five.' },
  { name: 'Olivier M.',  service: 'Composite Bonding',  date: 'February 2026',  stars: 5,
    body: 'I had been told elsewhere I needed eight crowns. Dr. Aubry restored everything with bonding in two visits. Honest, gentle, and a third of the price.' },
  { name: 'Salomé B.',   service: 'Invisalign®',         date: 'February 2026', stars: 5,
    body: 'Eleven months. Dr. Lacroix is exacting in the best way — she predicted the finish week, and we landed on it. Quiet, professional, exact.' },
  { name: 'Mateo P.',    service: 'Smile Design',        date: 'January 2026',  stars: 5,
    body: 'I went in expecting a sales pitch and left with a printed plan, a mock-up I could wear home, and zero pressure. Booked the treatment on my own terms.' },
  { name: 'Léa T.',      service: 'Whitening',           date: 'January 2026',  stars: 4,
    body: 'Four shades whiter in a single afternoon. The take-home trays kept it consistent. Knocked off a star for the wait — they are very booked.' },
  { name: 'Henri V.',    service: 'Porcelain Veneers',   date: 'December 2025', stars: 5,
    body: 'Forty years of being self-conscious about my front teeth, undone in six weeks. Ms. Lefèvre&rsquo;s ceramics are art.' },
  { name: 'Anaïs D.',    service: 'Bonding + Whitening', date: 'November 2025', stars: 5,
    body: 'The studio feels like a small gallery. Tea in real cups, Brian Eno on the stereo, and the kindest staff on Madison.' },
];

function Reviews() {
  const t = useTheme();
  const [filter, setFilter] = React.useState('All');
  const services = ['All', ...Array.from(new Set(REVIEWS.map((r) => r.service)))];
  const shown = filter === 'All' ? REVIEWS : REVIEWS.filter((r) => r.service === filter);

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '28px 20px 24px' }}>
        <Eyebrow>In their words</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: 'clamp(46px, 13vw, 64px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          Six hundred and eighty<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>quiet recommendations.</span>
        </h1>

        {/* Aggregate panel */}
        <div style={{
          marginTop: 26, background: t.card, border: `1px solid ${t.rule}`,
          borderRadius: 4, padding: 22,
          display: 'flex', alignItems: 'center', gap: 18,
        }}>
          <div>
            <div style={{ fontFamily: t.display, fontSize: 56, color: t.accent.bg, lineHeight: 1, letterSpacing: '-0.02em' }}>4.9</div>
            <Stars count={5} size={14} />
          </div>
          <div style={{ flex: 1, borderLeft: `1px solid ${t.rule}`, paddingLeft: 18 }}>
            <div style={{
              fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
              color: t.sub, marginBottom: 8,
            }}>Aggregate score</div>
            {[
              ['5 ★', 612, '90%'],
              ['4 ★',  54,  '8%'],
              ['3 ★',  10,  '1%'],
              ['2 ★',   3, '<1%'],
              ['1 ★',   1, '<1%'],
            ].map(([k, n, pct]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: t.sub, padding: '3px 0' }}>
                <span style={{ width: 22, color: t.ink }}>{k}</span>
                <div style={{ flex: 1, height: 4, background: t.rule, borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: pct, background: t.gold }} />
                </div>
                <span style={{ width: 28, textAlign: 'right' }}>{n}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: t.sub,
        }}>
          <span>Sourced from Google · Zocdoc · Yelp</span>
          <span style={{ color: t.gold }}>Verified ✓</span>
        </div>
      </section>

      {/* Filter chips */}
      <section style={{ padding: '24px 0 0' }}>
        <div style={{ padding: '0 20px 12px', fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub }}>
          Filter by service
        </div>
        <div style={{
          display: 'flex', gap: 8, overflowX: 'auto', padding: '0 20px 16px',
          scrollbarWidth: 'none',
        }}>
          {services.map((s) => (
            <button key={s} onClick={() => setFilter(s)} style={{
              flexShrink: 0, padding: '10px 16px', borderRadius: 999,
              border: `1px solid ${filter === s ? t.accent.bg : t.rule}`,
              background: filter === s ? t.accent.bg : 'transparent',
              color: filter === s ? t.accent.fg : t.ink,
              fontFamily: t.body, fontSize: 11, letterSpacing: '0.16em',
              textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
            }}>{s}</button>
          ))}
        </div>
      </section>

      {/* Reviews list */}
      <section style={{ padding: '0 20px 0' }}>
        {shown.map((r, i) => (
          <article key={i} style={{
            padding: '24px 0', borderBottom: `1px solid ${t.rule}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <Stars count={r.stars} size={13} />
              <span style={{
                fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                color: t.sub,
              }}>{r.date}</span>
            </div>
            <p style={{
              margin: '8px 0 14px', fontFamily: t.display, fontStyle: 'italic',
              fontSize: 19, color: t.ink, lineHeight: 1.35, textWrap: 'pretty',
            }}>“{r.body}”</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{
                fontFamily: t.body, fontSize: 11, letterSpacing: '0.18em',
                textTransform: 'uppercase', color: t.ink, fontWeight: 500,
              }}>{r.name}</span>
              <span style={{
                fontFamily: t.body, fontSize: 10.5, letterSpacing: '0.16em',
                textTransform: 'uppercase', color: t.gold,
              }}>{r.service}</span>
            </div>
          </article>
        ))}
      </section>

      {/* Leave a review */}
      <section style={{ padding: '48px 20px 64px' }}>
        <div style={{
          background: t.accent.bg, color: t.accent.fg,
          borderRadius: 4, padding: 24,
        }}>
          <div style={{
            fontSize: 10.5, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: 'rgba(244,235,221,0.7)', marginBottom: 14,
          }}>A note from us</div>
          <h2 style={{
            fontFamily: t.display, fontSize: 28, lineHeight: 1.1, margin: 0,
            color: t.accent.fg, letterSpacing: '-0.01em',
          }}>
            If we have looked after you,<br />
            <span style={{ fontStyle: 'italic', color: t.gold }}>say so somewhere.</span>
          </h2>
          <p style={{ color: 'rgba(244,235,221,0.8)', fontSize: 14, lineHeight: 1.55, margin: '16px 0 18px' }}>
            A short note on Google or Zocdoc helps the next person feel sure
            about a decision that can be hard to make alone.
          </p>
          <MLButton variant="inverse" full as="a" href="https://g.page/r/maisonlumiere/review" target="_blank" rel="noopener noreferrer">Leave a review →</MLButton>
        </div>
      </section>
    </div>
  );
}

export { REVIEWS, Reviews };
