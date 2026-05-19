import React from 'react';
import { Eyebrow, MLButton, SectionHead } from '../components.jsx';
import { Header } from '../nav.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Insurance verification tool (simplified: carrier + plan → coverage range).

const CARRIERS = [
  'Aetna', 'Anthem Blue Cross Blue Shield', 'Cigna', 'Delta Dental',
  'Guardian', 'Humana', 'MetLife', 'Principal Financial', 'UnitedHealthcare'
];

// Plan tiers and coverage ranges per service.
// Each entry: [serviceLabel, lowPct, highPct, lowUSD, highUSD, note]
const PLAN_COVERAGE = {
  'PPO / Premium': {
    blurb: 'PPO with strong cosmetic riders — typical of executive or high-end employer plans.',
    annual: '$3,000 – $5,000',
    rows: [
      ['Porcelain veneers',  60, 80,  900, 1200, 'per tooth, after deductible'],
      ['In-chair whitening', 50, 70,  300,  480, 'cosmetic rider required'],
      ['Invisalign®',        60, 80, 3000, 4500, 'lifetime ortho up to $4,500'],
      ['Composite bonding',  70, 90,  240,  360, 'per tooth'],
      ['Smile design plan',  80, 100, 200,  240, 'consultation, fully credited'],
    ],
  },
  'PPO / Standard': {
    blurb: 'The most common employer PPO plan — solid restorative coverage, partial cosmetic.',
    annual: '$2,000 – $3,000',
    rows: [
      ['Porcelain veneers',  40, 60,  600,  900, 'per tooth, after deductible'],
      ['In-chair whitening',  0, 30,    0,  200, 'often cosmetic, not covered'],
      ['Invisalign®',        40, 60, 2000, 3000, 'lifetime ortho up to $3,000'],
      ['Composite bonding',  50, 70,  170,  260, 'per tooth'],
      ['Smile design plan',  60, 100, 150,  240, 'consultation'],
    ],
  },
  'HMO / Basic': {
    blurb: 'Entry-level HMO or marketplace dental. Cosmetic procedures typically out-of-pocket.',
    annual: '$1,000 – $1,500',
    rows: [
      ['Porcelain veneers',  20, 40,  300,  600, 'per tooth, restorative cases only'],
      ['In-chair whitening',  0,  0,    0,    0, 'not covered'],
      ['Invisalign®',        20, 40, 1000, 2000, 'lifetime ortho up to $2,000'],
      ['Composite bonding',  30, 50,  100,  180, 'per tooth'],
      ['Smile design plan',  40, 80,  100,  200, 'consultation'],
    ],
  },
};
const PLAN_TIERS = Object.keys(PLAN_COVERAGE);

