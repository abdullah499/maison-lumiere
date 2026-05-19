import React from 'react';
import { BeforeAfter, Eyebrow, FAQItem, MLButton, Ornament, Stars } from '../components.jsx';
import { TreatmentJourney } from '../features.jsx';
import { Journey } from './journey.jsx';
import { About } from '../pages/about.jsx';
import { Insurance, PLAN_COVERAGE, PLAN_TIERS } from '../pages/insurance.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Ad Landing Page (v2).
// Applies 6P's conversion framework: Problem → Promise → Proof → Picture → Push → Price.
// AIDA structure for top of page, PAS for mid-page agitation.
// Mobile + desktop responsive via `compact` prop.

function Landing({ compact = false }) {
  const t = useTheme();
  const px = compact ? 20 : 'clamp(24px, 4vw, 72px)';

  return (
    <div>
      <L_TopBar compact={compact} />
      <L_Hero compact={compact} px={px} />
      <L_Press compact={compact} px={px} />
      <L_Problem compact={compact} px={px} />
      <L_Promise compact={compact} px={px} />
      <L_Proof compact={compact} px={px} />
      <L_Differentiators compact={compact} px={px} />
      <L_BeforeAfter compact={compact} px={px} />
      <L_Journey compact={compact} px={px} />
      <L_Picture compact={compact} px={px} />
      <L_Insurance compact={compact} px={px} />
      <L_Push compact={compact} px={px} />
      <L_Price compact={compact} px={px} />
      <L_Guarantee compact={compact} px={px} />
      <L_FAQ compact={compact} px={px} />
      <L_FinalCTA compact={compact} px={px} />
    </div>
  );
}

// ─── 1. Top Trust Bar ──────────────────────────────────────────────────
function L_TopBar({ compact }) {
  const t = useTheme();
  return (
    <div style={{
      background: t.ink, color: t.bg, padding: compact ? '8px 16px' : '10px 32px',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: compact ? 10 : 28,
      fontSize: compact ? 9.5 : 10.5, letterSpacing: '0.20em', textTransform: 'uppercase',
      fontFamily: t.body, fontWeight: 500, flexWrap: 'wrap', textAlign: 'center',
    }}>
      <span style={{ color: t.gold }}>★ 4.9 · 680 reviews</span>
      <span style={{ color: 'rgba(244,235,221,0.4)' }}>·</span>
      <span>HIPAA · NY DOH licensed</span>
      <span style={{ display: compact ? 'none' : 'inline', color: 'rgba(244,235,221,0.4)' }}>·</span>
      <span style={{ display: compact ? 'none' : 'inline' }}>42 carriers accepted</span>
    </div>
  );
}

