import React from 'react';
import { BeforeAfter, Eyebrow, MLButton, Ornament, Stars, Stripe } from '../components.jsx';
import { Calculator } from '../pages-features/calculator.jsx';
import { Compare } from '../pages-features/compare.jsx';
import { Finder } from '../pages-features/finder.jsx';
import { Journey } from '../pages-features/journey.jsx';
import { TEAM } from '../pages/about.jsx';
import { Home } from '../pages/home.jsx';
import { Insurance } from '../pages/insurance.jsx';
import { Journal, POSTS } from '../pages/journal.jsx';
import { REVIEWS } from '../pages/reviews.jsx';
import { SERVICES } from '../pages/services.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — DESKTOP Home page. Full editorial composition.

function DHome() {
  const t = useTheme();
  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section style={{
        display: 'grid', gridTemplateColumns: '1.05fr 0.95fr',
        minHeight: 720, borderBottom: `1px solid ${t.rule}`,
      }}>
        {/* Left — type */}
        <div style={{
          padding: '88px clamp(24px, 4vw, 72px) 56px', display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between', gap: 48,
        }}>
          <div>
            <Eyebrow>The House · Upper East Side, Manhattan</Eyebrow>
            <h1 style={{
              fontFamily: t.display, fontWeight: 400, margin: '28px 0 0',
              fontSize: 'clamp(72px, 7.2vw, 116px)', lineHeight: 0.94,
              letterSpacing: '-0.025em', color: t.ink, textWrap: 'balance',
            }}>
              A smile,<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>quietly</span><br />
              remade.
            </h1>
            <p style={{
              margin: '34px 0 0', color: t.sub, fontSize: 17, lineHeight: 1.55,
              maxWidth: 460, textWrap: 'pretty',
            }}>
              Porcelain veneers, whitening, and clear aligners performed by a
              board-certified studio of cosmetic dentists on Madison Avenue.
              Same-day digital impressions, hand-finished ceramics —
              results that look like you, only rested.
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 36 }}>
              <MLButton variant="primary" size="lg" as="a" href="#/contact">Book a consultation</MLButton>
              <MLButton variant="secondary" size="lg" as="a" href="#/services">See the work →</MLButton>
            </div>
          </div>

          {/* Trust strip */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18,
            paddingTop: 28, borderTop: `1px solid ${t.rule}`,
          }}>
            {[
              ['12 yrs', 'in practice'],
              ['4,200', 'smiles delivered'],
              ['4.9★', 'on 680 reviews'],
              ['42', 'carriers in-network'],
            ].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: t.display, fontSize: 32, color: t.ink, lineHeight: 1, letterSpacing: '-0.02em' }}>{n}</div>
                <div style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.sub, marginTop: 10,
                }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — image with overlay */}
        <div style={{ position: 'relative', borderLeft: `1px solid ${t.rule}` }}>
          <Stripe id="dhome-hero" label="hero portrait · north light" ratio="auto" radius={0}
            style={{ position: 'absolute', inset: 0, aspectRatio: 'auto' }} />
          {/* Floating insurance card */}
          <div style={{
            position: 'absolute', left: 40, bottom: 40, width: 320,
            background: t.bg, border: `1px solid ${t.rule}`, borderRadius: 4,
            padding: 22, boxShadow: `0 24px 60px ${t.accent.bg}25`,
          }}>
            <div style={{
              fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
              color: t.gold, marginBottom: 12,
            }}>Insurance check · 30 seconds</div>
            <div style={{
              fontFamily: t.display, fontSize: 22, color: t.ink, lineHeight: 1.2,
              marginBottom: 14, letterSpacing: '-0.005em',
            }}>
              Verify your coverage<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>before you sit down.</span>
            </div>
            <div style={{
              height: 36, borderRadius: 999, background: t.card,
              border: `1px solid ${t.rule}`, padding: '0 14px',
              display: 'flex', alignItems: 'center',
              fontSize: 12, color: t.sub, marginBottom: 10,
            }}>Member ID or carrier…</div>
            <MLButton variant="primary" full size="sm" as="a" href="#/insurance">Check coverage →</MLButton>
          </div>
          {/* Top-right ornament label */}
          <div style={{
            position: 'absolute', right: 28, top: 28,
            padding: '8px 14px', background: t.bg, borderRadius: 999,
            fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
            color: t.ink, border: `1px solid ${t.rule}`,
          }}>Est. 2018</div>
        </div>
      </section>

      {/* ── MANIFESTO ────────────────────────────────────────────────── */}
      <section style={{
        background: t.card, padding: '120px clamp(24px, 4vw, 72px)',
        borderBottom: `1px solid ${t.rule}`, textAlign: 'center',
      }}>
        <Ornament style={{ marginBottom: 32 }} />
        <p style={{
          fontFamily: t.display, fontStyle: 'italic', fontWeight: 400,
          fontSize: 'clamp(28px, 3.4vw, 44px)', lineHeight: 1.22,
          margin: '0 auto', color: t.ink, maxWidth: 980,
          letterSpacing: '-0.01em', textWrap: 'balance',
        }}>
          “We work in millimeters and minutes. Every veneer is shaped, layered, and
          fired by hand in our Madison Avenue studio — the way fine jewelry used to be made.”
        </p>
        <div style={{
          marginTop: 32, fontFamily: t.body, fontSize: 11,
          letterSpacing: '0.28em', textTransform: 'uppercase', color: t.sub,
        }}>
          Dr. Camille Aubry · Founder
        </div>
      </section>

      {/* ── SERVICES (editorial table) ───────────────────────────────── */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 24px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64,
          alignItems: 'end', marginBottom: 64,
        }}>
          <div>
            <Eyebrow>The Practice</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(46px, 5.4vw, 80px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
            }}>
              Five services.<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>Performed slowly.</span>
            </h2>
          </div>
          <p style={{
            color: t.sub, fontSize: 16, lineHeight: 1.55, margin: 0,
            maxWidth: 480, textWrap: 'pretty',
          }}>
            From a single tooth to a complete smile, every treatment is paced
            to the porcelain, never to the calendar. We will not propose what
            we would not recommend to a member of our own family.
          </p>
        </div>

        {/* Service rows */}
        <div style={{ borderTop: `1px solid ${t.rule}` }}>
          {[
            { slug: 'veneers',    no: '01', title: 'Porcelain Veneers',  body: 'Hand-layered porcelain, shaped by our in-house ceramist. The most-requested service.', meta: '8 visits · from $1,400 / tooth' },
            { slug: 'whitening',  no: '02', title: 'Whitening',          body: 'In-office whitening with custom take-home trays. Two to eight shades brighter.', meta: '1 visit · from $480' },
            { slug: 'invisalign', no: '03', title: 'Invisalign®',        body: 'Clear aligners, digitally planned to the millimeter. Quiet correction over months.', meta: '8–14 months · from $4,200' },
            { slug: 'bonding',    no: '04', title: 'Composite Bonding',  body: 'Sculpted composite resin for chipped edges, small gaps, and reshaping.', meta: '1–2 visits · from $380' },
            { slug: 'design',     no: '05', title: 'Smile Design',       body: 'A 45-minute consultation, a scan, and a mock-up of every option open to you.', meta: 'Consultation · $240' },
          ].map((s) => (
            <a key={s.slug} href={`#/service/${s.slug}`} style={{
              display: 'grid', gridTemplateColumns: '60px 1.4fr 1.6fr 1fr 60px',
              gap: 28, alignItems: 'center',
              padding: '32px 0', borderBottom: `1px solid ${t.rule}`,
              textDecoration: 'none', color: t.ink,
              transition: 'background .15s',
            }}>
              <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 18, color: t.gold }}>{s.no}</span>
              <span style={{
                fontFamily: t.display, fontSize: 36, lineHeight: 1.05,
                color: t.ink, fontWeight: 400, letterSpacing: '-0.015em',
              }}>{s.title}</span>
              <span style={{ color: t.sub, fontSize: 14.5, lineHeight: 1.5 }}>{s.body}</span>
              <span style={{
                fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase',
                color: t.ink, fontFamily: t.body,
              }}>{s.meta}</span>
              <span style={{
                fontFamily: t.display, fontSize: 26, color: t.accent.bg,
                justifySelf: 'end',
              }}>→</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── BEFORE / AFTER GALLERY ───────────────────────────────────── */}
      <section style={{ padding: '88px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{
          display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
          marginBottom: 48, gap: 32,
        }}>
          <div>
            <Eyebrow>Case studies</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(46px, 5.4vw, 76px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
            }}>
              Drag to see the <span style={{ fontStyle: 'italic', color: t.accent.bg }}>difference.</span>
            </h2>
          </div>
          <MLButton variant="ghost" as="a" href="#/services">View all 24 cases →</MLButton>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {[
            { label: 'Case 037 · 8 veneers',  meta: 'F · 38 · 6 wk' },
            { label: 'Case 109 · Whitening',  meta: 'M · 45 · 14 d' },
            { label: 'Case 162 · Bonding',    meta: 'F · 29 · 1 v' },
          ].map((c, i) => (
            <div key={i}>
              <BeforeAfter id={`dhome-ba-${i}`} />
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

      {/* ── TOOLS STRIP ──────────────────────────────────────────────── */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64,
          marginBottom: 56, alignItems: 'baseline',
        }}>
          <div>
            <Eyebrow>Tools for considering</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
            }}>
              Decide on <span style={{ fontStyle: 'italic', color: t.accent.bg }}>your own time.</span>
            </h2>
          </div>
          <p style={{
            color: t.sub, fontSize: 16, lineHeight: 1.55, margin: 0,
            maxWidth: 480, textWrap: 'pretty',
          }}>
            Five small tools to help you weigh a treatment quietly, in your own
            kitchen, before you ever pick up the phone.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
          background: t.rule, border: `1px solid ${t.rule}`, borderRadius: 4, overflow: 'hidden',
        }}>
          {[
            { to: 'finder',     no: '01', title: 'Treatment Finder',  body: 'Four questions, one recommendation. No email gate.', meta: '2 min · interactive' },
            { to: 'calculator', no: '02', title: 'Cost Calculator',   body: 'Build a plan, see a transparent estimate with payment options.', meta: '60 sec · indicative' },
            { to: 'compare',    no: '03', title: 'Compare treatments',body: 'Four most-asked treatments side by side. Time, money, longevity.', meta: 'Table · 4 columns' },
            { to: 'gallery',    no: '04', title: 'Before · After',    body: 'Drag the handle. Real patients, same chair, same lighting.', meta: '24 cases · 5 services' },
            { to: 'journey',    no: '05', title: 'The Journey',       body: 'Every step laid out plainly — from photograph to final polish.', meta: '5 treatments · stepper' },
            { to: 'insurance',  no: '06', title: 'Insurance check',   body: 'Tell us your insurer and plan. We show the typical coverage range.', meta: 'No PHI · 30 sec' },
          ].map((x) => (
            <a key={x.to} href={`#/${x.to}`} style={{
              background: t.bg, padding: 32, textDecoration: 'none', color: t.ink,
              display: 'flex', flexDirection: 'column', gap: 14, minHeight: 240,
              transition: 'background .15s',
            }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              }}>
                <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 14, color: t.gold }}>{x.no}</span>
                <span style={{
                  fontSize: 10, letterSpacing: '0.20em', textTransform: 'uppercase', color: t.sub,
                }}>{x.meta}</span>
              </div>
              <h3 style={{
                fontFamily: t.display, fontWeight: 400, margin: '0',
                fontSize: 30, lineHeight: 1.1, color: t.ink, letterSpacing: '-0.01em',
              }}>{x.title}</h3>
              <p style={{
                margin: 0, color: t.sub, fontSize: 14, lineHeight: 1.55, flex: 1,
              }}>{x.body}</p>
              <span style={{
                fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase',
                color: t.accent.bg, fontWeight: 500, fontFamily: t.body,
                display: 'flex', alignItems: 'center', gap: 8,
              }}>Open <span style={{ fontFamily: t.display, fontSize: 16 }}>→</span></span>
            </a>
          ))}
        </div>
      </section>

      {/* ── INSURANCE BANNER ─────────────────────────────────────────── */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{
          background: t.accent.bg, color: t.accent.fg,
          borderRadius: 4, display: 'grid', gridTemplateColumns: '1.1fr 1fr',
          gap: 0, overflow: 'hidden',
        }}>
          <div style={{ padding: '64px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{
              fontSize: 10.5, letterSpacing: '0.28em', textTransform: 'uppercase',
              color: 'rgba(244,235,221,0.7)', marginBottom: 22,
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <span style={{ width: 22, height: 1, background: t.gold }} />
              <span>Insurance · in real time</span>
            </div>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: 0,
              fontSize: 'clamp(40px, 4.6vw, 64px)', lineHeight: 1.02,
              color: t.accent.fg, letterSpacing: '-0.018em', textWrap: 'balance',
            }}>
              Know what is covered<br />
              <span style={{ fontStyle: 'italic', color: t.gold }}>before you sit down.</span>
            </h2>
            <p style={{
              color: 'rgba(244,235,221,0.82)', fontSize: 16, lineHeight: 1.55,
              margin: '24px 0 32px', maxWidth: 480,
            }}>
              Enter your carrier in thirty seconds. We&rsquo;ll show your benefits,
              deductibles, and out-of-pocket — no phone calls, no surprises.
            </p>
            <div style={{ display: 'flex', gap: 14 }}>
              <MLButton variant="inverse" size="lg" as="a" href="#/insurance">Check my insurance →</MLButton>
              <a href="#/insurance" style={{
                color: t.gold, textDecoration: 'none', alignSelf: 'center',
                fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', fontFamily: t.body,
              }}>42 carriers in-network</a>
            </div>
          </div>
          <div style={{ background: 'rgba(244,235,221,0.06)', padding: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: '100%', maxWidth: 360, background: t.bg, borderRadius: 4,
              padding: 24, color: t.ink, boxShadow: '0 30px 80px rgba(0,0,0,0.20)',
            }}>
              <div style={{
                fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
                color: t.gold, marginBottom: 12,
              }}>Insurance verification</div>
              <div style={{
                fontFamily: t.display, fontSize: 22, color: t.ink, lineHeight: 1.2,
                marginBottom: 16, letterSpacing: '-0.005em',
              }}>Aetna PPO · $5,600<br />
                <span style={{ fontStyle: 'italic', color: t.accent.bg }}>after coverage</span>
              </div>
              {[
                ['Annual maximum', '$2,500'],
                ['Veneers', '50%'],
                ['Whitening', 'Not covered'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 12, borderBottom: `1px solid ${t.rule}` }}>
                  <span style={{ color: t.sub }}>{k}</span>
                  <span style={{ color: t.accent.bg, fontFamily: t.display, fontSize: 14 }}>{v}</span>
                </div>
              ))}
              <div style={{
                marginTop: 14, fontSize: 9.5, letterSpacing: '0.20em',
                textTransform: 'uppercase', color: t.sub,
              }}>Estimate · 8 porcelain veneers</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────────────── */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '0.9fr 2.1fr', gap: 56,
        }}>
          {/* Side aggregate */}
          <div>
            <Eyebrow>In their words</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
            }}>
              Six hundred and eighty <span style={{ fontStyle: 'italic', color: t.accent.bg }}>quiet</span> recommendations.
            </h2>
            <div style={{
              marginTop: 32, background: t.card, border: `1px solid ${t.rule}`,
              borderRadius: 4, padding: 24,
            }}>
              <div style={{ fontFamily: t.display, fontSize: 72, color: t.accent.bg, lineHeight: 1, letterSpacing: '-0.02em' }}>4.9</div>
              <Stars count={5} size={16} />
              <div style={{ marginTop: 16, borderTop: `1px solid ${t.rule}`, paddingTop: 14 }}>
                {[
                  ['5 ★', 612, '90%'],
                  ['4 ★',  54, '8%'],
                  ['3 ★',  10, '1%'],
                  ['2 ★',   3, '<1%'],
                  ['1 ★',   1, '<1%'],
                ].map(([k, n, pct]) => (
                  <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: t.sub, padding: '4px 0' }}>
                    <span style={{ width: 22, color: t.ink }}>{k}</span>
                    <div style={{ flex: 1, height: 4, background: t.rule, borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: pct, background: t.gold }} />
                    </div>
                    <span style={{ width: 28, textAlign: 'right' }}>{n}</span>
                  </div>
                ))}
              </div>
              <div style={{
                marginTop: 16, fontSize: 10, letterSpacing: '0.20em',
                textTransform: 'uppercase', color: t.gold,
              }}>Verified · Google · Zocdoc · Yelp</div>
            </div>
            <div style={{ marginTop: 22 }}>
              <MLButton variant="ghost" as="a" href="#/reviews">Read all 680 →</MLButton>
            </div>
          </div>
          {/* Grid of 4 reviews */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {REVIEWS.slice(0, 4).map((r, i) => (
              <div key={i} style={{
                background: t.card, border: `1px solid ${t.rule}`,
                borderRadius: 4, padding: 26, display: 'flex', flexDirection: 'column', gap: 14,
              }}>
                <Stars size={13} />
                <p style={{
                  margin: 0, fontFamily: t.display, fontStyle: 'italic',
                  fontSize: 19, color: t.ink, lineHeight: 1.35, textWrap: 'pretty',
                  flex: 1,
                }}>“{r.body}”</p>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                  borderTop: `1px solid ${t.rule}`, paddingTop: 14,
                  fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: t.sub, fontFamily: t.body,
                }}>
                  <span style={{ color: t.ink }}>{r.name}</span>
                  <span style={{ color: t.gold }}>{r.service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STUDIO ───────────────────────────────────────────────────── */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64,
          alignItems: 'center',
        }}>
          <Stripe id="dhome-studio" label="studio interior · Madison Avenue" ratio="4 / 5" radius={4} />
          <div>
            <Eyebrow>The Studio</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
            }}>
              Two floors above<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>Madison and 76th.</span>
            </h2>
            <p style={{
              color: t.sub, fontSize: 16, lineHeight: 1.55, margin: '24px 0 0',
              maxWidth: 460, textWrap: 'pretty',
            }}>
              A four-person practice working with a single ceramist. We never
              see more than six patients in a day. We chose the word studio
              deliberately — a clinic measures throughput, a studio measures the work.
            </p>
            {/* Team strip */}
            <div style={{
              marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14,
            }}>
              {TEAM.map((m, i) => (
                <div key={m.name}>
                  <Stripe id={`dhome-team-${i}`} label={m.name.split(' ').slice(-1)[0]} ratio="1 / 1" radius={2} />
                  <div style={{
                    fontSize: 9, letterSpacing: '0.20em', textTransform: 'uppercase',
                    color: t.gold, marginTop: 10,
                  }}>{m.role.split('·')[0].trim()}</div>
                  <div style={{ fontFamily: t.display, fontSize: 14, color: t.ink, lineHeight: 1.2, marginTop: 4 }}>
                    {m.name.replace('Dr. ', '').replace('Ms. ', '')}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 32 }}>
              <MLButton variant="secondary" as="a" href="#/about">Meet the practice →</MLButton>
            </div>
          </div>
        </div>
      </section>

      {/* ── JOURNAL ──────────────────────────────────────────────────── */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{
          display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
          marginBottom: 48,
        }}>
          <div>
            <Eyebrow>The Journal</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>
              Reading,<br /><span style={{ fontStyle: 'italic', color: t.accent.bg }}>in the chair.</span>
            </h2>
          </div>
          <MLButton variant="ghost" as="a" href="#/journal">All essays →</MLButton>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {POSTS.slice(0, 3).map((p, i) => (
            <a key={i} href="#/journal" style={{
              textDecoration: 'none', color: t.ink, display: 'flex', flexDirection: 'column', gap: 18,
            }}>
              <Stripe id={`dhome-journal-${i}`} label={`essay · ${p.tag.toLowerCase()}`} ratio="4 / 3" radius={3} />
              <div>
                <div style={{
                  fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
                  color: t.gold, marginBottom: 10,
                }}>{p.tag} · {p.date}</div>
                <h3 style={{
                  fontFamily: t.display, fontSize: 24, lineHeight: 1.18, margin: 0,
                  color: t.ink, fontWeight: 400, letterSpacing: '-0.005em', textWrap: 'pretty',
                }}>{p.title}</h3>
                <div style={{
                  fontSize: 10.5, letterSpacing: '0.20em', textTransform: 'uppercase',
                  color: t.sub, marginTop: 14,
                }}>{p.read} read · {p.author}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── CLOSING CTA ──────────────────────────────────────────────── */}
      <section style={{
        padding: '160px clamp(24px, 4vw, 72px)', marginTop: 120,
        background: t.card, borderTop: `1px solid ${t.rule}`, textAlign: 'center',
      }}>
        <Ornament style={{ marginBottom: 32 }} />
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
          fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: 1.0,
          letterSpacing: '-0.022em', textWrap: 'balance',
        }}>
          A consultation,<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>without obligation.</span>
        </h2>
        <p style={{
          margin: '28px auto 36px', color: t.sub, fontSize: 17,
          lineHeight: 1.55, maxWidth: 520,
        }}>
          Forty-five minutes with Dr. Aubry, an intraoral scan, and a clear plan you can take home. $240, fully credited toward treatment.
        </p>
        <MLButton variant="primary" size="lg" as="a" href="#/contact">Book a consultation →</MLButton>
      </section>
    </div>
  );
}

export { DHome };
