import React from 'react';
import { Eyebrow, FAQItem, MLButton, Ornament, Stars, Stripe, SubscribeButton } from '../components.jsx';
import { DPageHero } from './services-about.jsx';
import { Contact } from '../pages/contact.jsx';
import { Insurance, PLAN_COVERAGE, PLAN_TIERS } from '../pages/insurance.jsx';
import { Journal, POSTS } from '../pages/journal.jsx';
import { REVIEWS, Reviews } from '../pages/reviews.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — DESKTOP Insurance, Reviews, Journal, Contact.

// ═══ DESKTOP INSURANCE ════════════════════════════════════════════════
function DInsurance() {
  const t = useTheme();
  const [step, setStep] = React.useState(0);
  const [carrier, setCarrier] = React.useState('');
  const [plan, setPlan] = React.useState('');
  const [openC, setOpenC] = React.useState(false);
  const [openP, setOpenP] = React.useState(false);

  const verify = () => {
    if (!carrier || !plan) return;
    setStep(1);
    setTimeout(() => setStep(2), 900);
  };
  const reset = () => setStep(0);

  const coverage = PLAN_COVERAGE[plan];

  return (
    <div>
      <DPageHero
        eyebrow="Insurance verification"
        title="Know what is covered"
        accent="before you sit down."
        lede="Tell us your insurer and the plan you hold. We'll show the typical coverage range for each treatment — no member ID, no phone calls."
      />

      {/* Tool — form left, result right */}
      <section style={{ padding: '72px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 32, alignItems: 'start' }}>
          {/* Form */}
          <div style={{
            background: t.card, border: `1px solid ${t.rule}`,
            borderRadius: 4, padding: 32,
          }}>
            <div style={{ fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.gold, marginBottom: 22 }}>
              Step {step + 1} of 2 · Coverage lookup
            </div>
            <h3 style={{
              fontFamily: t.display, fontSize: 28, color: t.ink, lineHeight: 1.12,
              margin: '0 0 24px', letterSpacing: '-0.005em',
            }}>Your plan</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Carrier */}
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub, marginBottom: 8 }}>Insurance company</div>
                <button onClick={() => { setOpenC(!openC); setOpenP(false); }} style={{
                  width: '100%', background: t.bg, border: `1px solid ${t.rule}`,
                  borderRadius: 2, padding: '16px 14px', textAlign: 'left',
                  color: carrier ? t.ink : t.mute, fontSize: 14, cursor: 'pointer',
                  fontFamily: t.body, display: 'flex', justifyContent: 'space-between',
                }}>
                  <span>{carrier || 'Select your insurer'}</span>
                  <span style={{ color: t.accent.bg }}>{openC ? '⌃' : '⌄'}</span>
                </button>
                {openC ? (
                  <div style={{
                    marginTop: 6, background: t.bg, border: `1px solid ${t.rule}`,
                    borderRadius: 2, maxHeight: 220, overflowY: 'auto',
                  }}>
                    {CARRIERS.map((c) => (
                      <button key={c} onClick={() => { setCarrier(c); setOpenC(false); }} style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        padding: '12px 14px', border: 'none', background: 'transparent',
                        cursor: 'pointer', fontFamily: t.body, fontSize: 14, color: t.ink,
                        borderBottom: `1px solid ${t.rule}`,
                      }}>{c}</button>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Plan */}
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub, marginBottom: 8 }}>Which plan</div>
                <button onClick={() => { setOpenP(!openP); setOpenC(false); }} style={{
                  width: '100%', background: t.bg, border: `1px solid ${t.rule}`,
                  borderRadius: 2, padding: '16px 14px', textAlign: 'left',
                  color: plan ? t.ink : t.mute, fontSize: 14, cursor: 'pointer',
                  fontFamily: t.body, display: 'flex', justifyContent: 'space-between',
                }}>
                  <span>{plan || 'Select your plan tier'}</span>
                  <span style={{ color: t.accent.bg }}>{openP ? '⌃' : '⌄'}</span>
                </button>
                {openP ? (
                  <div style={{
                    marginTop: 6, background: t.bg, border: `1px solid ${t.rule}`, borderRadius: 2,
                  }}>
                    {PLAN_TIERS.map((p) => (
                      <button key={p} onClick={() => { setPlan(p); setOpenP(false); }} style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        padding: '14px 14px', border: 'none', background: 'transparent',
                        cursor: 'pointer', fontFamily: t.body, fontSize: 14, color: t.ink,
                        borderBottom: `1px solid ${t.rule}`,
                      }}>
                        <div>{p}</div>
                        <div style={{ fontSize: 11, color: t.sub, marginTop: 4, lineHeight: 1.4 }}>
                          {PLAN_COVERAGE[p].blurb}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div style={{ fontSize: 11, color: t.sub, lineHeight: 1.5, padding: '8px 0', borderTop: `1px solid ${t.rule}`, marginTop: 6 }}>
                Typical ranges, not a quote. <span style={{ color: t.gold }}>HIPAA-compliant.</span>
              </div>

              <MLButton variant="primary" size="lg" full onClick={verify}>See coverage range →</MLButton>
            </div>
          </div>

          {/* Result panel */}
          <div style={{
            background: step === 2 ? t.accent.bg : t.bg, color: step === 2 ? t.accent.fg : t.ink,
            border: `1px solid ${step === 2 ? t.accent.bg : t.rule}`,
            borderRadius: 4, padding: 32, minHeight: 520, transition: 'background .3s, color .3s',
          }}>
            {step === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: 456, gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', border: `1px solid ${t.rule}`, display: 'grid', placeItems: 'center', color: t.gold, fontFamily: t.display, fontSize: 22 }}>?</div>
                <div style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 22, color: t.sub, textAlign: 'center', maxWidth: 320 }}>
                  Your typical coverage range will appear here.
                </div>
              </div>
            ) : step === 1 ? (
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: 456, gap: 18 }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  border: `1.5px solid ${t.accent.soft}`, borderTopColor: t.accent.bg,
                  animation: 'ml-spin 0.9s linear infinite',
                }} />
                <style>{`@keyframes ml-spin { to { transform: rotate(360deg); } }`}</style>
                <div style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 22, color: t.ink }}>Looking up {carrier}…</div>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 22, borderBottom: '1px solid rgba(244,235,221,0.20)' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: t.gold, color: t.ink, display: 'grid', placeItems: 'center', fontSize: 18 }}>✓</div>
                  <div>
                    <div style={{ fontFamily: t.display, fontSize: 26, lineHeight: 1.05 }}>{carrier}</div>
                    <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(244,235,221,0.7)', marginTop: 4 }}>
                      {plan}
                    </div>
                  </div>
                </div>

                {/* Annual max */}
                <div style={{ padding: '22px 0', borderBottom: '1px solid rgba(244,235,221,0.20)' }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(244,235,221,0.6)', marginBottom: 8 }}>Typical annual maximum</div>
                  <div style={{ fontFamily: t.display, fontSize: 38, color: t.gold, letterSpacing: '-0.01em', lineHeight: 1 }}>
                    {coverage.annual}
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: 13, color: 'rgba(244,235,221,0.75)', lineHeight: 1.5 }}>
                    {coverage.blurb}
                  </p>
                </div>

                {/* Coverage ranges */}
                <div style={{ padding: '22px 0 4px' }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(244,235,221,0.6)', marginBottom: 14 }}>Typical coverage range</div>
                  {coverage.rows.map(([service, loP, hiP, loE, hiE, note]) => {
                    const pctLabel = loP === 0 && hiP === 0 ? 'Not covered' :
                                     loP === hiP ? `${loP}%` : `${loP}–${hiP}%`;
                    const eurLabel = loE === 0 && hiE === 0 ? '$0' :
                                     loE === hiE ? `$${loE}` : `$${loE.toLocaleString()}–${hiE.toLocaleString()}`;
                    const notCovered = loP === 0 && hiP === 0;
                    return (
                      <div key={service} style={{
                        padding: '14px 0', borderTop: '1px solid rgba(244,235,221,0.18)',
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                          <span style={{ fontSize: 14 }}>{service}</span>
                          <span style={{
                            fontFamily: t.display, fontSize: 18,
                            color: notCovered ? 'rgba(244,235,221,0.5)' : t.gold,
                            fontStyle: notCovered ? 'italic' : 'normal',
                          }}>{pctLabel}</span>
                        </div>
                        {!notCovered ? (
                          <div style={{
                            height: 4, background: 'rgba(244,235,221,0.15)', borderRadius: 4, overflow: 'hidden',
                            position: 'relative', marginBottom: 6,
                          }}>
                            <div style={{
                              position: 'absolute', left: `${loP}%`, right: `${100 - hiP}%`,
                              top: 0, bottom: 0, background: t.gold,
                            }} />
                          </div>
                        ) : null}
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(244,235,221,0.65)', lineHeight: 1.4 }}>
                          <span>{note}</span>
                          <span style={{ color: notCovered ? 'rgba(244,235,221,0.5)' : 'rgba(244,235,221,0.95)' }}>{eurLabel}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
                  <MLButton variant="inverse" full as="a" href="#/contact">Book a consultation</MLButton>
                  <MLButton onClick={reset} style={{ background: 'transparent', color: t.bg, border: '1px solid rgba(244,235,221,0.30)' }}>Reset</MLButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Carriers grid */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 48 }}>
          <div>
            <Eyebrow>In-network</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 0',
              fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>Forty-two <span style={{ fontStyle: 'italic', color: t.accent.bg }}>carriers.</span></h2>
          </div>
          <p style={{ color: t.sub, fontSize: 14.5, lineHeight: 1.55, maxWidth: 380, margin: 0 }}>
            If your insurance is not listed, we can still file on your behalf as an out-of-network provider.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1, background: t.rule, border: `1px solid ${t.rule}` }}>
          {CARRIERS.concat(['GEHA', 'Empire BCBS', 'Healthplex', 'Sun Life', 'Renaissance', 'Beam Dental', 'and 27 more']).slice(0, 15).map((c) => (
            <div key={c} style={{
              background: t.bg, padding: '28px 22px',
              fontFamily: t.display, fontStyle: c.startsWith('and') ? 'italic' : 'normal',
              fontSize: c.startsWith('and') ? 15 : 19, color: c.startsWith('and') ? t.sub : t.ink,
              display: 'flex', alignItems: 'center', minHeight: 80, letterSpacing: '-0.005em',
            }}>{c}</div>
          ))}
        </div>
      </section>

      {/* Payment plans */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <Eyebrow>If insurance is not enough</Eyebrow>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: '20px 0 48px',
          fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink,
        }}>Three ways to <span style={{ fontStyle: 'italic', color: t.accent.bg }}>pay.</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {[
            ['01', 'In full',           '5% off treatment when paid on the day. The simplest path — no paperwork.'],
            ['02', 'Three installments','0% APR, split across the treatment plan. No interest, no fees.'],
            ['03', 'Twelve months',     'From $466 / month with CareCredit. Soft credit check, no impact on score.'],
          ].map(([no, title, body]) => (
            <div key={title} style={{
              background: t.card, border: `1px solid ${t.rule}`,
              borderRadius: 4, padding: 28,
            }}>
              <div style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 14, color: t.gold, marginBottom: 14 }}>{no}</div>
              <div style={{ fontFamily: t.display, fontSize: 26, color: t.ink, lineHeight: 1.15, letterSpacing: '-0.005em' }}>{title}</div>
              <div style={{ marginTop: 12, color: t.sub, fontSize: 14, lineHeight: 1.55, textWrap: 'pretty' }}>{body}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 24px' }} />
    </div>
  );
}

// ═══ DESKTOP REVIEWS ══════════════════════════════════════════════════
function DReviews() {
  const t = useTheme();
  const [filter, setFilter] = React.useState('All');
  const services = ['All', ...Array.from(new Set(REVIEWS.map((r) => r.service)))];
  const shown = filter === 'All' ? REVIEWS : REVIEWS.filter((r) => r.service === filter);

  return (
    <div>
      <DPageHero
        eyebrow="In their words"
        title="Six hundred and eighty"
        accent="quiet recommendations."
        lede="Sourced from Google, Zocdoc, and Yelp. Every review verified. Filter by service below."
      />

      <section style={{ padding: '72px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 2.2fr', gap: 48, alignItems: 'start' }}>
          {/* Aggregate sidebar */}
          <div style={{
            background: t.card, border: `1px solid ${t.rule}`,
            borderRadius: 4, padding: 28, position: 'sticky', top: 100,
          }}>
            <div style={{ fontFamily: t.display, fontSize: 88, color: t.accent.bg, lineHeight: 1, letterSpacing: '-0.025em' }}>4.9</div>
            <Stars count={5} size={18} />
            <div style={{ marginTop: 22, borderTop: `1px solid ${t.rule}`, paddingTop: 16 }}>
              {[
                ['5 ★', 612, '90%'],
                ['4 ★', 54, '8%'],
                ['3 ★', 10, '1%'],
                ['2 ★', 3, '<1%'],
                ['1 ★', 1, '<1%'],
              ].map(([k, n, pct]) => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: t.sub, padding: '6px 0' }}>
                  <span style={{ width: 24, color: t.ink }}>{k}</span>
                  <div style={{ flex: 1, height: 4, background: t.rule, borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: pct, background: t.gold }} />
                  </div>
                  <span style={{ width: 32, textAlign: 'right' }}>{n}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, paddingTop: 16, borderTop: `1px solid ${t.rule}`, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.gold }}>
              Verified · 680 reviews
            </div>
          </div>

          {/* Reviews */}
          <div>
            {/* Filters */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
              {services.map((s) => (
                <button key={s} onClick={() => setFilter(s)} style={{
                  padding: '10px 18px', borderRadius: 999,
                  border: `1px solid ${filter === s ? t.accent.bg : t.rule}`,
                  background: filter === s ? t.accent.bg : 'transparent',
                  color: filter === s ? t.accent.fg : t.ink,
                  fontFamily: t.body, fontSize: 11, letterSpacing: '0.18em',
                  textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
                }}>{s}</button>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
              {shown.map((r, i) => (
                <article key={i} style={{
                  background: t.card, border: `1px solid ${t.rule}`,
                  borderRadius: 4, padding: 26, display: 'flex', flexDirection: 'column', gap: 14,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Stars count={r.stars} size={13} />
                    <span style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub }}>{r.date}</span>
                  </div>
                  <p style={{
                    margin: 0, fontFamily: t.display, fontStyle: 'italic',
                    fontSize: 20, color: t.ink, lineHeight: 1.32, textWrap: 'pretty', flex: 1,
                  }}>“{r.body}”</p>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                    borderTop: `1px solid ${t.rule}`, paddingTop: 14,
                    fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase',
                    fontFamily: t.body,
                  }}>
                    <span style={{ color: t.ink, fontWeight: 500 }}>{r.name}</span>
                    <span style={{ color: t.gold }}>{r.service}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '120px clamp(24px, 4vw, 72px)' }}>
        <div style={{
          background: t.accent.bg, color: t.accent.fg, borderRadius: 4, padding: '64px 56px',
          display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 64, alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: 10.5, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(244,235,221,0.7)', marginBottom: 18 }}>A note from us</div>
            <h2 style={{
              fontFamily: t.display, fontSize: 'clamp(36px, 4vw, 52px)', lineHeight: 1.08, margin: 0,
              color: t.accent.fg, letterSpacing: '-0.015em',
            }}>
              If we have looked after you,<br />
              <span style={{ fontStyle: 'italic', color: t.gold }}>say so somewhere.</span>
            </h2>
            <p style={{ color: 'rgba(244,235,221,0.82)', fontSize: 15, lineHeight: 1.55, margin: '18px 0 0', maxWidth: 460 }}>
              A short note on Google or Zocdoc helps the next person feel sure about a decision that can be hard to make alone.
            </p>
          </div>
          <MLButton variant="inverse" size="lg" as="a" href="https://g.page/r/maisonlumiere/review" target="_blank" rel="noopener noreferrer">Leave a review →</MLButton>
        </div>
      </section>
    </div>
  );
}

// ═══ DESKTOP JOURNAL ══════════════════════════════════════════════════
function DJournal() {
  const t = useTheme();
  const [tag, setTag] = React.useState('All');
  const shown = tag === 'All' ? POSTS : POSTS.filter((p) => p.tag === tag);
  const featured = shown[0];
  const rest = shown.slice(1);

  return (
    <div>
      <DPageHero
        eyebrow="The Journal"
        title="Reading,"
        accent="in the chair."
        lede="Notes from the studio. Honest writing about cosmetic dentistry — what to expect, what to ignore, and what nobody else will tell you."
      />

      <section style={{ padding: '64px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 48 }}>
          {TAGS.map((g) => (
            <button key={g} onClick={() => setTag(g)} style={{
              padding: '10px 18px', borderRadius: 999,
              border: `1px solid ${tag === g ? t.accent.bg : t.rule}`,
              background: tag === g ? t.accent.bg : 'transparent',
              color: tag === g ? t.accent.fg : t.ink,
              fontFamily: t.body, fontSize: 11, letterSpacing: '0.18em',
              textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
            }}>{g}</button>
          ))}
        </div>

        {/* Featured */}
        {featured ? (
          <a href="#/journal" style={{
            display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56,
            textDecoration: 'none', color: t.ink, alignItems: 'center',
            paddingBottom: 64, borderBottom: `1px solid ${t.rule}`, marginBottom: 64,
          }}>
            <Stripe id="djournal-featured" label={`feature · ${featured.tag.toLowerCase()}`} ratio="4 / 3" radius={4} />
            <div>
              <div style={{ fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.gold, marginBottom: 16 }}>
                Featured · {featured.tag} · {featured.date}
              </div>
              <h2 style={{
                fontFamily: t.display, fontWeight: 400, margin: 0,
                fontSize: 'clamp(40px, 4.6vw, 56px)', lineHeight: 1.02,
                letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
              }}>{featured.title}</h2>
              <p style={{ margin: '20px 0 0', color: t.sub, fontSize: 16, lineHeight: 1.55, textWrap: 'pretty' }}>{featured.excerpt}</p>
              <div style={{ marginTop: 22, fontSize: 11, letterSpacing: '0.20em', textTransform: 'uppercase', color: t.sub, fontFamily: t.body }}>
                By {featured.author} · {featured.read} read
              </div>
            </div>
          </a>
        ) : null}

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
          {rest.map((p, i) => (
            <a key={i} href="#/journal" style={{
              textDecoration: 'none', color: t.ink, display: 'flex', flexDirection: 'column', gap: 18,
            }}>
              <Stripe id={`djournal-${i}`} label={p.tag.toLowerCase()} ratio="4 / 3" radius={3} />
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.gold, marginBottom: 10 }}>
                  {p.tag} · {p.date}
                </div>
                <h3 style={{
                  fontFamily: t.display, fontSize: 24, lineHeight: 1.2, margin: 0,
                  color: t.ink, fontWeight: 400, letterSpacing: '-0.005em', textWrap: 'pretty',
                }}>{p.title}</h3>
                <p style={{ margin: '12px 0 0', color: t.sub, fontSize: 13.5, lineHeight: 1.55, textWrap: 'pretty' }}>{p.excerpt}</p>
                <div style={{ fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: t.sub, marginTop: 14, fontFamily: t.body }}>
                  {p.read} read · {p.author}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section style={{ padding: '120px clamp(24px, 4vw, 72px)' }}>
        <div style={{
          background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4,
          padding: '64px 56px', display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 64, alignItems: 'center',
        }}>
          <div>
            <Ornament style={{ justifyContent: 'flex-start', marginBottom: 18 }} />
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: 0,
              fontSize: 'clamp(36px, 4vw, 52px)', lineHeight: 1.08, color: t.ink, letterSpacing: '-0.015em',
            }}>
              One short letter,<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>the first of each month.</span>
            </h2>
            <p style={{ margin: '18px 0 0', color: t.sub, fontSize: 15, lineHeight: 1.55, maxWidth: 460 }}>
              New essays from the studio. No advertising, no chatter. Unsubscribe in one tap.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input placeholder="your@email" style={{
              flex: 1, background: t.bg, border: `1px solid ${t.rule}`, borderRadius: 2,
              padding: '16px 16px', fontSize: 14, color: t.ink, fontFamily: t.body, boxSizing: 'border-box',
            }} />
            <SubscribeButton variant="primary" />
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══ DESKTOP CONTACT ══════════════════════════════════════════════════
function DContact() {
  const t = useTheme();

  return (
    <div>
      <DPageHero
        eyebrow="Contact"
        title="Begin with"
        accent="a quiet hello."
        lede="Leave us a note and a number. We'll reply by SMS within the working day to confirm a consultation."
      />

      <section style={{ padding: '72px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'start' }}>
          {/* Form — JotForm placeholder */}
          <div style={{
            background: t.card, border: `1px dashed ${t.rule}`,
            borderRadius: 4, padding: 36,
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              paddingBottom: 18, borderBottom: `1px solid ${t.rule}`,
            }}>
              <div style={{ fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.gold }}>
                Request a consultation
              </div>
              <div style={{
                padding: '5px 12px', borderRadius: 999,
                border: `1px solid ${t.gold}`, color: t.gold,
                fontSize: 9.5, letterSpacing: '0.20em', textTransform: 'uppercase', fontWeight: 500,
              }}>● HIPAA · NY DOH · BAA</div>
            </div>

            <div style={{
              marginTop: 28, padding: '64px 36px',
              background: t.bg, border: `1px dashed ${t.rule}`, borderRadius: 3,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, textAlign: 'center',
            }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                border: `1px solid ${t.accent.soft}`, display: 'grid', placeItems: 'center',
                color: t.accent.bg, fontFamily: t.display, fontSize: 28,
              }}>◳</div>
              <div style={{
                fontFamily: t.mono, fontSize: 11.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: t.sub,
              }}>{`{{ JotForm · HIPAA-compliant intake }}`}</div>
              <div style={{
                fontFamily: t.display, fontSize: 32, color: t.ink, lineHeight: 1.15,
                letterSpacing: '-0.01em', textWrap: 'balance', maxWidth: 460,
              }}>
                The embedded form lives <span style={{ fontStyle: 'italic', color: t.accent.bg }}>here.</span>
              </div>
              <div style={{
                fontSize: 14, color: t.sub, lineHeight: 1.55, maxWidth: 440, textWrap: 'pretty',
              }}>
                Drop the JotForm embed snippet into this block. Submissions route to
                <span style={{ color: t.gold }}> care@maisonlumiere.com</span> with full
                HIPAA business-associate logging and SMS confirmation.
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                {['Encrypted at rest', 'Signed BAA', 'US-hosted', 'No third-party trackers'].map((tag) => (
                  <span key={tag} style={{
                    padding: '6px 12px', borderRadius: 999, background: t.card,
                    border: `1px solid ${t.rule}`, fontSize: 10, color: t.sub,
                    letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: t.body,
                  }}>{tag}</span>
                ))}
              </div>
            </div>

            <div style={{
              marginTop: 18, fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: t.mute, fontFamily: t.body, display: 'flex', justifyContent: 'space-between',
            }}>
              <span>Form ID · 2026-ML-INTAKE</span>
              <span>v1.0 · embed_height=auto</span>
            </div>
          </div>

          {/* Right rail: contacts + map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { label: 'Phone',     value: '(212) 477-0600',           href: 'tel:+12124770600' },
                { label: 'Email',     value: 'care@maisonlumiere.com',   href: 'mailto:care@maisonlumiere.com' },
                { label: 'WhatsApp',  value: '+1 (917) 555-0142',         href: 'https://wa.me/19175550142' },
                { label: 'Zocdoc',    value: 'Book online →',             href: 'https://www.zocdoc.com' },
              ].map((c) => (
                <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{
                  padding: 16, background: t.card, border: `1px solid ${t.rule}`,
                  borderRadius: 3, textDecoration: 'none', color: t.ink,
                  display: 'flex', flexDirection: 'column', gap: 6,
                }}>
                  <span style={{ fontSize: 9.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.sub }}>{c.label}</span>
                  <span style={{ fontFamily: t.display, fontSize: 15, color: t.accent.bg, lineHeight: 1.25 }}>{c.value}</span>
                </a>
              ))}
            </div>

            {/* Map */}
            <div style={{ position: 'relative', aspectRatio: '4 / 3', background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4, overflow: 'hidden' }}>
              <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} viewBox="0 0 400 300" preserveAspectRatio="none">
                <rect width="400" height="300" fill={t.card} />
                <g stroke={t.rule} strokeWidth="1" fill="none">
                  <path d="M0 60 L400 80" /><path d="M0 120 L400 140" />
                  <path d="M0 180 L400 200" /><path d="M0 240 L400 250" />
                  <path d="M80 0 L60 300" /><path d="M160 0 L150 300" />
                  <path d="M260 0 L260 300" /><path d="M340 0 L350 300" />
                </g>
                <g stroke={t.gold} strokeWidth="2" fill="none">
                  <path d="M60 120 L260 140 L260 200" />
                </g>
                <circle cx="260" cy="140" r="10" fill={t.accent.bg} />
                <circle cx="260" cy="140" r="4" fill={t.gold} />
              </svg>
              <div style={{ position: 'absolute', left: 14, top: 14, padding: '6px 12px', background: t.bg, border: `1px solid ${t.rule}`, borderRadius: 999, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub }}>
                Madison Ave · Upper East Side
              </div>
              <a href="https://www.google.com/maps/search/?api=1&query=127+Madison+Avenue+New+York+NY+10075" target="_blank" rel="noopener noreferrer" style={{ position: 'absolute', right: 14, bottom: 14, background: t.accent.bg, color: t.accent.fg, padding: '10px 16px', borderRadius: 999, fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 500, textDecoration: 'none' }}>
                One-click directions →
              </a>
            </div>

            {/* Address + actions */}
            <div style={{ background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4, padding: 22 }}>
              <div style={{ fontFamily: t.display, fontSize: 22, color: t.ink, lineHeight: 1.2 }}>127 Madison Avenue<br />Suite 04 · New York, NY 10075</div>
              <div style={{ marginTop: 10, fontSize: 12, color: t.sub, lineHeight: 1.6 }}>3 min from 77 St (6) · 6 min from 86 St (4 / 5 / 6)</div>
              <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {[
                  ['Apple',      'https://maps.apple.com/?q=127+Madison+Ave,+New+York,+NY+10075'],
                  ['Google',     'https://www.google.com/maps/search/?api=1&query=127+Madison+Avenue+New+York+NY+10075'],
                  ['Citymapper', 'https://citymapper.com/directions?endcoord=40.7733,-73.9633&endname=Maison+Lumi%C3%A8re'],
                ].map(([m, href]) => (
                  <a key={m} href={href} target="_blank" rel="noopener noreferrer" style={{
                    padding: '10px 8px', borderRadius: 2, border: `1px solid ${t.rule}`,
                    textAlign: 'center', textDecoration: 'none', color: t.ink,
                    fontFamily: t.body, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase',
                  }}>{m} →</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hours + FAQ */}
      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.6fr', gap: 56 }}>
          <div>
            <Eyebrow>Hours</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 28px',
              fontSize: 'clamp(36px, 4vw, 48px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>By <span style={{ fontStyle: 'italic', color: t.accent.bg }}>appointment.</span></h2>
            <div>
              {[
                ['Monday', '9:00 AM – 6:00 PM'], ['Tuesday', '9:00 AM – 6:00 PM'],
                ['Wednesday', '9:00 AM – 7:00 PM'], ['Thursday', '9:00 AM – 6:00 PM'],
                ['Friday', '9:00 AM – 5:00 PM'], ['Saturday', '10:00 AM – 2:00 PM'],
                ['Sunday', 'Closed'],
              ].map(([d, h]) => (
                <div key={d} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                  padding: '14px 0', borderBottom: `1px solid ${t.rule}`,
                  fontSize: 14, color: t.ink,
                }}>
                  <span>{d}</span>
                  <span style={{ fontFamily: t.display, color: h === 'Closed' ? t.mute : t.accent.bg, fontSize: 16, fontStyle: h === 'Closed' ? 'italic' : 'normal' }}>{h}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '20px 0 28px',
              fontSize: 'clamp(36px, 4vw, 48px)', lineHeight: 0.98,
              letterSpacing: '-0.02em', color: t.ink,
            }}>Before <span style={{ fontStyle: 'italic', color: t.accent.bg }}>your visit.</span></h2>
            <div>
              {[
                { q: 'How long is a first consultation?',  a: 'Forty-five minutes. $240, fully credited toward any treatment.', defaultOpen: true },
                { q: 'Do you take insurance?',             a: 'Yes — forty-two carriers in-network, including Aetna, Cigna, MetLife, Delta Dental, and UnitedHealthcare.' },
                { q: 'Is there parking nearby?',           a: 'Icon Parking on Lexington (between 76th and 77th) is a 2-minute walk; Citi Bike dock at the corner.' },
                { q: 'Can I bring a friend?',              a: 'Of course. You can request a +1 in any treatment room.' },
                { q: 'What about emergencies?',            a: 'Existing patients reach our on-call dentist via the same number, 24/7.' },
                { q: 'Do you offer payment plans?',        a: 'Interest-free over three installments, or twelve months from $466/mo via CareCredit.' },
              ].map((f) => <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={f.defaultOpen} />)}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '120px clamp(24px, 4vw, 72px) 24px' }} />
    </div>
  );
}

export { DContact, DInsurance, DJournal, DReviews };