// ─── 2. Hero — AIDA Attention + Interest ───────────────────────────────
function L_Hero({ compact, px }) {
  const t = useTheme();
  return (
    <section style={{ padding: compact ? '32px 20px 28px' : `72px ${px} 56px`, background: t.bg }}>
      <div style={{
        display: compact ? 'flex' : 'grid',
        flexDirection: compact ? 'column' : undefined,
        gridTemplateColumns: compact ? undefined : '1.15fr 1fr',
        gap: compact ? 28 : 56, alignItems: 'center',
      }}>
        <div>
          {/* Urgency badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '6px 14px', borderRadius: 999, border: `1px solid ${t.gold}`,
            color: t.gold, fontSize: compact ? 9.5 : 10.5, letterSpacing: '0.22em',
            textTransform: 'uppercase', fontWeight: 500, marginBottom: 22,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%', background: t.gold,
              animation: 'mlPulse 1.8s ease-in-out infinite',
            }} />
            5 May consultations remain · $120 (50% off)
          </div>
          <style>{`@keyframes mlPulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.35 } }`}</style>

          {/* Headline — Question hook ("warning + curiosity" from copy framework) */}
          <h1 style={{
            fontFamily: t.display, fontWeight: 400, margin: 0,
            fontSize: compact ? 'clamp(40px, 11vw, 56px)' : 'clamp(56px, 5.6vw, 84px)',
            lineHeight: 0.98, letterSpacing: '-0.022em', color: t.ink, textWrap: 'balance',
          }}>
            Stop hiding<br />
            your smile in<br />
            <span style={{ fontStyle: 'italic', color: t.accent.bg }}>every photo.</span>
          </h1>

          {/* Sub-headline — extends the promise */}
          <p style={{
            margin: '22px 0 0', color: t.sub,
            fontSize: compact ? 15.5 : 18, lineHeight: 1.55,
            maxWidth: 540, textWrap: 'pretty',
          }}>
            Forty-five minutes with Dr. Aubry. A 3-D scan, a smile mock-up you can
            try in your own mouth, and a written plan you take home —
            <span style={{ color: t.ink, fontWeight: 500 }}> $120 this month</span>{' '}
            <span style={{ textDecoration: 'line-through', color: t.mute }}>$240</span>,
            and fully credited toward any treatment.
          </p>

          {/* Primary + secondary CTA — mobile stacks, desktop inline */}
          <div style={{
            marginTop: 26, display: 'flex', gap: 10,
            flexDirection: compact ? 'column' : 'row',
          }}>
            <MLButton variant="primary" size="lg" full={compact} as="a" href="#/contact">
              Claim my $120 consultation
            </MLButton>
            <MLButton variant="secondary" size="lg" full={compact} as="a" href="tel:+12124770600">
              Or call (212) 477-0600
            </MLButton>
          </div>

          {/* Trust bullets — under CTAs */}
          <div style={{
            marginTop: 28, display: 'grid',
            gridTemplateColumns: compact ? '1fr' : 'repeat(2, 1fr)',
            gap: compact ? 10 : 14,
          }}>
            {[
              ['1,240+ smiles',     'designed since 2018'],
              ['4.9 / 5 rating',    '680 verified reviews'],
              ['No-obligation',     '100% refund if you walk away'],
              ['Insurance friendly', '42 carriers in-network'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{
                  width: 18, height: 18, borderRadius: '50%', background: t.accent.bg,
                  color: t.accent.fg, fontSize: 10, display: 'grid', placeItems: 'center',
                  flexShrink: 0, marginTop: 2,
                }}>✓</span>
                <div>
                  <div style={{ fontFamily: t.body, fontSize: compact ? 13 : 13.5, color: t.ink, fontWeight: 500 }}>{k}</div>
                  <div style={{ fontSize: compact ? 11.5 : 12, color: t.sub, marginTop: 1 }}>{v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form card — Push + simple intake */}
        <L_FormCard compact={compact} />
      </div>
    </section>
  );
}

function L_FormCard({ compact }) {
  const t = useTheme();
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({ concern: '', name: '', phone: '' });
  const concerns = ['Whitening', 'Veneers', 'Alignment', 'Full smile design', 'Not sure yet'];

  return (
    <div style={{
      background: t.card, border: `1px solid ${t.rule}`,
      borderRadius: 6, padding: compact ? 22 : 28,
      boxShadow: '0 24px 60px rgba(26,20,22,0.10)',
      width: '100%', boxSizing: 'border-box',
    }}>
      <div style={{
        fontSize: compact ? 9.5 : 10.5, letterSpacing: '0.24em', textTransform: 'uppercase',
        color: t.gold, marginBottom: 6, fontWeight: 500,
      }}>
        Free 45-minute consultation
      </div>
      <div style={{
        fontFamily: t.display, fontSize: compact ? 22 : 26, color: t.ink,
        lineHeight: 1.18, letterSpacing: '-0.005em', marginBottom: 6,
      }}>
        Reserve in <span style={{ fontStyle: 'italic', color: t.accent.bg }}>60 seconds.</span>
      </div>
      <p style={{
        margin: '0 0 18px', color: t.sub, fontSize: compact ? 12.5 : 13.5,
        lineHeight: 1.5,
      }}>
        We'll text you within the working day to confirm a time that suits you.
      </p>

      {/* Progress indicator */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i <= step ? t.accent.bg : t.rule,
            transition: 'background .25s',
          }} />
        ))}
      </div>

      {step === 0 ? (
        <div>
          <label style={{ ...labelStyle(t), marginBottom: 12 }}>
            What's on your mind?
          </label>
          <div style={{ display: 'grid', gap: 8 }}>
            {concerns.map((c) => (
              <button
                key={c}
                onClick={() => { setData({ ...data, concern: c }); setStep(1); }}
                style={{
                  textAlign: 'left', padding: '13px 16px', borderRadius: 4,
                  border: `1px solid ${data.concern === c ? t.accent.bg : t.rule}`,
                  background: data.concern === c ? t.accent.tint : t.bg,
                  fontFamily: t.body, fontSize: compact ? 13.5 : 14, color: t.ink,
                  cursor: 'pointer', transition: 'all .15s',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}
              >
                <span>{c}</span>
                <span style={{ color: t.accent.bg, fontSize: 16 }}>›</span>
              </button>
            ))}
          </div>
        </div>
      ) : step === 1 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={labelStyle(t)}>First name</label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="Sarah"
              style={inputStyle(t)}
            />
          </div>
          <div>
            <label style={labelStyle(t)}>Mobile (for text confirmation)</label>
            <input
              type="tel"
              value={data.phone}
              onChange={(e) => setData({ ...data, phone: e.target.value })}
              placeholder="(212) 555-0100"
              style={inputStyle(t)}
            />
          </div>
          <MLButton
            variant="primary"
            full
            onClick={() => data.name && data.phone && setStep(2)}
            style={{ marginTop: 4 }}
          >
            Claim my $120 spot →
          </MLButton>
          <button
            onClick={() => setStep(0)}
            style={{
              background: 'transparent', border: 'none', color: t.sub, fontSize: 12,
              cursor: 'pointer', textDecoration: 'underline', alignSelf: 'flex-start',
              fontFamily: t.body,
            }}
          >
            ← back
          </button>
        </div>
      ) : (
        <div style={{
          textAlign: 'center', padding: '14px 0',
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%', background: t.accent.bg,
            color: t.accent.fg, fontFamily: t.display, fontSize: 28,
            display: 'grid', placeItems: 'center', margin: '0 auto 16px',
          }}>✓</div>
          <div style={{
            fontFamily: t.display, fontSize: compact ? 22 : 26, color: t.ink,
            lineHeight: 1.2, marginBottom: 10,
          }}>
            We have you, <span style={{ fontStyle: 'italic', color: t.accent.bg }}>{data.name || 'friend'}.</span>
          </div>
          <p style={{ margin: 0, color: t.sub, fontSize: compact ? 13 : 14, lineHeight: 1.55 }}>
            A real person will text you within the working day to confirm your $120
            consultation. Check your phone for our verification message.
          </p>
        </div>
      )}

      <div style={{
        marginTop: 18, fontSize: 10.5, color: t.mute, lineHeight: 1.5, textAlign: 'center',
      }}>
        HIPAA-compliant. We never sell your data. No marketing email, ever.
      </div>
    </div>
  );
}

function labelStyle(t) {
  return {
    display: 'block', fontFamily: t.body, fontSize: 11, letterSpacing: '0.18em',
    textTransform: 'uppercase', color: t.sub, fontWeight: 500, marginBottom: 6,
  };
}

function inputStyle(t) {
  return {
    width: '100%', padding: '12px 14px', borderRadius: 4,
    border: `1px solid ${t.rule}`, background: t.bg,
    fontFamily: t.body, fontSize: 14, color: t.ink, boxSizing: 'border-box',
    outline: 'none',
  };
}

