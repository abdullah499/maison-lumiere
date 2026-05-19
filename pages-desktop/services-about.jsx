import React from 'react';
import { BeforeAfter, Eyebrow, FAQItem, MLButton, Ornament, Stripe } from '../components.jsx';
import { Gallery } from '../pages-features/gallery.jsx';
import { About, TEAM } from '../pages/about.jsx';
import { Contact } from '../pages/contact.jsx';
import { Insurance } from '../pages/insurance.jsx';
import { Journal } from '../pages/journal.jsx';
import { Reviews } from '../pages/reviews.jsx';
import { SERVICE_DETAIL, SERVICE_DETAIL_SLUGS, ServiceDetail, useServiceSlug } from '../pages/service-detail.jsx';
import { SERVICES, Services } from '../pages/services.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — DESKTOP inner pages.
// Services, ServiceDetail, About, Insurance, Reviews, Journal, Contact.

// ─── Shared desktop hero ─────────────────────────────────────────────
function DPageHero({ eyebrow, title, accent, lede, right }) {
  const t = useTheme();
  return (
    <section style={{
      display: 'grid', gridTemplateColumns: right ? '1.1fr 1fr' : '1fr',
      minHeight: 520, borderBottom: `1px solid ${t.rule}`,
    }}>
      <div style={{ padding: '88px clamp(24px, 4vw, 72px) 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '24px 0 0',
          fontSize: 'clamp(56px, 6vw, 96px)', lineHeight: 0.96,
          letterSpacing: '-0.022em', color: t.ink, textWrap: 'balance',
        }}>{title}{accent ? <><br /><span style={{ fontStyle: 'italic', color: t.accent.bg }}>{accent}</span></> : null}</h1>
        {lede ? (
          <p style={{ margin: '28px 0 0', color: t.sub, fontSize: 17, lineHeight: 1.55, maxWidth: 500, textWrap: 'pretty' }}>
            {lede}
          </p>
        ) : null}
      </div>
      {right ? <div style={{ borderLeft: `1px solid ${t.rule}`, position: 'relative' }}>{right}</div> : null}
    </section>
  );
}

