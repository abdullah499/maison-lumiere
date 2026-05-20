// Maison Lumière — Treatment Journey page.
// Composes TreatmentJourney (visualizer) + ComparisonTable. Two views of
// the same question: "What am I actually signing up for?"

function TreatmentJourneyPage({ compact = false }) {
  const t = useTheme();
  const [view, setView] = React.useState('journey'); // 'journey' | 'compare'

  return (
    <div>
      {/* ── Page hero ───────────────────────────────────────────────────── */}
      <section style={{
        padding: compact
          ? '28px 20px 18px'
          : '88px clamp(24px, 4vw, 72px) 36px',
      }}>
        <Eyebrow>Helping Patients · 02 / 03</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: compact ? 'clamp(40px, 12vw, 60px)' : 'clamp(56px, 7vw, 96px)',
          lineHeight: 0.96, letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          Your treatment,<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>step by step.</span>
        </h1>
        <p style={{
          margin: compact ? '18px 0 0' : '22px 0 0', color: t.sub,
          fontSize: compact ? 15 : 17, lineHeight: 1.55, maxWidth: 620, textWrap: 'pretty',
        }}>
          Two ways to look at it. Walk through one treatment from first photograph
          to final polish, or set four of them side by side and decide on facts —
          time, money, longevity, what each one actually fixes.
        </p>
      </section>

      {/* ── View switcher ───────────────────────────────────────────────── */}
      <section style={{
        padding: compact ? '6px 20px 24px' : '12px clamp(24px, 4vw, 72px) 32px',
      }}>
        <div style={{
          display: 'inline-flex', background: t.card, border: `1px solid ${t.rule}`,
          borderRadius: 999, padding: 4, gap: 4,
        }}>
          {[
            ['journey', 'Step by step'],
            ['compare', 'Side by side'],
          ].map(([k, label]) => (
            <button key={k} onClick={() => setView(k)} style={{
              padding: compact ? '10px 16px' : '12px 22px', borderRadius: 999,
              border: 'none', cursor: 'pointer',
              background: view === k ? t.accent.bg : 'transparent',
              color: view === k ? t.accent.fg : t.ink,
              fontFamily: t.body, fontSize: compact ? 10.5 : 11,
              letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 500,
            }}>{label}</button>
          ))}
        </div>
      </section>

      {/* ── Active panel ────────────────────────────────────────────────── */}
      <section style={{
        padding: compact ? '0 20px 36px' : '0 clamp(24px, 4vw, 72px) 72px',
      }}>
        {view === 'journey' ? (
          <TreatmentJourney initial="veneers" compact={compact} />
        ) : (
          <ComparisonTable compact={compact} />
        )}
      </section>

      {/* ── At-a-glance metrics ─────────────────────────────────────────── */}
      <section style={{
        padding: compact ? '0 20px 36px' : '0 clamp(24px, 4vw, 72px) 96px',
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

      {/* ── "Three patients, one journey" — sample stories preview ──────── */}
      <section style={{
        padding: compact ? '0 20px 48px' : '0 clamp(24px, 4vw, 72px) 120px',
      }}>
        <SectionHead
          eyebrow="Three patients, one journey"
          title="See it on a real face."
          accentWord="real face."
          lede="Each timeline below is one of our patients, photographed at every appointment."
        />
        <div style={{
          marginTop: compact ? 28 : 40,
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(3, 1fr)',
          gap: compact ? 22 : 28,
        }}>
          {[
            { name: 'Camille', service: 'Veneers',    weeks: '4 weeks',  id: 'j-cam' },
            { name: 'Olivier', service: 'Bonding',    weeks: '1 visit',  id: 'j-oli' },
            { name: 'Salomé',  service: 'Invisalign', weeks: '11 months', id: 'j-sal' },
          ].map((p) => (
            <a key={p.id} href="#/stories" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6,
              }}>
                <Stripe id={`${p.id}-1`} label="Week 0"   ratio="1 / 1" radius={3} />
                <Stripe id={`${p.id}-2`} label="Mid"      ratio="1 / 1" radius={3} />
                <Stripe id={`${p.id}-3`} label="Final"    ratio="1 / 1" radius={3} />
              </div>
              <div style={{
                marginTop: 14, display: 'flex', justifyContent: 'space-between',
                alignItems: 'baseline', gap: 12,
              }}>
                <div>
                  <div style={{
                    fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.gold,
                  }}>{p.service}</div>
                  <div style={{
                    fontFamily: t.display, fontSize: compact ? 22 : 26, color: t.ink,
                    marginTop: 6, lineHeight: 1.15, letterSpacing: '-0.01em',
                  }}>{p.name}&rsquo;s {p.weeks}</div>
                </div>
                <span style={{
                  fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: t.accent.bg, fontWeight: 500, whiteSpace: 'nowrap',
                }}>Watch →</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ─────────────────────────────────────────────────── */}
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
            <MLButton variant="secondary" full as="a" href="#/plan">Build my plan first →</MLButton>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { TreatmentJourneyPage });
