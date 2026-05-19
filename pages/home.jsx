import React from 'react';
import { BeforeAfter, Eyebrow, MLButton, Ornament, SectionHead, Stars, Stripe } from '../components.jsx';
import { Calculator } from '../pages-features/calculator.jsx';
import { Compare } from '../pages-features/compare.jsx';
import { Finder } from '../pages-features/finder.jsx';
import { Journey } from '../pages-features/journey.jsx';
import { About } from './about.jsx';
import { Insurance } from './insurance.jsx';
import { Journal } from './journal.jsx';
import { Reviews } from './reviews.jsx';
import { Services } from './services.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Home page.

function Home() {
  const t = useTheme();
  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section style={{ padding: '28px 20px 36px' }}>
        <Eyebrow>Established 2018 · By appointment</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: 'clamp(48px, 14vw, 68px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          A smile,<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>quietly</span> remade.
        </h1>
        <p style={{
          margin: '20px 0 24px', color: t.sub, fontSize: 15.5, lineHeight: 1.55,
          maxWidth: 360, textWrap: 'pretty',
        }}>
          Porcelain veneers, whitening, and clear aligners performed by a
          board-certified studio of cosmetic dentists on Madison Avenue.
          Same-day digital impressions, hand-finished ceramics —
          results that look like you, only rested.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
          <MLButton variant="primary" size="lg" full as="a" href="#/contact">Book a consultation</MLButton>
          <MLButton variant="secondary" size="lg" full as="a" href="#/services">See the work →</MLButton>
        </div>

        {/* Hero image */}
        <Stripe id="home-hero" label="hero portrait · natural light" ratio="4 / 5" radius={4} />

        {/* Trust strip */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12,
          marginTop: 22, borderTop: `1px solid ${t.rule}`, paddingTop: 22,
        }}>
          {[['12 yrs', 'in practice'], ['4,200', 'smiles delivered'], ['4.9★', 'on 680 reviews']].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: t.display, fontSize: 26, color: t.ink, lineHeight: 1 }}>{n}</div>
              <div style={{
                fontSize: 9.5, letterSpacing: '0.22em', textTransform: 'uppercase',
                color: t.sub, marginTop: 6,
              }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Manifesto strip ──────────────────────────────────────────── */}
      <section style={{
        padding: '40px 20px 44px', background: t.card,
        borderTop: `1px solid ${t.rule}`, borderBottom: `1px solid ${t.rule}`,
      }}>
        <Ornament style={{ justifyContent: 'flex-start', marginBottom: 18 }} />
        <p style={{
          fontFamily: t.display, fontStyle: 'italic', fontWeight: 400,
          fontSize: 26, lineHeight: 1.28, margin: 0, color: t.ink,
          letterSpacing: '-0.005em', textWrap: 'pretty',
        }}>
          We work in millimeters and minutes. Every veneer is shaped, layered, and
          fired by hand in our Madison Avenue studio — the way fine jewelry used to be made.
        </p>
        <div style={{ marginTop: 22, fontFamily: t.body, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub }}>
          Dr. Camille Aubry · Founder
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────────── */}
      <section style={{ padding: '52px 20px 12px' }}>
        <SectionHead
          eyebrow="The Practice"
          title="Five services. Each performed slowly."
          accentWord="slowly"
          lede="From a single tooth to a complete smile, every treatment is paced to the porcelain, never to the calendar."
        />
        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { slug: 'veneers',    no: '01', title: 'Porcelain Veneers',  meta: '8 visits · from $1,400 per tooth' },
            { slug: 'whitening',  no: '02', title: 'Whitening',           meta: '1 visit · from $480' },
            { slug: 'invisalign', no: '03', title: 'Invisalign®',         meta: '8–14 months · from $4,200' },
            { slug: 'bonding',    no: '04', title: 'Composite Bonding',   meta: '1–2 visits · from $380' },
            { slug: 'design',     no: '05', title: 'Smile Design',        meta: 'Consultation · $240' },
          ].map((s) => (
            <a key={s.slug} href={`#/service/${s.slug}`} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
              padding: '22px 0', borderBottom: `1px solid ${t.rule}`,
              textDecoration: 'none', color: t.ink,
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flex: 1, minWidth: 0 }}>
                <span style={{
                  fontFamily: t.display, fontStyle: 'italic', fontSize: 14, color: t.gold, flexShrink: 0,
                }}>{s.no}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontFamily: t.display, fontSize: 24, color: t.ink, lineHeight: 1.15,
                  }}>{s.title}</div>
                  <div style={{
                    fontFamily: t.body, fontSize: 11, letterSpacing: '0.14em',
                    textTransform: 'uppercase', color: t.sub, marginTop: 6,
                  }}>{s.meta}</div>
                </div>
              </div>
              <span style={{ fontFamily: t.display, color: t.accent.bg, fontSize: 22, flexShrink: 0 }}>→</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── Before / After ────────────────────────────────────────────── */}
      <section style={{ padding: '52px 20px 0' }}>
        <SectionHead
          eyebrow="Case studies"
          title="Drag to see the difference."
          accentWord="difference"
          lede="Anonymised cases, photographed under identical light. Slide the handle to reveal each result."
        />
        <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 22 }}>
          {[
            { label: 'Case 037 · 8 veneers, upper arch', meta: 'F · 38 · 6 weeks' },
            { label: 'Case 109 · Whitening + bonding',    meta: 'M · 45 · 14 days' },
          ].map((c, i) => (
            <div key={i}>
              <BeforeAfter id={`ba-home-${i}`} />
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
        <div style={{ marginTop: 26 }}>
          <MLButton variant="accentGhost" full as="a" href="#/services">View all 24 cases →</MLButton>
        </div>
      </section>

      {/* ── Tools strip ─────────────────────────────────────────────────── */}
      <section style={{ padding: '64px 20px 0' }}>
        <SectionHead
          eyebrow="Tools for considering"
          title="Decide on your own time."
          accentWord="your own time"
          lede="Three small tools to help you weigh a treatment quietly, before you ever pick up the phone."
        />
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { to: 'finder',     no: '01', title: 'Treatment Finder',  body: 'Four questions, one recommendation.' },
            { to: 'calculator', no: '02', title: 'Cost Calculator',   body: 'A transparent estimate with payment plans.' },
            { to: 'compare',    no: '03', title: 'Compare treatments',body: 'Four most-asked, side by side.' },
            { to: 'gallery',    no: '04', title: 'Before · After',    body: 'Drag the handle. Real cases, real lighting.' },
            { to: 'journey',    no: '05', title: 'The Journey',       body: 'See every step before you commit to one.' },
          ].map((x) => (
            <a key={x.to} href={`#/${x.to}`} style={{
              display: 'grid', gridTemplateColumns: '32px 1fr 24px', gap: 12,
              alignItems: 'center', padding: '16px 18px',
              background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4,
              textDecoration: 'none', color: t.ink,
            }}>
              <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 14, color: t.gold }}>{x.no}</span>
              <span>
                <span style={{ display: 'block', fontFamily: t.display, fontSize: 19, color: t.ink, lineHeight: 1.15 }}>{x.title}</span>
                <span style={{ display: 'block', fontSize: 12.5, color: t.sub, marginTop: 4, lineHeight: 1.4 }}>{x.body}</span>
              </span>
              <span style={{ fontFamily: t.display, fontSize: 22, color: t.accent.bg }}>→</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── Insurance teaser ───────────────────────────────────────────── */}
      <section style={{ padding: '64px 20px 0' }}>
        <div style={{
          background: t.accent.bg, color: t.accent.fg,
          borderRadius: 4, padding: '32px 22px',
        }}>
          <div style={{
            fontSize: 10.5, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: 'rgba(244,235,221,0.7)', marginBottom: 16,
          }}>Verify your coverage</div>
          <div style={{
            fontFamily: t.display, fontSize: 32, lineHeight: 1.05, margin: '0 0 18px',
            color: t.accent.fg, letterSpacing: '-0.01em',
          }}>
            Know what is covered<br />
            <span style={{ fontStyle: 'italic', color: t.gold }}>before you sit down.</span>
          </div>
          <p style={{ color: 'rgba(244,235,221,0.8)', fontSize: 14, lineHeight: 1.55, margin: '0 0 22px' }}>
            Enter your carrier in 30 seconds. We&rsquo;ll show your benefits, deductibles,
            and out-of-pocket — no phone calls, no surprises.
          </p>
          <MLButton variant="inverse" full as="a" href="#/insurance">Check my insurance →</MLButton>
        </div>
      </section>

      {/* ── Reviews preview ─────────────────────────────────────────────── */}
      <section style={{ padding: '64px 20px 0' }}>
        <SectionHead
          eyebrow="In their words"
          title="Six hundred and eighty quiet recommendations."
          accentWord="quiet"
        />
        <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { name: 'Camille R.',  date: 'March 2026', body: 'Three appointments. No discomfort. My smile looks like mine — only the version I had at twenty-five.' },
            { name: 'Olivier M.',  date: 'February 2026', body: 'I had been told elsewhere I needed eight crowns. Dr. Aubry restored everything with bonding in two visits.' },
          ].map((r, i) => (
            <div key={i} style={{
              background: t.card, border: `1px solid ${t.rule}`,
              borderRadius: 4, padding: 22,
            }}>
              <Stars />
              <p style={{
                margin: '12px 0 14px', fontFamily: t.display, fontStyle: 'italic',
                fontSize: 19, color: t.ink, lineHeight: 1.35, textWrap: 'pretty',
              }}>“{r.body}”</p>
              <div style={{
                fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                color: t.sub, fontFamily: t.body,
              }}>{r.name} · {r.date}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 22 }}>
          <MLButton variant="ghost" full as="a" href="#/reviews">Read all 680 reviews →</MLButton>
        </div>
      </section>

      {/* ── Studio / About teaser ───────────────────────────────────────── */}
      <section style={{ padding: '64px 20px 0' }}>
        <Stripe id="home-studio" label="studio interior · brass + cream" ratio="3 / 4" radius={4} />
        <div style={{ marginTop: 24 }}>
          <SectionHead
            eyebrow="The Studio"
            title="Two floors above Madison and 76th."
            accentWord="Madison and 76th"
            lede="A four-person practice working with a single ceramist. We never see more than six patients a day."
          />
          <div style={{ marginTop: 22 }}>
            <MLButton variant="secondary" full as="a" href="#/about">Meet the practice →</MLButton>
          </div>
        </div>
      </section>

      {/* ── Journal preview ─────────────────────────────────────────────── */}
      <section style={{ padding: '64px 20px 0' }}>
        <SectionHead eyebrow="The Journal" title="Reading, in the chair." />
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[
            { tag: 'Veneers', date: 'April 2026', title: 'How long do porcelain veneers actually last?', read: '6 min' },
            { tag: 'Care',    date: 'March 2026', title: 'A quiet routine for whitened teeth.',          read: '4 min' },
          ].map((p, i) => (
            <a key={i} href="#/journal" style={{
              display: 'flex', gap: 14, padding: '18px 0',
              borderBottom: `1px solid ${t.rule}`,
              textDecoration: 'none', color: t.ink,
            }}>
              <div style={{ width: 88, flexShrink: 0 }}>
                <Stripe id={`home-journal-${i}`} label="essay" ratio="1 / 1" radius={2} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.gold, marginBottom: 6,
                }}>{p.tag} · {p.date}</div>
                <div style={{
                  fontFamily: t.display, fontSize: 18, lineHeight: 1.25, color: t.ink,
                  textWrap: 'pretty',
                }}>{p.title}</div>
                <div style={{
                  fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: t.sub, marginTop: 8,
                }}>{p.read} read</div>
              </div>
            </a>
          ))}
        </div>
        <div style={{ marginTop: 22 }}>
          <MLButton variant="ghost" full as="a" href="#/journal">All essays →</MLButton>
        </div>
      </section>

      {/* ── Closing CTA ─────────────────────────────────────────────────── */}
      <section style={{ padding: '72px 20px 64px', textAlign: 'center' }}>
        <Ornament style={{ marginBottom: 22 }} />
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
          fontSize: 40, lineHeight: 1.05, letterSpacing: '-0.015em',
          textWrap: 'balance',
        }}>
          A consultation,<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>without obligation.</span>
        </h2>
        <p style={{ margin: '18px auto 26px', color: t.sub, fontSize: 14.5, lineHeight: 1.55, maxWidth: 320 }}>
          Forty-five minutes with Dr. Aubry, an intraoral scan, and a clear plan you can take home.
        </p>
        <MLButton variant="primary" size="lg" full as="a" href="#/contact">Book a consultation</MLButton>
      </section>
    </div>
  );
}

export { Home };
