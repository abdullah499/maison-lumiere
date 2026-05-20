// Maison Lumière — Plan Your Treatment.
// Composes Finder → Calculator with stateful handoff (top-ranked treatment
// pre-selects in the calculator). One scroll, two steps, one decision.

function PlanYourTreatment({ compact = false }) {
  const t = useTheme();
  const [finderTop, setFinderTop] = React.useState(null);
  const [activeStep, setActiveStep] = React.useState(1);
  const stepTwoRef = React.useRef(null);

  const continueToEstimate = () => {
    setActiveStep(2);
    setTimeout(() => {
      const el = stepTwoRef.current;
      if (!el) return;
      // Scroll within the data-ml-scroll container if present.
      const scroller = document.querySelector('[data-ml-scroll]') || document.scrollingElement;
      const rect = el.getBoundingClientRect();
      const scrollRect = scroller.getBoundingClientRect ? scroller.getBoundingClientRect() : { top: 0 };
      const offset = (scroller.scrollTop || 0) + rect.top - (scrollRect.top || 0) - 24;
      scroller.scrollTo({ top: offset, behavior: 'smooth' });
    }, 50);
  };

  return (
    <div>
      {/* ── Page hero ───────────────────────────────────────────────────── */}
      <section style={{
        padding: compact
          ? '28px 20px 18px'
          : '88px clamp(24px, 4vw, 72px) 36px',
      }}>
        <Eyebrow>Helping Patients · 01 / 03</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: compact ? 'clamp(40px, 12vw, 60px)' : 'clamp(56px, 7vw, 96px)',
          lineHeight: 0.96, letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          Plan your treatment.<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>Decide, estimate, book.</span>
        </h1>
        <p style={{
          margin: compact ? '18px 0 0' : '22px 0 0', color: t.sub,
          fontSize: compact ? 15 : 17, lineHeight: 1.55, maxWidth: 620, textWrap: 'pretty',
        }}>
          Two short steps before you set foot in the door. First we narrow the
          field to the one or two treatments that fit your goals — then we give
          you an honest estimate, with payment plans, in writing.
        </p>
      </section>

      {/* ── Step rail (sticky on desktop) ───────────────────────────────── */}
      <section style={{
        padding: compact ? '0 20px 12px' : '0 clamp(24px, 4vw, 72px) 24px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr 1fr' : '1fr 1fr',
          gap: compact ? 10 : 16,
          padding: compact ? '14px' : '18px',
          background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4,
        }}>
          <PlanStepChip
            n="01"
            label="Find your fit"
            sub="A 4-question quiz"
            active={activeStep === 1}
            done={!!finderTop}
            compact={compact}
            onClick={() => setActiveStep(1)}
          />
          <PlanStepChip
            n="02"
            label="Estimate the cost"
            sub={finderTop ? `Pre-filled · ${finderTop.info.title}` : 'Materials, qty, payments'}
            active={activeStep === 2}
            done={false}
            compact={compact}
            onClick={() => setActiveStep(2)}
          />
        </div>
      </section>

      {/* ── Step 1 — Finder ─────────────────────────────────────────────── */}
      <section style={{
        padding: compact ? '12px 20px 32px' : '24px clamp(24px, 4vw, 72px) 48px',
      }}>
        <PlanStepHeader n="01" label="Find your fit" compact={compact} />
        <Finder compact={compact} noHero onResult={setFinderTop} />
      </section>

      {/* ── Handoff banner ──────────────────────────────────────────────── */}
      {finderTop ? (
        <section style={{
          padding: compact ? '0 20px 32px' : '0 clamp(24px, 4vw, 72px) 64px',
        }}>
          <div style={{
            background: t.accent.bg, color: t.accent.fg, borderRadius: 4,
            padding: compact ? 22 : '36px 40px',
            display: compact ? 'flex' : 'grid',
            flexDirection: compact ? 'column' : undefined,
            gridTemplateColumns: compact ? undefined : '1.6fr 1fr',
            gap: compact ? 18 : 36, alignItems: 'center',
          }}>
            <div>
              <div style={{
                fontSize: 10.5, letterSpacing: '0.26em', textTransform: 'uppercase',
                color: t.gold, marginBottom: 14,
              }}>Handing off to step two</div>
              <h3 style={{
                fontFamily: t.display, fontWeight: 400, margin: 0,
                fontSize: compact ? 26 : 36, lineHeight: 1.1, letterSpacing: '-0.015em',
                color: t.accent.fg, textWrap: 'balance',
              }}>
                Your fit is <span style={{ fontStyle: 'italic', color: t.gold }}>{finderTop.info.title}</span> —
                shall we price it out?
              </h3>
              <p style={{
                margin: '14px 0 0', fontSize: compact ? 13.5 : 14.5,
                color: 'rgba(244,235,221,0.78)', lineHeight: 1.55, maxWidth: 460, textWrap: 'pretty',
              }}>
                We will pre-fill the estimator with {finderTop.info.title} so you can
                adjust materials, quantity, and payment terms — no email required.
              </p>
            </div>
            <div>
              <MLButton variant="inverse" size="lg" full onClick={continueToEstimate}>
                Continue to estimate →
              </MLButton>
              <div style={{
                marginTop: 12, textAlign: compact ? 'left' : 'right',
                fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase',
                color: 'rgba(244,235,221,0.62)',
              }}>From {finderTop.info.from}</div>
            </div>
          </div>
        </section>
      ) : null}

      {/* ── Step 2 — Calculator ─────────────────────────────────────────── */}
      <section ref={stepTwoRef} style={{
        padding: compact ? '8px 20px 32px' : '24px clamp(24px, 4vw, 72px) 64px',
      }}>
        <PlanStepHeader n="02" label="Estimate the cost" compact={compact} />
        <Calculator compact={compact} noHero preselect={finderTop ? finderTop.key : undefined} />
      </section>

      {/* ── Trust strip ─────────────────────────────────────────────────── */}
      <section style={{
        padding: compact ? '0 20px 48px' : '0 clamp(24px, 4vw, 72px) 96px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr 1fr' : 'repeat(4, 1fr)',
          gap: 1, background: t.rule, border: `1px solid ${t.rule}`, borderRadius: 4, overflow: 'hidden',
        }}>
          {[
            ['No email gate',  'Use both tools without signing up.'],
            ['Written estimate', 'Whatever we quote in chair matches.'],
            ['Insurance-aware', '40–80% reduction is typical.'],
            ['Smile credit', '$240 consult applied to your plan.'],
          ].map(([k, v]) => (
            <div key={k} style={{
              background: t.bg, padding: compact ? '20px 16px' : '28px 22px',
              display: 'flex', flexDirection: 'column', gap: 8,
            }}>
              <div style={{
                fontFamily: t.display, fontStyle: 'italic', fontSize: compact ? 18 : 22,
                color: t.accent.bg, letterSpacing: '-0.01em', lineHeight: 1.1,
              }}>{k}</div>
              <div style={{
                fontSize: compact ? 12 : 13, color: t.sub, lineHeight: 1.5,
              }}>{v}</div>
            </div>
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
            <Eyebrow>Next step</Eyebrow>
            <h3 style={{
              fontFamily: t.display, fontWeight: 400, margin: '14px 0 0',
              fontSize: compact ? 26 : 36, lineHeight: 1.1,
              color: t.ink, letterSpacing: '-0.015em', textWrap: 'balance',
            }}>
              Bring your plan to a 45-minute<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>Smile Design consultation.</span>
            </h3>
            <p style={{ margin: '14px 0 0', color: t.sub, fontSize: compact ? 14 : 15, lineHeight: 1.55, maxWidth: 460 }}>
              We will photograph, scan, and refine your numbers in chair. The $240 fee is credited to whatever you decide to do.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <MLButton variant="primary" size="lg" full as="a" href="#/contact">Book Smile Design · $240</MLButton>
            <MLButton variant="secondary" full as="a" href="#/journey">See the treatment journey →</MLButton>
          </div>
        </div>
      </section>
    </div>
  );
}

// ── Step chip — used in the step rail ────────────────────────────────────
function PlanStepChip({ n, label, sub, active, done, compact, onClick }) {
  const t = useTheme();
  return (
    <button onClick={onClick} style={{
      textAlign: 'left', cursor: 'pointer',
      background: active ? t.bg : 'transparent',
      border: `1px solid ${active ? t.accent.bg : t.rule}`,
      borderRadius: 3, padding: compact ? '12px 14px' : '16px 18px',
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <div style={{
        width: compact ? 30 : 36, height: compact ? 30 : 36, borderRadius: '50%',
        background: done ? t.gold : active ? t.accent.bg : 'transparent',
        border: `1px solid ${done ? t.gold : active ? t.accent.bg : t.rule}`,
        color: done || active ? t.accent.fg : t.sub,
        display: 'grid', placeItems: 'center', flexShrink: 0,
        fontFamily: t.display, fontStyle: 'italic',
        fontSize: compact ? 12 : 14,
      }}>{done ? '✓' : n}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontFamily: t.body, fontSize: compact ? 11 : 11.5, letterSpacing: '0.22em',
          textTransform: 'uppercase', color: active ? t.accent.bg : t.ink, fontWeight: 500,
        }}>{label}</div>
        <div style={{
          marginTop: 2, fontSize: compact ? 11.5 : 12.5, color: t.sub,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{sub}</div>
      </div>
    </button>
  );
}

// ── Step header — used above Finder and Calculator ───────────────────────
function PlanStepHeader({ n, label, compact }) {
  const t = useTheme();
  return (
    <div style={{
      display: 'flex', alignItems: 'baseline', gap: 14,
      marginBottom: compact ? 18 : 28,
      paddingBottom: compact ? 14 : 18, borderBottom: `1px solid ${t.rule}`,
    }}>
      <span style={{
        fontFamily: t.display, fontStyle: 'italic', fontSize: compact ? 22 : 32,
        color: t.gold, letterSpacing: '-0.01em',
      }}>{n}</span>
      <span style={{
        fontFamily: t.body, fontSize: compact ? 10.5 : 11, letterSpacing: '0.26em',
        textTransform: 'uppercase', color: t.ink, fontWeight: 500,
      }}>{label}</span>
    </div>
  );
}

Object.assign(window, { PlanYourTreatment });