function Insurance() {
  const t = useTheme();
  const [step, setStep] = React.useState(0); // 0 form, 1 loading, 2 result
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
      {/* Hero */}
      <section style={{ padding: '28px 20px 24px' }}>
        <Eyebrow>Insurance verification</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: 'clamp(42px, 12vw, 58px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          Know what is covered<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>before you sit down.</span>
        </h1>
        <p style={{ margin: '20px 0 0', color: t.sub, fontSize: 15.5, lineHeight: 1.55, textWrap: 'pretty' }}>
          Tell us your insurer and the plan you hold. We&rsquo;ll show the typical
          coverage range for each treatment — no member ID, no phone calls.
        </p>
      </section>

      {/* Tool card */}
      <section style={{ padding: '8px 20px 0' }}>
        <div style={{
          background: t.card, border: `1px solid ${t.rule}`,
          borderRadius: 4, padding: 22,
        }}>
          {step === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Carrier */}
              <div>
                <div style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.sub, marginBottom: 8, fontFamily: t.body,
                }}>Insurance company</div>
                <button onClick={() => { setOpenC(!openC); setOpenP(false); }} style={{
                  width: '100%', background: t.bg, border: `1px solid ${t.rule}`,
                  borderRadius: 2, padding: '14px 14px', textAlign: 'left',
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

              {/* Plan tier */}
              <div>
                <div style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.sub, marginBottom: 8, fontFamily: t.body,
                }}>Which plan</div>
                <button onClick={() => { setOpenP(!openP); setOpenC(false); }} style={{
                  width: '100%', background: t.bg, border: `1px solid ${t.rule}`,
                  borderRadius: 2, padding: '14px 14px', textAlign: 'left',
                  color: plan ? t.ink : t.mute, fontSize: 14, cursor: 'pointer',
                  fontFamily: t.body, display: 'flex', justifyContent: 'space-between',
                }}>
                  <span>{plan || 'Select your plan tier'}</span>
                  <span style={{ color: t.accent.bg }}>{openP ? '⌃' : '⌄'}</span>
                </button>
                {openP ? (
                  <div style={{
                    marginTop: 6, background: t.bg, border: `1px solid ${t.rule}`,
                    borderRadius: 2,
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

              <div style={{
                fontSize: 11, color: t.sub, lineHeight: 1.5, padding: '8px 0',
                borderTop: `1px solid ${t.rule}`, marginTop: 6,
              }}>
                These are typical ranges, not a quote. Final coverage is confirmed
                in writing on the day of treatment.
                <span style={{ color: t.gold }}> HIPAA-compliant.</span>
              </div>

              <MLButton variant="primary" size="lg" full onClick={verify}>See coverage range →</MLButton>
            </div>
          ) : step === 1 ? (
            <div style={{
              padding: '48px 0', textAlign: 'center',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18,
            }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                border: `1.5px solid ${t.accent.soft}`, borderTopColor: t.accent.bg,
                animation: 'ml-spin 0.9s linear infinite',
              }} />
              <style>{`@keyframes ml-spin { to { transform: rotate(360deg); } }`}</style>
              <div style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 20, color: t.ink }}>
                Looking up {carrier}…
              </div>
              <div style={{ fontSize: 12, color: t.sub, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Typical ranges · No PHI
              </div>
            </div>
          ) : (
            <div>
              {/* Header */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '4px 0 18px', borderBottom: `1px solid ${t.rule}`,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', background: t.accent.bg,
                  display: 'grid', placeItems: 'center', color: t.accent.fg,
                }}>✓</div>
                <div>
                  <div style={{ fontFamily: t.display, fontSize: 20, color: t.ink, lineHeight: 1.1 }}>
                    {carrier}
                  </div>
                  <div style={{ fontSize: 11, color: t.sub, letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 4 }}>
                    {plan}
                  </div>
                </div>
              </div>

              {/* Plan summary */}
              <div style={{ padding: '18px 0', borderBottom: `1px solid ${t.rule}` }}>
                <div style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.sub, marginBottom: 8,
                }}>Typical annual maximum</div>
                <div style={{ fontFamily: t.display, fontSize: 28, color: t.accent.bg, letterSpacing: '-0.01em' }}>
                  {coverage.annual}
                </div>
                <p style={{ margin: '8px 0 0', fontSize: 13, color: t.sub, lineHeight: 1.5 }}>
                  {coverage.blurb}
                </p>
              </div>

              {/* Coverage ranges */}
              <div style={{ padding: '18px 0 4px' }}>
                <div style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.sub, marginBottom: 14,
                }}>Typical coverage range</div>
                {coverage.rows.map(([service, loP, hiP, loE, hiE, note]) => {
                  const pctLabel = loP === 0 && hiP === 0 ? 'Not covered' :
                                   loP === hiP ? `${loP}%` : `${loP}–${hiP}%`;
                  const eurLabel = loE === 0 && hiE === 0 ? '$0' :
                                   loE === hiE ? `$${loE}` : `$${loE.toLocaleString()}–${hiE.toLocaleString()}`;
                  const notCovered = loP === 0 && hiP === 0;
                  return (
                    <div key={service} style={{
                      padding: '14px 0', borderTop: `1px solid ${t.rule}`,
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                        <span style={{ color: t.ink, fontSize: 14, fontFamily: t.body }}>{service}</span>
                        <span style={{
                          fontFamily: t.display, fontSize: 16,
                          color: notCovered ? t.mute : t.accent.bg,
                          fontStyle: notCovered ? 'italic' : 'normal',
                        }}>{pctLabel}</span>
                      </div>
                      {!notCovered ? (
                        <div style={{
                          height: 4, background: t.rule, borderRadius: 4, overflow: 'hidden',
                          position: 'relative', marginBottom: 6,
                        }}>
                          <div style={{
                            position: 'absolute', left: `${loP}%`, right: `${100 - hiP}%`,
                            top: 0, bottom: 0, background: t.gold,
                          }} />
                        </div>
                      ) : null}
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: t.sub, lineHeight: 1.4 }}>
                        <span>{note}</span>
                        <span style={{ fontFamily: t.body, color: notCovered ? t.mute : t.ink }}>{eurLabel}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <MLButton variant="primary" size="lg" full as="a" href="#/contact">Book a consultation</MLButton>
                <MLButton variant="ghost" full onClick={reset}>Check another plan →</MLButton>
              </div>

              <div style={{
                marginTop: 16, padding: 14, background: t.bg,
                border: `1px dashed ${t.rule}`, borderRadius: 3,
                fontSize: 11, color: t.sub, lineHeight: 1.5,
              }}>
                Ranges are indicative, based on typical {plan.toLowerCase()} contracts.
                Your exact benefits are confirmed in writing on the day of treatment.
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Carriers we work with */}
      <section style={{ padding: '64px 20px 0' }}>
        <SectionHead
          eyebrow="In-network"
          title="Forty-two carriers."
          accentWord="Forty-two"
          lede="If your insurance is not listed, we can still file on your behalf as an out-of-network provider."
        />
        <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1, background: t.rule, border: `1px solid ${t.rule}` }}>
          {CARRIERS.concat(['GEHA', 'Empire BCBS', 'Healthplex', 'Sun Life', 'and 30 more']).slice(0, 10).map((c) => (
            <div key={c} style={{
              background: t.bg, padding: '18px 14px',
              fontFamily: t.display, fontStyle: c.startsWith('and') ? 'italic' : 'normal',
              fontSize: c.startsWith('and') ? 13 : 15,
              color: c.startsWith('and') ? t.sub : t.ink,
              display: 'flex', alignItems: 'center',
            }}>{c}</div>
          ))}
        </div>
      </section>

      {/* Payment plans */}
      <section style={{ padding: '56px 20px 0' }}>
        <SectionHead
          eyebrow="If insurance is not enough"
          title="Three ways to pay."
        />
        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            ['In full',           '5% off treatment when paid on the day.'],
            ['Three installments','0% APR, split across the treatment plan.'],
            ['Twelve months',     'From $466 / month with CareCredit. Soft credit check.'],
          ].map(([title, body]) => (
            <div key={title} style={{
              background: t.card, border: `1px solid ${t.rule}`,
              borderRadius: 3, padding: 18,
            }}>
              <div style={{ fontFamily: t.display, fontSize: 20, color: t.ink, lineHeight: 1.15 }}>{title}</div>
              <div style={{ marginTop: 6, color: t.sub, fontSize: 13.5, lineHeight: 1.5 }}>{body}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '64px 20px 64px' }}></section>
    </div>
  );
}

export { Insurance, PLAN_COVERAGE, PLAN_TIERS };