// ═══ DESKTOP SERVICES ════════════════════════════════════════════════
function DServices() {
  const t = useTheme();
  return (
    <div>
      <DPageHero
        eyebrow="The Practice"
        title="Five services,"
        accent="performed slowly."
        lede="From a single chip to a complete smile. We will not propose a treatment we would not recommend to a member of our own family."
        right={<Stripe id="dservices-hero" label="ceramist · porcelain" ratio="auto" radius={0} style={{ position: 'absolute', inset: 0, aspectRatio: 'auto' }} />}
      />

      {/* Service rows */}
      <section style={{ padding: '72px clamp(24px, 4vw, 72px) 24px' }}>
        {SERVICES.map((s, i) => (
          <a key={s.slug} href={`#/service/${s.slug}`} style={{
            display: 'grid', gridTemplateColumns: '180px 60px 1fr 1fr 60px',
            gap: 32, alignItems: 'center',
            padding: '36px 0', borderTop: i === 0 ? `1px solid ${t.rule}` : 'none',
            borderBottom: `1px solid ${t.rule}`,
            textDecoration: 'none', color: t.ink,
          }}>
            <Stripe id={`dservices-${s.slug}`} label={s.slug} ratio="4 / 3" radius={2} />
            <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 18, color: t.gold }}>{s.no}</span>
            <div>
              <div style={{
                fontFamily: t.display, fontSize: 32, lineHeight: 1.08, color: t.ink,
                fontWeight: 400, letterSpacing: '-0.015em', marginBottom: 10,
              }}>{s.title}</div>
              <div style={{ color: t.sub, fontSize: 14.5, lineHeight: 1.5, textWrap: 'pretty', maxWidth: 380 }}>{s.lede}</div>
            </div>
            <div style={{
              fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase',
              color: t.ink, fontFamily: t.body,
            }}>{s.meta}</div>
            <span style={{ fontFamily: t.display, color: t.accent.bg, fontSize: 28, justifySelf: 'end' }}>→</span>
          </a>
        ))}
      </section>

      {/* B/A gallery */}
      <section style={{ padding: '88px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 48 }}>
          <div>
            <Eyebrow>The Gallery</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(40px, 4.8vw, 64px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>Twenty-four cases. <span style={{ fontStyle: 'italic', color: t.accent.bg }}>Side by side.</span></h2>
          </div>
          <MLButton variant="ghost" as="a" href="#/gallery">Filter by service ↓</MLButton>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {[
            { label: 'Case 037 · 8 veneers',     meta: 'F · 38 · 6 wk' },
            { label: 'Case 109 · Whitening',     meta: 'M · 45 · 14 d' },
            { label: 'Case 162 · Bonding',       meta: 'F · 29 · 1 v' },
            { label: 'Case 184 · Invisalign',    meta: 'M · 24 · 11 mo' },
            { label: 'Case 201 · Smile Design',  meta: 'F · 52 · 4 wk' },
            { label: 'Case 215 · 4 veneers',     meta: 'F · 41 · 3 wk' },
          ].map((c, i) => (
            <div key={i}>
              <BeforeAfter id={`dservices-ba-${i}`} />
              <div style={{
                marginTop: 14, display: 'flex', justifyContent: 'space-between',
                fontSize: 10.5, letterSpacing: '0.20em', textTransform: 'uppercase',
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
      <section style={{ padding: '120px clamp(24px, 4vw, 72px)', textAlign: 'center' }}>
        <Ornament style={{ marginBottom: 28 }} />
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
          fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1.0,
          letterSpacing: '-0.02em',
        }}>
          Not sure which suits<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>your smile?</span>
        </h2>
        <p style={{ margin: '24px auto 30px', color: t.sub, fontSize: 16, maxWidth: 460 }}>
          Book a 45-minute Smile Design — we&rsquo;ll plan every option, on the day.
        </p>
        <MLButton variant="primary" size="lg" as="a" href="#/contact">Book Smile Design · $240</MLButton>
      </section>
    </div>
  );
}

// ═══ DESKTOP SERVICE DETAIL (data-driven, all 5 services) ═══════════
function DServiceDetail() {
  const t = useTheme();
  const slug = useServiceSlug();
  const d = SERVICE_DETAIL[slug];

  return (
    <div>
      <div style={{
        padding: '20px clamp(24px, 4vw, 72px) 0', fontSize: 10.5, letterSpacing: '0.22em',
        textTransform: 'uppercase', color: t.sub, fontFamily: t.body,
      }}>
        <a href="#/services" style={{ color: t.sub, textDecoration: 'none' }}>Services</a>
        <span style={{ margin: '0 10px', color: t.mute }}>/</span>
        <span style={{ color: t.ink }}>{d.crumb}</span>
      </div>

      <section style={{
        display: 'grid', gridTemplateColumns: '1.1fr 1fr',
        minHeight: 640, borderBottom: `1px solid ${t.rule}`,
      }}>
        <div style={{ padding: '40px clamp(24px, 4vw, 72px) 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 16, color: t.gold, marginBottom: 14 }}>{d.no} · {d.section}</div>
          <h1 style={{
            fontFamily: t.display, fontWeight: 400, margin: 0,
            fontSize: 'clamp(60px, 6.4vw, 100px)', lineHeight: 0.96,
            letterSpacing: '-0.022em', color: t.ink, textWrap: 'balance',
          }}>
            {d.title}<br /><span style={{ fontStyle: 'italic', color: t.accent.bg }}>{d.italic}</span>
          </h1>
          <p style={{ margin: '28px 0 0', color: t.sub, fontSize: 17, lineHeight: 1.55, maxWidth: 480, textWrap: 'pretty' }}>
            {d.lede}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, marginTop: 36, paddingTop: 28, borderTop: `1px solid ${t.rule}` }}>
            {d.statsDesktop.map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: t.display, fontSize: 28, color: t.ink, lineHeight: 1, letterSpacing: '-0.01em' }}>{n}</div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.20em', textTransform: 'uppercase', color: t.sub, marginTop: 8 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 36, display: 'flex', gap: 12 }}>
            <MLButton variant="primary" size="lg" as="a" href="#/contact">Book Smile Design · $240</MLButton>
            <MLButton variant="secondary" size="lg" as="a" href={`mailto:care@maisonlumiere.com?subject=${encodeURIComponent(d.brochureSubject)}`}>Download brochure ↓</MLButton>
          </div>
        </div>
        <div style={{ position: 'relative', borderLeft: `1px solid ${t.rule}` }}>
          <Stripe id={`dsdetail-${slug}-hero`} label={`${d.section.toLowerCase()} · ${d.crumb.toLowerCase()}`} ratio="auto" radius={0} style={{ position: 'absolute', inset: 0, aspectRatio: 'auto' }} />
        </div>
      </section>

      {/* Process — 2 col */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px)', background: t.card, borderBottom: `1px solid ${t.rule}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64 }}>
          <div>
            <Eyebrow>The Process</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>
              {d.processTitle}<br /><span style={{ fontStyle: 'italic', color: t.accent.bg }}>{d.processItalic}</span>
            </h2>
            <p style={{ margin: '24px 0 0', color: t.sub, fontSize: 15.5, lineHeight: 1.55, maxWidth: 380, textWrap: 'pretty' }}>
              {d.processLede}
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 32, rowGap: 0 }}>
            {d.steps.map(([no, title, body]) => (
              <div key={no} style={{ padding: '24px 0', borderBottom: `1px solid ${t.rule}` }}>
                <div style={{ display: 'flex', gap: 14 }}>
                  <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 13, color: t.gold, paddingTop: 3 }}>{no}</span>
                  <div>
                    <div style={{ fontFamily: t.display, fontSize: 22, color: t.ink, lineHeight: 1.18, letterSpacing: '-0.005em' }}>{title}</div>
                    <div style={{ marginTop: 8, color: t.sub, fontSize: 13.5, lineHeight: 1.5 }}>{body}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B/A + FAQ */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <Eyebrow>The Result</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 28px',
              fontSize: 'clamp(40px, 4.6vw, 56px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>
              Quietly <span style={{ fontStyle: 'italic', color: t.accent.bg }}>different.</span>
            </h2>
            <BeforeAfter id={`dsdetail-${slug}-ba`} />
            <div style={{
              marginTop: 14, display: 'flex', justifyContent: 'space-between',
              fontSize: 10.5, letterSpacing: '0.20em', textTransform: 'uppercase',
              color: t.sub, fontFamily: t.body,
            }}>
              <span style={{ color: t.ink }}>{d.caseLabel}</span>
              <span>{d.caseMeta}</span>
            </div>
          </div>
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 28px',
              fontSize: 'clamp(40px, 4.6vw, 56px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>Asked <span style={{ fontStyle: 'italic', color: t.accent.bg }}>most often.</span></h2>
            <div>
              {d.faqs.map((f) => <FAQItem key={f.q} q={f.q} a={f.a} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Sibling services */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 48 }}>
          <div>
            <Eyebrow>Also at the studio</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(40px, 4.6vw, 56px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>Four other <span style={{ fontStyle: 'italic', color: t.accent.bg }}>services.</span></h2>
          </div>
          <MLButton variant="ghost" as="a" href="#/services">All services →</MLButton>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
          {SERVICE_DETAIL_SLUGS.filter((s) => s !== slug).map((s) => {
            const o = SERVICE_DETAIL[s];
            return (
              <a key={s} href={`#/service/${s}`} style={{
                display: 'flex', flexDirection: 'column', gap: 12,
                padding: 24, background: t.card, border: `1px solid ${t.rule}`,
                borderRadius: 4, textDecoration: 'none', color: t.ink,
                minHeight: 200,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 13, color: t.gold }}>{o.no}</span>
                  <span style={{ fontSize: 10, letterSpacing: '0.20em', textTransform: 'uppercase', color: t.sub }}>{o.section}</span>
                </div>
                <div style={{ fontFamily: t.display, fontSize: 24, lineHeight: 1.15, color: t.ink, letterSpacing: '-0.005em', flex: 1 }}>{o.crumb}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: `1px solid ${t.rule}`, paddingTop: 12 }}>
                  <span style={{ fontFamily: t.display, fontSize: 14, color: t.accent.bg }}>{o.stats[0][0]}</span>
                  <span style={{ fontFamily: t.display, fontSize: 18, color: t.accent.bg }}>→</span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section style={{ padding: '120px clamp(24px, 4vw, 72px)', textAlign: 'center' }}>
        <Ornament style={{ marginBottom: 28 }} />
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
          fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: 1.0, letterSpacing: '-0.02em',
        }}>{d.closeTitle} <span style={{ fontStyle: 'italic', color: t.accent.bg }}>{d.closeItalic}</span></h2>
        <p style={{ margin: '20px auto 30px', color: t.sub, fontSize: 16, maxWidth: 460 }}>
          {d.closeSub}
        </p>
        <MLButton variant="primary" size="lg" as="a" href="#/contact">Book a consultation →</MLButton>
      </section>
    </div>
  );
}

// ═══ DESKTOP ABOUT ════════════════════════════════════════════════════
function DAbout() {
  const t = useTheme();
  return (
    <div>
      <DPageHero
        eyebrow="The Studio"
        title="A practice of four."
        accent="And one ceramist."
        lede="Maison Lumière is a small studio on Madison Avenue, two flights above 76th Street. We never see more than six patients in a day, because the slowness is the point."
        right={<Stripe id="dabout-hero" label="studio · north light" ratio="auto" radius={0} style={{ position: 'absolute', inset: 0, aspectRatio: 'auto' }} />}
      />

      {/* Manifesto */}
      <section style={{
        background: t.card, padding: '120px clamp(24px, 4vw, 72px)',
        borderBottom: `1px solid ${t.rule}`, textAlign: 'center',
      }}>
        <Ornament style={{ marginBottom: 32 }} />
        <p style={{
          fontFamily: t.display, fontStyle: 'italic', fontSize: 'clamp(28px, 3.2vw, 40px)',
          lineHeight: 1.25, margin: '0 auto', color: t.ink, maxWidth: 1020,
          letterSpacing: '-0.005em', textWrap: 'balance',
        }}>
          “We chose the word studio deliberately. A clinic measures throughput. A studio
          measures the work. Every veneer we place, you can hold in your hand before it
          is bonded — because we made it, here, in this room.”
        </p>
        <div style={{ marginTop: 28, fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: t.sub }}>
          The house principle
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ marginBottom: 56 }}>
          <Eyebrow>The Team</Eyebrow>
          <h2 style={{
            fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
            fontSize: 'clamp(46px, 5.4vw, 76px)', lineHeight: 0.98,
            letterSpacing: '-0.02em', color: t.ink,
          }}>Four hands you will know <span style={{ fontStyle: 'italic', color: t.accent.bg }}>by name.</span></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
          {TEAM.map((m, i) => (
            <div key={m.name}>
              <Stripe id={`dabout-team-${i}`} label={m.name.split(' ').slice(-1)[0]} ratio="4 / 5" radius={3} />
              <div style={{
                fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                color: t.gold, marginTop: 18, fontFamily: t.body,
              }}>{m.role}</div>
              <div style={{
                fontFamily: t.display, fontSize: 24, lineHeight: 1.15, margin: '10px 0 12px',
                color: t.ink, fontWeight: 400, letterSpacing: '-0.005em',
              }}>{m.name}</div>
              <p style={{ margin: 0, color: t.sub, fontSize: 13.5, lineHeight: 1.55, textWrap: 'pretty' }}>{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Numbers */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <Eyebrow>The House, in figures</Eyebrow>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: '20px 0 48px',
          fontSize: 'clamp(46px, 5.4vw, 76px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink,
        }}>Numbers we keep <span style={{ fontStyle: 'italic', color: t.accent.bg }}>on the wall.</span></h2>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 1,
          background: t.rule, border: `1px solid ${t.rule}`,
        }}>
          {[
            ['4,200', 'smiles delivered'],
            ['680', 'five-star reviews'],
            ['6/day', 'maximum patients'],
            ['0.3 mm', 'enamel removed'],
            ['15 yrs', 'lifespan'],
            ['1', 'in-studio ceramist'],
          ].map(([n, l]) => (
            <div key={l} style={{ background: t.bg, padding: '32px 22px' }}>
              <div style={{ fontFamily: t.display, fontSize: 42, color: t.ink, lineHeight: 1, letterSpacing: '-0.015em' }}>{n}</div>
              <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub, marginTop: 14 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Credentials */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64 }}>
          <div>
            <Eyebrow>Credentials</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(40px, 4.6vw, 56px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>Where we <span style={{ fontStyle: 'italic', color: t.accent.bg }}>trained.</span></h2>
          </div>
          <div>
            {[
              'American Academy of Cosmetic Dentistry · Accredited',
              'American Dental Association · Member',
              'Invisalign® Diamond Provider',
              'HIPAA · NY DOH compliant',
              'New York State Board of Dental Examiners',
            ].map((line) => (
              <div key={line} style={{
                padding: '20px 0', borderBottom: `1px solid ${t.rule}`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                fontFamily: t.display, fontSize: 22, color: t.ink, letterSpacing: '-0.005em',
              }}>
                <span>{line}</span>
                <span style={{ color: t.gold, fontStyle: 'italic' }}>✓</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '120px clamp(24px, 4vw, 72px)', textAlign: 'center' }}>
        <Ornament style={{ marginBottom: 28 }} />
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
          fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: 1.0, letterSpacing: '-0.02em',
        }}>Come and <span style={{ fontStyle: 'italic', color: t.accent.bg }}>see the studio.</span></h2>
        <p style={{ margin: '20px auto 30px', color: t.sub, fontSize: 16, maxWidth: 460 }}>
          A 45-minute consultation with Dr. Aubry — including the studio tour.
        </p>
        <MLButton variant="primary" size="lg" as="a" href="#/contact">Book a visit →</MLButton>
      </section>
    </div>
  );
}

export { DAbout, DPageHero, DServiceDetail, DServices };