// ─── 3. Press / Authority bar ──────────────────────────────────────────
function L_Press({ compact, px }) {
  const t = useTheme();
  return (
    <section style={{ padding: compact ? '0 20px 24px' : `0 ${px} 48px` }}>
      <div style={{
        padding: compact ? '20px 0' : '28px 0',
        borderTop: `1px solid ${t.rule}`, borderBottom: `1px solid ${t.rule}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: compact ? 12 : 28, flexWrap: 'wrap',
      }}>
        <span style={{
          fontSize: compact ? 9.5 : 10, letterSpacing: '0.26em', textTransform: 'uppercase',
          color: t.sub, fontFamily: t.body, flexShrink: 0,
        }}>As featured in</span>
        {['Vogue', 'The New York Times', 'New York Magazine', 'Architectural Digest', 'Town & Country'].map((p) => (
          <span key={p} style={{
            fontFamily: t.display, fontSize: compact ? 13 : 18, color: t.ink,
            letterSpacing: '0.01em', fontStyle: 'italic', opacity: 0.78,
          }}>{p}</span>
        ))}
      </div>
    </section>
  );
}

// ─── 4. Problem agitation (PAS — Problem + Agitate) ────────────────────
function L_Problem({ compact, px }) {
  const t = useTheme();
  const pains = [
    { q: '"I smile with my mouth closed in photos."', a: 'Internal: confidence' },
    { q: '"I\'ve tried whitening strips for years and nothing sticks."', a: 'External: results' },
    { q: '"Every dentist says something different."', a: 'External: trust' },
    { q: '"I don\'t want to look fake."', a: 'Philosophical: identity' },
  ];
  return (
    <section style={{
      padding: compact ? '32px 20px' : `64px ${px}`,
      background: t.card,
    }}>
      <div style={{ maxWidth: 920, margin: '0 auto' }}>
        <Eyebrow>What we hear, every week</Eyebrow>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 14px',
          fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
          lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
          maxWidth: 720,
        }}>
          You aren't broken.<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>You're just tired of guessing.</span>
        </h2>
        <p style={{
          margin: '0 0 32px', color: t.sub,
          fontSize: compact ? 14.5 : 16, lineHeight: 1.6, maxWidth: 560, textWrap: 'pretty',
        }}>
          Most of our patients have spent years stuck between drugstore whitening
          that fades, dentists who push veneers on day one, and Instagram smiles
          that look frankly unsettling. Here's what they tell us before they
          finally book:
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(2, 1fr)',
          gap: compact ? 12 : 16,
        }}>
          {pains.map((p) => (
            <div key={p.q} style={{
              padding: compact ? '18px 20px' : '22px 26px',
              background: t.bg, border: `1px solid ${t.rule}`, borderRadius: 4,
              borderLeft: `2px solid ${t.gold}`,
            }}>
              <div style={{
                fontFamily: t.display, fontStyle: 'italic',
                fontSize: compact ? 17 : 20, color: t.ink, lineHeight: 1.35,
                letterSpacing: '-0.005em',
              }}>{p.q}</div>
              <div style={{
                marginTop: 10, fontSize: 10, letterSpacing: '0.22em',
                textTransform: 'uppercase', color: t.sub, fontWeight: 500,
              }}>— {p.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 5. Promise (6P · Promise — Solve from PAS) ────────────────────────
function L_Promise({ compact, px }) {
  const t = useTheme();
  return (
    <section style={{ padding: compact ? '40px 20px 32px' : `80px ${px} 56px` }}>
      <div style={{ maxWidth: 920, margin: '0 auto', textAlign: compact ? 'left' : 'center' }}>
        <Eyebrow style={{ justifyContent: compact ? 'flex-start' : 'center' }}>The promise</Eyebrow>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 22px',
          fontSize: compact ? 'clamp(30px, 9vw, 40px)' : 'clamp(40px, 4.4vw, 60px)',
          lineHeight: 1.02, letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
          maxWidth: 820, marginLeft: compact ? 0 : 'auto', marginRight: compact ? 0 : 'auto',
        }}>
          In <span style={{ fontStyle: 'italic', color: t.accent.bg }}>45 minutes</span> you'll know
          exactly what your smile can become — and what it will cost. No upsell, no surprise.
        </h2>
        <p style={{
          margin: '0 auto', color: t.sub,
          fontSize: compact ? 15 : 17, lineHeight: 1.6,
          maxWidth: 640, textWrap: 'pretty',
        }}>
          One sitting with Dr. Aubry, a calibrated 3-D scan of your teeth, a digital
          mock-up you can actually try in your mouth, and a written plan you take home.
          If you walk away that same afternoon, you keep the plan — and we refund
          the consultation in full.
        </p>
      </div>
    </section>
  );
}

// ─── 6. Proof (6P · Proof) — testimonials ──────────────────────────────
function L_Proof({ compact, px }) {
  const t = useTheme();
  const testimonials = [
    {
      quote: "I'd spent eight years saying 'next year' about my front teeth. Forty-five minutes here and I had a plan, a price, and zero pressure. I booked the work three days later.",
      name: 'Sarah K.',
      role: 'Editor · Manhattan',
      result: 'Six porcelain veneers',
      slot: 'landing-test-1',
    },
    {
      quote: "Other places quoted me $40k and pushed veneers. Dr. Aubry said whitening and bonding would get me 90% of the way for under five. He was right, and I have my old teeth.",
      name: 'Marcus T.',
      role: 'Architect',
      result: 'Whitening + bonding',
      slot: 'landing-test-2',
    },
    {
      quote: "What sold me was the mock-up. I wore my new smile around the house for an evening before they touched a single tooth. That's the only place I've ever felt safe saying yes.",
      name: 'Priya R.',
      role: 'Founder · Brooklyn',
      result: 'Full smile design',
      slot: 'landing-test-3',
    },
  ];

  return (
    <section style={{
      padding: compact ? '32px 20px' : `64px ${px}`,
      background: t.card,
    }}>
      <Eyebrow>Real patients, real names</Eyebrow>
      <h2 style={{
        fontFamily: t.display, fontWeight: 400, margin: '18px 0 36px',
        fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
        lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
        maxWidth: 720,
      }}>
        Don't take our word — <span style={{ fontStyle: 'italic', color: t.accent.bg }}>take theirs.</span>
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: compact ? '1fr' : 'repeat(3, 1fr)',
        gap: compact ? 16 : 24,
      }}>
        {testimonials.map((tt) => (
          <article key={tt.name} style={{
            padding: compact ? 22 : 28,
            background: t.bg, border: `1px solid ${t.rule}`, borderRadius: 4,
            display: 'flex', flexDirection: 'column', gap: 16,
          }}>
            <Stars count={5} size={13} />
            <blockquote style={{
              margin: 0, fontFamily: t.display, fontStyle: 'italic',
              fontSize: compact ? 16 : 18, color: t.ink, lineHeight: 1.45,
              letterSpacing: '-0.005em', textWrap: 'pretty',
            }}>
              "{tt.quote}"
            </blockquote>
            <div style={{
              marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 12,
              paddingTop: 16, borderTop: `1px solid ${t.rule}`,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%', overflow: 'hidden',
                background: t.accent.tint, flexShrink: 0, position: 'relative',
                border: `1px solid ${t.rule}`,
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `repeating-linear-gradient(135deg, ${t.accent.soft} 0 6px, transparent 6px 12px)`,
                }} />
                <image-slot
                  id={tt.slot}
                  placeholder="portrait"
                  style={{ position: 'absolute', inset: 0, background: 'transparent', border: 'none' }}
                ></image-slot>
              </div>
              <div>
                <div style={{ fontFamily: t.body, fontSize: 13.5, fontWeight: 500, color: t.ink }}>{tt.name}</div>
                <div style={{ fontSize: 11.5, color: t.sub, marginTop: 1 }}>{tt.role}</div>
              </div>
              <div style={{
                marginLeft: 'auto', fontSize: 10, letterSpacing: '0.18em',
                textTransform: 'uppercase', color: t.gold, fontWeight: 500,
                textAlign: 'right', lineHeight: 1.3, maxWidth: 100,
              }}>{tt.result}</div>
            </div>
          </article>
        ))}
      </div>

      {/* Stats strip */}
      <div style={{
        marginTop: compact ? 28 : 40, padding: compact ? '20px 0' : '28px 0',
        borderTop: `1px solid ${t.rule}`,
        display: 'grid',
        gridTemplateColumns: compact ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
        gap: compact ? 18 : 24, textAlign: 'center',
      }}>
        {[
          ['1,240+', 'smiles designed'],
          ['97%',    'choose to proceed'],
          ['4.9★',   '680 reviews'],
          ['12 yrs', 'on Madison Ave.'],
        ].map(([n, l]) => (
          <div key={l}>
            <div style={{
              fontFamily: t.display, fontSize: compact ? 28 : 38,
              color: t.accent.bg, lineHeight: 1, letterSpacing: '-0.01em',
            }}>{n}</div>
            <div style={{
              marginTop: 6, fontSize: compact ? 10.5 : 11.5, color: t.sub,
              letterSpacing: '0.16em', textTransform: 'uppercase',
            }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── 7. Differentiators ────────────────────────────────────────────────
function L_Differentiators({ compact, px }) {
  const t = useTheme();
  const items = [
    {
      no: '01',
      title: 'In-house ceramist',
      body: 'Every veneer is hand-layered upstairs, by the person who will photograph it the next morning. No outsourced labs. No two-week wait for a "do-over."',
    },
    {
      no: '02',
      title: 'Mock-up before commit',
      body: 'You try the new smile on — in composite, in your own mouth, for an evening — before we prepare a single tooth. If it doesn\'t feel like you, it doesn\'t happen.',
    },
    {
      no: '03',
      title: 'Written quote, day of consult',
      body: 'No bait-and-switch. The price you read on the day you arrive is the price you pay. We even credit the $120 consult toward whatever you choose.',
    },
  ];
  return (
    <section style={{ padding: compact ? '36px 20px 32px' : `72px ${px} 56px` }}>
      <Eyebrow>Why Maison Lumière</Eyebrow>
      <h2 style={{
        fontFamily: t.display, fontWeight: 400, margin: '18px 0 32px',
        fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
        lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
        maxWidth: 760,
      }}>
        Three things <span style={{ fontStyle: 'italic', color: t.accent.bg }}>we do differently.</span>
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: compact ? '1fr' : 'repeat(3, 1fr)',
        gap: compact ? 14 : 24,
      }}>
        {items.map(({ no, title, body }) => (
          <div key={no} style={{
            padding: compact ? 22 : 30,
            background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4,
          }}>
            <div style={{
              fontFamily: t.display, fontStyle: 'italic', fontSize: 14,
              color: t.gold, marginBottom: 14,
            }}>{no}</div>
            <div style={{
              fontFamily: t.display, fontSize: compact ? 22 : 26, color: t.ink,
              lineHeight: 1.15, letterSpacing: '-0.005em',
            }}>{title}</div>
            <div style={{
              marginTop: 12, color: t.sub, fontSize: compact ? 13.5 : 14, lineHeight: 1.6,
              textWrap: 'pretty',
            }}>{body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── 8. Before/After demo ──────────────────────────────────────────────
function L_BeforeAfter({ compact, px }) {
  const t = useTheme();
  return (
    <section style={{
      padding: compact ? '24px 20px 32px' : `56px ${px} 64px`,
      background: t.card,
    }}>
      <div style={{
        display: compact ? 'flex' : 'grid',
        flexDirection: compact ? 'column' : undefined,
        gridTemplateColumns: compact ? undefined : '1.05fr 1fr',
        gap: compact ? 22 : 56, alignItems: 'center',
      }}>
        <div>
          <Eyebrow>Drag the handle</Eyebrow>
          <h2 style={{
            fontFamily: t.display, fontWeight: 400, margin: '16px 0 0',
            fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
            lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
          }}>
            Forty-five minutes,<br />
            <span style={{ fontStyle: 'italic', color: t.accent.bg }}>a different reflection.</span>
          </h2>
          <p style={{
            margin: '18px 0 0', color: t.sub,
            fontSize: compact ? 14.5 : 16, lineHeight: 1.6, maxWidth: 460, textWrap: 'pretty',
          }}>
            Real patient, real lighting, no retouching. The work shown was
            five appointments over four weeks — and could have been you, last spring.
          </p>
          <div style={{
            marginTop: 22, display: 'flex', gap: 10,
            flexDirection: compact ? 'column' : 'row',
          }}>
            <MLButton variant="primary" size="lg" full={compact} as="a" href="#/contact">
              Claim my $120 consultation
            </MLButton>
            <MLButton variant="secondary" full={compact} as="a" href="#/gallery">See more cases →</MLButton>
          </div>
        </div>
        <div>
          <BeforeAfter id="landing-ba-v2" />
        </div>
      </div>
    </section>
  );
}

// ─── 8b. Treatment Journey — interactive timeline ──────────────────────
function L_Journey({ compact, px }) {
  const t = useTheme();
  return (
    <section style={{ padding: compact ? '32px 20px 8px' : `72px ${px} 24px` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Eyebrow>Treatment journey · interactive</Eyebrow>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 14px',
          fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
          lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
          maxWidth: 760,
        }}>
          Every step laid out plainly, <span style={{ fontStyle: 'italic', color: t.accent.bg }}>before you commit.</span>
        </h2>
        <p style={{
          margin: '0 0 28px', color: t.sub,
          fontSize: compact ? 14.5 : 16, lineHeight: 1.6, maxWidth: 560, textWrap: 'pretty',
        }}>
          Pick the treatment you’re curious about and we’ll show you exactly what
          happens, when it happens, and how long each step actually takes. No
          surprises, no &ldquo;a few weeks&rdquo; vagueness.
        </p>
        <TreatmentJourney initial="veneers" compact={compact} />
      </div>
    </section>
  );
}

// ─── 9. Picture (6P · Picture) — sensory walkthrough ───────────────
function L_Picture({ compact, px }) {
  const t = useTheme();
  const steps = [
    {
      time: '0:00',
      title: 'The door',
      body: 'A doorman, a quiet elevator, our private suite. No fluorescent light, no chemical smell, no clipboards. Tea or sparkling water, your choice.',
    },
    {
      time: '0:08',
      title: 'The scan',
      body: 'A wand — not a tray of impression goo — passes over your teeth. Ninety seconds. You watch a 3-D model of your own smile rotate on the screen.',
    },
    {
      time: '0:22',
      title: 'The mock-up',
      body: 'Dr. Aubry sketches three directions over your scan. You pick one. He sculpts it onto your real teeth in composite while you watch. You smile in a mirror.',
    },
    {
      time: '0:38',
      title: 'The plan',
      body: 'You leave with the mock-up still on (it stays for an evening), a printed plan, a transparent quote, and zero pressure. No follow-up call unless you ask.',
    },
  ];
  return (
    <section style={{ padding: compact ? '40px 20px 32px' : `80px ${px} 64px` }}>
      <Eyebrow>Picture this</Eyebrow>
      <h2 style={{
        fontFamily: t.display, fontWeight: 400, margin: '18px 0 32px',
        fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
        lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
        maxWidth: 720,
      }}>
        What the <span style={{ fontStyle: 'italic', color: t.accent.bg }}>45 minutes</span> actually feels like.
      </h2>
      <div style={{ display: 'grid', gap: compact ? 0 : 0 }}>
        {steps.map((s, i) => (
          <div key={s.time} style={{
            display: 'grid',
            gridTemplateColumns: compact ? '64px 1fr' : '120px 1fr 2fr',
            gap: compact ? 14 : 28,
            padding: compact ? '18px 0' : '24px 0',
            borderTop: i === 0 ? `1px solid ${t.rule}` : 'none',
            borderBottom: `1px solid ${t.rule}`,
            alignItems: 'flex-start',
          }}>
            <div style={{
              fontFamily: t.mono, fontSize: compact ? 12 : 13, color: t.accent.bg,
              letterSpacing: '0.04em', fontWeight: 500, paddingTop: 4,
            }}>{s.time}</div>
            <div style={{
              fontFamily: t.display, fontSize: compact ? 20 : 26, color: t.ink,
              lineHeight: 1.2, letterSpacing: '-0.005em',
              gridColumn: compact ? '1 / 3' : undefined,
              gridRow: compact ? '2' : undefined,
              order: compact ? 2 : undefined,
            }}>{s.title}</div>
            <div style={{
              color: t.sub, fontSize: compact ? 13.5 : 15, lineHeight: 1.6,
              textWrap: 'pretty', maxWidth: 560,
              gridColumn: compact ? '1 / 3' : undefined,
              order: compact ? 3 : undefined,
            }}>{s.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── 9b. Insurance Checker — embedded verification tool ────────────────
function L_Insurance({ compact, px }) {
  const t = useTheme();
  const carriers = ['Aetna', 'Cigna', 'Delta Dental', 'MetLife', 'UnitedHealthcare', 'Guardian', 'Humana'];
  const tiers = (typeof PLAN_TIERS !== 'undefined' && PLAN_TIERS) || ['PPO / Premium', 'PPO / Standard', 'HMO / Basic'];
  const coverageMap = (typeof PLAN_COVERAGE !== 'undefined' && PLAN_COVERAGE) || {};
  const [carrier, setCarrier] = React.useState('');
  const [plan, setPlan] = React.useState('');
  const [step, setStep] = React.useState(0); // 0 form, 1 loading, 2 result

  const verify = () => {
    if (!carrier || !plan) return;
    setStep(1);
    setTimeout(() => setStep(2), 800);
  };
  const reset = () => { setStep(0); };
  const coverage = coverageMap[plan];

  return (
    <section style={{
      padding: compact ? '40px 20px 32px' : `80px ${px} 64px`,
      background: t.card,
    }}>
      <div style={{
        display: compact ? 'flex' : 'grid',
        flexDirection: compact ? 'column' : undefined,
        gridTemplateColumns: compact ? undefined : '1fr 1.1fr',
        gap: compact ? 24 : 56, alignItems: 'center',
        maxWidth: 1100, margin: '0 auto',
      }}>
        <div>
          <Eyebrow>Insurance verification · live</Eyebrow>
          <h2 style={{
            fontFamily: t.display, fontWeight: 400, margin: '18px 0 14px',
            fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
            lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
          }}>
            Know what is covered <span style={{ fontStyle: 'italic', color: t.accent.bg }}>before you sit down.</span>
          </h2>
          <p style={{
            margin: '0 0 22px', color: t.sub,
            fontSize: compact ? 14.5 : 16, lineHeight: 1.6,
            maxWidth: 480, textWrap: 'pretty',
          }}>
            Pick your insurer and plan tier. We&rsquo;ll show typical coverage ranges
            for every treatment we offer — no member ID, no phone calls, no PHI.
          </p>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
            color: t.gold, fontWeight: 500,
          }}>
            <span>HIPAA-compliant</span>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: t.gold }} />
            <span>42 carriers in-network</span>
          </div>
        </div>

        <div style={{
          background: t.bg, border: `1px solid ${t.rule}`,
          borderRadius: 6, padding: compact ? 22 : 28,
          boxShadow: '0 20px 48px rgba(26,20,22,0.08)',
        }}>
          {step === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={labelStyle(t)}>Insurance company</label>
                <select
                  value={carrier}
                  onChange={(e) => setCarrier(e.target.value)}
                  style={{
                    ...inputStyle(t),
                    appearance: 'none',
                    backgroundImage: `linear-gradient(45deg, transparent 50%, ${t.accent.bg} 50%), linear-gradient(135deg, ${t.accent.bg} 50%, transparent 50%)`,
                    backgroundPosition: `calc(100% - 18px) 18px, calc(100% - 13px) 18px`,
                    backgroundSize: '5px 5px, 5px 5px',
                    backgroundRepeat: 'no-repeat',
                    paddingRight: 36,
                  }}
                >
                  <option value="">Select your insurer</option>
                  {carriers.map((c) => <option key={c} value={c}>{c}</option>)}
                  <option value="Other">Other / not listed</option>
                </select>
              </div>
              <div>
                <label style={labelStyle(t)}>Plan tier</label>
                <div style={{ display: 'grid', gap: 8 }}>
                  {tiers.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlan(p)}
                      style={{
                        textAlign: 'left', padding: '12px 14px', borderRadius: 4,
                        border: `1px solid ${plan === p ? t.accent.bg : t.rule}`,
                        background: plan === p ? t.accent.tint : 'transparent',
                        fontFamily: t.body, fontSize: 13.5, color: t.ink,
                        cursor: 'pointer', transition: 'all .15s',
                      }}
                    >
                      <div style={{ fontWeight: 500 }}>{p}</div>
                      {coverageMap[p] ? (
                        <div style={{ fontSize: 11.5, color: t.sub, marginTop: 3, lineHeight: 1.4 }}>
                          {coverageMap[p].blurb}
                        </div>
                      ) : null}
                    </button>
                  ))}
                </div>
              </div>
              <MLButton variant="primary" size="lg" full onClick={verify}>
                See my coverage range →
              </MLButton>
              <div style={{ fontSize: 10.5, color: t.mute, lineHeight: 1.5, textAlign: 'center' }}>
                Ranges shown are typical, not a quote. Exact benefits are confirmed in writing on the day.
              </div>
            </div>
          ) : step === 1 ? (
            <div style={{
              padding: '48px 0', textAlign: 'center',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                border: `1.5px solid ${t.accent.soft}`, borderTopColor: t.accent.bg,
                animation: 'ml-spin-l 0.9s linear infinite',
              }} />
              <style>{`@keyframes ml-spin-l { to { transform: rotate(360deg); } }`}</style>
              <div style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 18, color: t.ink }}>
                Looking up {carrier}…
              </div>
              <div style={{ fontSize: 10.5, color: t.sub, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                No PHI · Typical ranges
              </div>
            </div>
          ) : (
            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '0 0 16px', borderBottom: `1px solid ${t.rule}`,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', background: t.accent.bg,
                  display: 'grid', placeItems: 'center', color: t.accent.fg, fontSize: 14,
                }}>✓</div>
                <div>
                  <div style={{ fontFamily: t.display, fontSize: 18, color: t.ink, lineHeight: 1.1 }}>
                    {carrier}
                  </div>
                  <div style={{ fontSize: 10.5, color: t.sub, letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 3 }}>
                    {plan}
                  </div>
                </div>
              </div>
              <div style={{ padding: '14px 0', borderBottom: `1px solid ${t.rule}` }}>
                <div style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.sub, marginBottom: 6,
                }}>Typical annual maximum</div>
                <div style={{ fontFamily: t.display, fontSize: 26, color: t.accent.bg, letterSpacing: '-0.01em' }}>
                  {coverage ? coverage.annual : '—'}
                </div>
              </div>
              <div style={{ padding: '14px 0 4px' }}>
                {coverage && coverage.rows.slice(0, 4).map(([service, loP, hiP, loE, hiE]) => {
                  const notCovered = loP === 0 && hiP === 0;
                  const pctLabel = notCovered ? 'Not covered' : (loP === hiP ? `${loP}%` : `${loP}–${hiP}%`);
                  const usdLabel = notCovered ? '—' : `$${loE.toLocaleString()}–${hiE.toLocaleString()}`;
                  return (
                    <div key={service} style={{ padding: '12px 0', borderTop: `1px solid ${t.rule}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                        <span style={{ color: t.ink, fontSize: 13.5 }}>{service}</span>
                        <span style={{
                          fontFamily: t.display, fontSize: 15,
                          color: notCovered ? t.mute : t.accent.bg,
                          fontStyle: notCovered ? 'italic' : 'normal',
                        }}>{pctLabel}</span>
                      </div>
                      {!notCovered ? (
                        <div style={{
                          height: 3, background: t.rule, borderRadius: 2, overflow: 'hidden',
                          position: 'relative', marginBottom: 5,
                        }}>
                          <div style={{
                            position: 'absolute', left: `${loP}%`, right: `${100 - hiP}%`,
                            top: 0, bottom: 0, background: t.gold,
                          }} />
                        </div>
                      ) : null}
                      <div style={{ fontSize: 10.5, color: t.sub, textAlign: 'right' }}>{usdLabel}</div>
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <MLButton variant="primary" full as="a" href="#/contact">
                  Book consultation · $120
                </MLButton>
                <MLButton variant="ghost" full onClick={reset}>
                  Check another plan
                </MLButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── 10. Push (6P · Push) — urgency + scarcity ─────────────────────
function L_Push({ compact, px }) {
  const t = useTheme();
  const [hr, mi, se] = useCountdown();
  return (
    <section style={{ padding: compact ? '32px 20px' : `56px ${px}` }}>
      <div style={{
        background: t.ink, color: t.bg,
        borderRadius: 6, padding: compact ? 24 : '40px 48px',
        display: 'flex', flexDirection: compact ? 'column' : 'row',
        alignItems: compact ? 'flex-start' : 'center',
        justifyContent: 'space-between', gap: compact ? 20 : 32,
      }}>
        <div>
          <div style={{
            fontSize: 10.5, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: t.gold, marginBottom: 12, fontWeight: 500,
          }}>This May only</div>
          <h3 style={{
            margin: 0, fontFamily: t.display, fontWeight: 400,
            fontSize: compact ? 26 : 36, lineHeight: 1.1, letterSpacing: '-0.01em',
            color: t.bg, textWrap: 'balance', maxWidth: 520,
          }}>
            <span style={{ fontStyle: 'italic', color: t.gold }}>5 consultations</span> remain at the introductory price.
          </h3>
          <p style={{
            margin: '12px 0 0', color: 'rgba(244,235,221,0.7)',
            fontSize: compact ? 13 : 14.5, lineHeight: 1.55, maxWidth: 480,
          }}>
            We hold one chair, one ceramist, one hour per consult. After May 31
            the next consultation block opens at the standard $240.
          </p>
        </div>
        <div style={{
          display: 'flex', gap: compact ? 6 : 10, flexShrink: 0,
          alignSelf: compact ? 'stretch' : 'center',
        }}>
          {[['HRS', hr], ['MIN', mi], ['SEC', se]].map(([l, v]) => (
            <div key={l} style={{
              flex: compact ? 1 : 'none',
              minWidth: compact ? 0 : 70,
              padding: compact ? '12px 6px' : '14px 18px',
              background: 'rgba(244,235,221,0.06)',
              border: '1px solid rgba(244,235,221,0.16)',
              borderRadius: 4, textAlign: 'center',
            }}>
              <div style={{
                fontFamily: t.display, fontSize: compact ? 26 : 32,
                color: t.bg, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
              }}>{String(v).padStart(2, '0')}</div>
              <div style={{
                marginTop: 4, fontSize: 9, letterSpacing: '0.22em',
                color: t.gold, textTransform: 'uppercase',
              }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function useCountdown() {
  const target = React.useMemo(() => {
    // End of next Sunday, 11:59pm local — gives a rolling weekly deadline
    const now = new Date();
    const d = new Date(now);
    const day = d.getDay();
    const daysUntilSunday = (7 - day) % 7 || 7;
    d.setDate(d.getDate() + daysUntilSunday);
    d.setHours(23, 59, 59, 0);
    return d;
  }, []);
  const compute = () => {
    const diff = Math.max(0, target - new Date());
    const hr = Math.floor(diff / 3.6e6);
    const mi = Math.floor((diff % 3.6e6) / 6e4);
    const se = Math.floor((diff % 6e4) / 1000);
    return [hr, mi, se];
  };
  const [t, setT] = React.useState(compute);
  React.useEffect(() => {
    const id = setInterval(() => setT(compute()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

// ─── 11. Price (6P · Price) — value framing ────────────────────────────
function L_Price({ compact, px }) {
  const t = useTheme();
  return (
    <section style={{
      padding: compact ? '40px 20px 32px' : `80px ${px} 64px`,
      background: t.card,
    }}>
      <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
        <Eyebrow style={{ justifyContent: 'center' }}>Worth, not cost</Eyebrow>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 22px',
          fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
          lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
        }}>
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>$120</span> for the consultation.
          <br />Less than dinner. More than a guess.
        </h2>
        <p style={{
          margin: '0 auto 28px', color: t.sub,
          fontSize: compact ? 14.5 : 16, lineHeight: 1.6,
          maxWidth: 580, textWrap: 'pretty',
        }}>
          That's $4 a day for the month you'd otherwise spend googling
          "are veneers worth it." Walk away if it's not for you — full refund.
          Move forward and the $120 is credited toward your treatment.
        </p>

        {/* Comparison row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(3, 1fr)',
          gap: compact ? 10 : 14, marginTop: 20,
        }}>
          {[
            ['$45', 'A bottle of decent wine'],
            ['$120', 'A 45-min plan from Dr. Aubry', true],
            ['$5,400', 'Whitening + bonding (avg)'],
          ].map(([price, desc, highlight], i) => (
            <div key={i} style={{
              padding: compact ? '18px 18px' : '24px 22px',
              background: highlight ? t.accent.bg : t.bg,
              color: highlight ? t.accent.fg : t.ink,
              border: `1px solid ${highlight ? t.accent.bg : t.rule}`,
              borderRadius: 4, textAlign: 'left',
              boxShadow: highlight ? '0 16px 40px rgba(26,20,22,0.18)' : 'none',
              transform: highlight && !compact ? 'translateY(-6px)' : 'none',
            }}>
              <div style={{
                fontFamily: t.display, fontSize: compact ? 28 : 36,
                lineHeight: 1, letterSpacing: '-0.01em',
                color: highlight ? t.gold : t.accent.bg,
              }}>{price}</div>
              <div style={{
                marginTop: 8, fontSize: compact ? 13 : 14,
                color: highlight ? 'rgba(244,235,221,0.8)' : t.sub,
                lineHeight: 1.45,
              }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 12. Guarantee — risk reversal ─────────────────────────────────────
function L_Guarantee({ compact, px }) {
  const t = useTheme();
  return (
    <section style={{ padding: compact ? '32px 20px' : `64px ${px}` }}>
      <div style={{
        maxWidth: 820, margin: '0 auto',
        border: `1px solid ${t.accent.soft}`,
        borderRadius: 6,
        padding: compact ? 24 : '40px 48px',
        display: 'flex', flexDirection: compact ? 'column' : 'row',
        alignItems: compact ? 'flex-start' : 'center', gap: compact ? 20 : 36,
        background: t.bg, position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative seal */}
        <div style={{
          width: compact ? 76 : 110, height: compact ? 76 : 110,
          borderRadius: '50%', border: `1.5px solid ${t.gold}`,
          display: 'grid', placeItems: 'center', flexShrink: 0,
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', inset: 8, borderRadius: '50%',
            border: `0.5px solid ${t.gold}`,
          }} />
          <div style={{
            fontFamily: t.display, fontStyle: 'italic',
            fontSize: compact ? 13 : 17, color: t.accent.bg,
            textAlign: 'center', lineHeight: 1.1,
          }}>
            100%<br />
            <span style={{
              fontFamily: t.body, fontStyle: 'normal',
              fontSize: compact ? 8.5 : 9.5, letterSpacing: '0.22em',
              textTransform: 'uppercase', color: t.sub,
            }}>Refund</span>
          </div>
        </div>
        <div>
          <Eyebrow>The promise, in writing</Eyebrow>
          <h3 style={{
            margin: '14px 0 12px', fontFamily: t.display, fontWeight: 400,
            fontSize: compact ? 22 : 30, lineHeight: 1.18,
            letterSpacing: '-0.01em', color: t.ink, textWrap: 'balance',
          }}>
            If you walk out unsure, <span style={{ fontStyle: 'italic', color: t.accent.bg }}>we refund the $120</span> the same day.
          </h3>
          <p style={{
            margin: 0, color: t.sub, fontSize: compact ? 13.5 : 15,
            lineHeight: 1.6, textWrap: 'pretty', maxWidth: 520,
          }}>
            No forms, no calls, no "what could we have done differently."
            You keep the plan, the scan, and the mock-up photographs.
            We absorb the chair time. That's the only way we know
            how to ask for your trust.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── 13. FAQ — objection handling ──────────────────────────────────────
function L_FAQ({ compact, px }) {
  const t = useTheme();
  const faqs = [
    {
      q: 'How is $120 enough for a real consultation?',
      a: "Because we're not selling you the consultation — we're selling you the treatment. The $120 is a sincerity test on both sides. It filters out the just-browsing crowd, and it gives you a no-risk way to test whether we're worth the larger investment.",
    },
    {
      q: "What if I'm not a good candidate for cosmetic work?",
      a: "Then Dr. Aubry will tell you, on the day, before you spend another dollar. About 1 in 12 patients we see leave with a referral to a different specialist (orthodontia, periodontal work) instead of a treatment plan with us. We'd rather lose a sale than break a smile.",
    },
    {
      q: "Will it look fake?",
      a: "Not unless you ask for it to. Every plan begins with photographs of you at 25, your sibling, your parents — your own facial proportions, not a celebrity reference. The mock-up phase is specifically designed so you can reject anything that doesn't feel like you.",
    },
    {
      q: "Do you take my insurance?",
      a: "Probably — 42 major carriers in-network including Delta, MetLife, Aetna, Cigna. We verify on the day, no paperwork from you. For services insurance doesn't cover (most cosmetic work), we offer 0% financing in-house.",
    },
    {
      q: "What if I book and have to reschedule?",
      a: "Reschedule once, free, up to 24 hours before. We'd rather you came when you're ready than rushed in distracted.",
    },
    {
      q: "How long until I see results?",
      a: "Whitening: one afternoon. Bonding: same day. Veneers: three to four weeks from your consult. Full smile design with mock-up trial: six to eight weeks, usually finished before any event you mention.",
    },
  ];
  return (
    <section style={{
      padding: compact ? '40px 20px 32px' : `80px ${px} 64px`,
      background: t.card,
    }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <Eyebrow>Questions, answered before you ask</Eyebrow>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 32px',
          fontSize: compact ? 'clamp(28px, 8vw, 36px)' : 'clamp(36px, 4vw, 52px)',
          lineHeight: 1.04, letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
        }}>
          What patients want to know <span style={{ fontStyle: 'italic', color: t.accent.bg }}>before they book.</span>
        </h2>
        <div>
          {faqs.map((f, i) => (
            <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 14. Final CTA — strong push ───────────────────────────────────────
function L_FinalCTA({ compact, px }) {
  const t = useTheme();
  return (
    <section style={{ padding: compact ? '32px 20px 56px' : `72px ${px} 120px` }}>
      <div style={{
        background: t.accent.bg, color: t.accent.fg, borderRadius: 6,
        padding: compact ? 28 : '72px 56px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 18,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative stripe background */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.06,
          background: `repeating-linear-gradient(135deg, ${t.gold} 0 1px, transparent 1px 24px)`,
          pointerEvents: 'none',
        }} />
        <Ornament style={{ position: 'relative' }} />
        <div style={{
          fontSize: compact ? 10 : 10.5, letterSpacing: '0.28em',
          textTransform: 'uppercase', color: t.gold, position: 'relative',
        }}>5 May consultations remain</div>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: 0,
          fontSize: compact ? 'clamp(36px, 11vw, 48px)' : 'clamp(48px, 5.4vw, 80px)',
          lineHeight: 1.0, color: t.accent.fg, letterSpacing: '-0.022em',
          textWrap: 'balance', maxWidth: 820, position: 'relative',
        }}>
          Begin with <span style={{ fontStyle: 'italic', color: t.gold }}>a quiet hello.</span>
        </h2>
        <p style={{
          margin: '4px 0 0', color: 'rgba(244,235,221,0.85)',
          fontSize: compact ? 14.5 : 17, lineHeight: 1.55, maxWidth: 540,
          textWrap: 'pretty', position: 'relative',
        }}>
          Forty-five minutes with Dr. Aubry. Photographs, scan, mock-up, plan.
          <span style={{ color: t.gold }}> $120 this month</span> — fully refundable, fully credited.
        </p>
        <div style={{
          marginTop: 16, display: 'flex', gap: 10,
          flexDirection: compact ? 'column' : 'row',
          width: compact ? '100%' : 'auto', position: 'relative',
        }}>
          <MLButton variant="inverse" size="lg" full={compact} as="a" href="#/contact">
            Claim my $120 consultation
          </MLButton>
          <MLButton full={compact} as="a" href="tel:+12124770600" style={{
            background: 'transparent', color: t.gold, border: '1px solid rgba(201,166,100,0.5)',
            padding: '18px 32px', fontSize: 12, letterSpacing: '0.24em',
            textTransform: 'uppercase', fontFamily: t.body, fontWeight: 500,
            borderRadius: 999, textDecoration: 'none', display: 'inline-flex',
            alignItems: 'center', justifyContent: 'center', gap: 10,
          }}>
            Or call · (212) 477-0600
          </MLButton>
        </div>
        <div style={{
          marginTop: 14, fontSize: 11.5, color: 'rgba(244,235,221,0.55)',
          letterSpacing: '0.05em', position: 'relative',
        }}>
          100% refundable · No marketing follow-up · Reply by SMS within the working day
        </div>
      </div>
    </section>
  );
}

export { Landing };
