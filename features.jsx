import React from 'react';
import { Eyebrow, Stars } from './components.jsx';
import { Header } from './nav.jsx';
import { Compare } from './pages-features/compare.jsx';
import { Journey } from './pages-features/journey.jsx';
import { Reviews } from './pages/reviews.jsx';
import { useTheme } from './tokens.jsx';

// Maison Lumière — shared feature widgets (Journey, ComparisonTable, ReviewsWidget, FeatureHero).

// ─── Adaptive page hero (works on mobile + desktop) ────────────────────
function FeatureHero({ eyebrow, title, accent, lede, compact, right }) {
  const t = useTheme();
  if (compact) {
    return (
      <section style={{ padding: '28px 20px 24px' }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: 'clamp(42px, 12vw, 58px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          {title}{accent ? <><br /><span style={{ fontStyle: 'italic', color: t.accent.bg }}>{accent}</span></> : null}
        </h1>
        {lede ? <p style={{ margin: '20px 0 0', color: t.sub, fontSize: 15.5, lineHeight: 1.55, textWrap: 'pretty' }}>{lede}</p> : null}
      </section>
    );
  }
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
        {lede ? <p style={{ margin: '28px 0 0', color: t.sub, fontSize: 17, lineHeight: 1.55, maxWidth: 500, textWrap: 'pretty' }}>{lede}</p> : null}
      </div>
      {right ? <div style={{ borderLeft: `1px solid ${t.rule}`, position: 'relative' }}>{right}</div> : null}
    </section>
  );
}

// ─── Treatment Journey Visualizer ──────────────────────────────────────
// Renders a horizontal stepper (desktop) / vertical stepper (mobile) for a
// treatment's multi-step path. Steps array: [{ no, title, when, body }].

const JOURNEYS = {
  veneers: {
    title: 'Porcelain Veneers',
    weeks: '4 weeks · 8 visits',
    steps: [
      { no: '01', title: 'Discovery',      when: 'Day 1',    body: 'A 45-minute consultation, photographs, and an intraoral scan. We discuss every option.' },
      { no: '02', title: 'Mock-up',        when: 'Day 7',    body: 'A wax-up in your mouth, in composite — try the new smile on for an evening before we commit.' },
      { no: '03', title: 'Preparation',    when: 'Day 14',   body: 'Gentle micro-prep under magnification. Temporaries placed the same day; you leave looking finished.' },
      { no: '04', title: 'Ceramist',       when: 'Day 14–28', body: 'Our in-house ceramist hand-layers each veneer over two weeks. You come in once for a try-in.' },
      { no: '05', title: 'Bonding',        when: 'Day 28',   body: 'Final bonding under rubber dam, two hours. Photographs, aftercare kit, and a follow-up at week six.' },
    ],
  },
  whitening: {
    title: 'In-chair Whitening',
    weeks: '1 visit · 2 hours',
    steps: [
      { no: '01', title: 'Consult',     when: 'Same day',  body: 'Quick shade analysis, gum check, and a chat about expectations.' },
      { no: '02', title: 'Prepare',     when: '+15 min',   body: 'Cheek retractors, lip protection, light-cured gum dam. No discomfort.' },
      { no: '03', title: 'Activate',    when: '+30 min',   body: 'Three 15-minute cycles of hydrogen peroxide under cold LED. You read or nap.' },
      { no: '04', title: 'Trays',       when: '+90 min',   body: 'Custom trays + maintenance gel to take home, with a one-page routine.' },
    ],
  },
  invisalign: {
    title: 'Invisalign®',
    weeks: '6–18 months',
    steps: [
      { no: '01', title: 'Scan + Plan',     when: 'Month 0', body: 'Digital scan, treatment plan in 3D. You see the end before you start.' },
      { no: '02', title: 'First aligners',  when: 'Month 1', body: 'Aligners arrive. We attach tiny tooth-colored anchors and fit your first set.' },
      { no: '03', title: 'Quiet progress',  when: 'Months 2–14', body: 'New aligners every 1–2 weeks. Brief check-ins every 6–8 weeks.' },
      { no: '04', title: 'Refinement',      when: 'Months 14–17', body: 'A short refinement phase to tune the last few details.' },
      { no: '05', title: 'Retain',          when: 'Month 18', body: 'Anchors removed, polish, custom retainers. We see you at six and twelve months.' },
    ],
  },
  bonding: {
    title: 'Composite Bonding',
    weeks: '1–2 visits',
    steps: [
      { no: '01', title: 'Shape study',   when: 'Day 1', body: 'We sketch the new edge shape together — directly on a photograph of your smile.' },
      { no: '02', title: 'Sculpt',        when: 'Day 1', body: 'Composite layered freehand under magnification. No drilling, no anesthesia.' },
      { no: '03', title: 'Polish',        when: 'Day 1', body: 'A fine polish brings the lustre. Optional review at day seven.' },
    ],
  },
  design: {
    title: 'Smile Design Consultation',
    weeks: '45 minutes',
    steps: [
      { no: '01', title: 'Listen',     when: '0–10 min',  body: 'You tell us what you would change if anything could change. We listen.' },
      { no: '02', title: 'Look',       when: '10–25 min', body: 'Photographs, smile analysis, and an intraoral scan in 3D.' },
      { no: '03', title: 'Discuss',    when: '25–45 min', body: 'Two or three options on the screen, with timelines and prices. Take it home.' },
    ],
  },
};
const JOURNEY_KEYS = Object.keys(JOURNEYS);

function TreatmentJourney({ initial = 'veneers', compact = false }) {
  const t = useTheme();
  const [key, setKey] = React.useState(initial);
  const [activeStep, setActiveStep] = React.useState(0);
  const j = JOURNEYS[key];

  React.useEffect(() => { setActiveStep(0); }, [key]);

  return (
    <div>
      {/* Treatment switcher */}
      <div style={{
        display: 'flex', gap: 8, flexWrap: 'wrap',
        paddingBottom: 24, borderBottom: `1px solid ${t.rule}`, marginBottom: 28,
      }}>
        {JOURNEY_KEYS.map((k) => (
          <button key={k} onClick={() => setKey(k)} style={{
            padding: compact ? '10px 14px' : '12px 20px',
            borderRadius: 999,
            border: `1px solid ${key === k ? t.accent.bg : t.rule}`,
            background: key === k ? t.accent.bg : 'transparent',
            color: key === k ? t.accent.fg : t.ink,
            fontFamily: t.body, fontSize: compact ? 10.5 : 11, letterSpacing: '0.16em',
            textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
          }}>{JOURNEYS[k].title}</button>
        ))}
      </div>

      {/* Meta */}
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        marginBottom: 24,
      }}>
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.gold }}>
            The journey
          </div>
          <div style={{
            fontFamily: t.display, fontSize: compact ? 28 : 40, color: t.ink, marginTop: 6,
            letterSpacing: '-0.015em', lineHeight: 1.1,
          }}>{j.title}</div>
        </div>
        <div style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: compact ? 14 : 18, color: t.sub }}>
          {j.weeks}
        </div>
      </div>

      {/* Stepper rail (only visible on wider canvases) */}
      {!compact ? (
        <div style={{
          position: 'relative', display: 'grid',
          gridTemplateColumns: `repeat(${j.steps.length}, 1fr)`, gap: 12,
          marginBottom: 32,
        }}>
          <div style={{
            position: 'absolute', top: 14, left: '6%', right: '6%', height: 1, background: t.rule,
          }} />
          {j.steps.map((s, i) => (
            <button key={s.no} onClick={() => setActiveStep(i)} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              background: 'transparent', border: 'none', cursor: 'pointer', padding: 0,
              gap: 8,
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: i <= activeStep ? t.accent.bg : t.bg,
                border: `1px solid ${i <= activeStep ? t.accent.bg : t.rule}`,
                color: i <= activeStep ? t.accent.fg : t.sub,
                display: 'grid', placeItems: 'center',
                fontFamily: t.display, fontSize: 12, fontStyle: 'italic',
                zIndex: 1,
              }}>{i + 1}</div>
              <span style={{
                fontFamily: t.body, fontSize: 10, letterSpacing: '0.18em',
                textTransform: 'uppercase', color: i === activeStep ? t.ink : t.sub, fontWeight: 500,
              }}>{s.title}</span>
            </button>
          ))}
        </div>
      ) : null}

      {/* Steps — vertical list always, with active emphasized */}
      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 1fr', gap: compact ? 0 : 18 }}>
        {j.steps.map((s, i) => {
          const isActive = i === activeStep;
          return (
            <div key={s.no} onClick={() => setActiveStep(i)} style={{
              display: 'grid', gridTemplateColumns: compact ? '48px 1fr' : '1fr',
              gap: compact ? 14 : 0,
              padding: compact ? '18px 0' : 24,
              borderBottom: compact ? `1px solid ${t.rule}` : 'none',
              border: compact ? undefined : `1px solid ${isActive ? t.accent.bg : t.rule}`,
              background: !compact && isActive ? t.card : (compact ? 'transparent' : t.bg),
              borderRadius: compact ? 0 : 4,
              cursor: 'pointer',
              transition: 'border-color .15s, background .15s',
            }}>
              {compact ? (
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: isActive ? t.accent.bg : t.bg,
                  border: `1px solid ${isActive ? t.accent.bg : t.rule}`,
                  color: isActive ? t.accent.fg : t.sub,
                  display: 'grid', placeItems: 'center',
                  fontFamily: t.display, fontSize: 13, fontStyle: 'italic',
                }}>{i + 1}</div>
              ) : (
                <div style={{
                  fontFamily: t.display, fontStyle: 'italic', fontSize: 13,
                  color: t.gold, marginBottom: 6,
                }}>{s.no} · {s.when}</div>
              )}
              <div>
                {compact ? (
                  <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.gold, marginBottom: 4 }}>
                    {s.when}
                  </div>
                ) : null}
                <div style={{
                  fontFamily: t.display, fontSize: compact ? 19 : 22, color: t.ink,
                  lineHeight: 1.2, letterSpacing: '-0.005em', marginBottom: 6,
                }}>{s.title}</div>
                <div style={{ color: t.sub, fontSize: compact ? 13.5 : 14, lineHeight: 1.55, textWrap: 'pretty' }}>
                  {s.body}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Comparison Table ──────────────────────────────────────────────────
const COMPARE_ROWS = [
  { label: 'Best for',          values: ['Color, shape, full smile', 'Color only',     'Crowding, bite',       'Edges, chips, small gaps'] },
  { label: 'Sessions',          values: ['2–3 visits',                '1 visit',         '6–18 months',          '1 visit'] },
  { label: 'Time per session',  values: ['90 min',                    '120 min',         '15–30 min check',      '90 min'] },
  { label: 'Anesthesia',        values: ['Local, light',              'None',            'None',                 'None'] },
  { label: 'Reversibility',     values: ['No (irreversible)',         'Yes',             'Yes',                  'Yes (re-shape)'] },
  { label: 'Result lasts',      values: ['12–20 years',               '6–18 months',     'Lifetime (retainer)',  '4–8 years'] },
  { label: 'From',              values: ['$1,400 / tooth',             '$480',             '$4,200',               '$380 / tooth'] },
];

function ComparisonTable({ compact = false }) {
  const t = useTheme();
  const treatments = ['Veneers', 'Whitening', 'Invisalign®', 'Bonding'];

  if (compact) {
    // Mobile: stacked cards
    const [active, setActive] = React.useState(0);
    return (
      <div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 18 }}>
          {treatments.map((tr, i) => (
            <button key={tr} onClick={() => setActive(i)} style={{
              padding: '10px 14px', borderRadius: 999,
              border: `1px solid ${active === i ? t.accent.bg : t.rule}`,
              background: active === i ? t.accent.bg : 'transparent',
              color: active === i ? t.accent.fg : t.ink,
              fontFamily: t.body, fontSize: 10.5, letterSpacing: '0.16em',
              textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
            }}>{tr}</button>
          ))}
        </div>
        <div style={{ background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4 }}>
          {COMPARE_ROWS.map((r) => (
            <div key={r.label} style={{
              padding: '14px 18px', borderBottom: `1px solid ${t.rule}`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 14,
            }}>
              <span style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub }}>
                {r.label}
              </span>
              <span style={{ fontFamily: t.display, fontSize: 15, color: t.ink, textAlign: 'right' }}>
                {r.values[active]}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Desktop: full grid table
  return (
    <div style={{
      border: `1px solid ${t.rule}`, borderRadius: 4, overflow: 'hidden',
      background: t.card,
    }}>
      {/* Header row */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1.4fr repeat(4, 1fr)',
        background: t.bg, borderBottom: `1px solid ${t.rule}`,
      }}>
        <div style={{ padding: '22px 22px', fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.sub }}>
          Compare
        </div>
        {treatments.map((tr) => (
          <div key={tr} style={{
            padding: '22px 22px', borderLeft: `1px solid ${t.rule}`,
            fontFamily: t.display, fontSize: 22, color: t.ink, letterSpacing: '-0.005em',
          }}>{tr}</div>
        ))}
      </div>
      {COMPARE_ROWS.map((r, i) => (
        <div key={r.label} style={{
          display: 'grid', gridTemplateColumns: '1.4fr repeat(4, 1fr)',
          borderBottom: i === COMPARE_ROWS.length - 1 ? 'none' : `1px solid ${t.rule}`,
        }}>
          <div style={{
            padding: '20px 22px', fontSize: 11, letterSpacing: '0.22em',
            textTransform: 'uppercase', color: t.sub, fontFamily: t.body,
          }}>{r.label}</div>
          {r.values.map((v, vi) => (
            <div key={vi} style={{
              padding: '20px 22px', borderLeft: `1px solid ${t.rule}`,
              fontSize: 14, color: r.label === 'From' ? t.accent.bg : t.ink,
              fontFamily: r.label === 'From' ? t.display : t.body,
            }}>{v}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Reputation / Reviews widget (compact strip of stars + 1 quote) ────
function ReviewsWidget({ compact = false }) {
  const t = useTheme();
  return (
    <div style={{
      background: t.card, border: `1px solid ${t.rule}`,
      borderRadius: 4, padding: compact ? 18 : 28,
      display: 'flex', flexDirection: compact ? 'column' : 'row',
      gap: compact ? 14 : 24, alignItems: compact ? 'flex-start' : 'center',
    }}>
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 6,
        flexShrink: 0, minWidth: compact ? undefined : 160,
      }}>
        <div style={{
          fontFamily: t.display, fontSize: compact ? 36 : 48, color: t.accent.bg,
          letterSpacing: '-0.02em', lineHeight: 1,
        }}>4.9</div>
        <Stars count={5} size={compact ? 12 : 14} />
        <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.gold, marginTop: 4 }}>
          680 verified · Google · Zocdoc
        </div>
      </div>
      <div style={{ borderLeft: compact ? 'none' : `1px solid ${t.rule}`, paddingLeft: compact ? 0 : 24, flex: 1 }}>
        <p style={{
          margin: 0, fontFamily: t.display, fontStyle: 'italic',
          fontSize: compact ? 17 : 20, color: t.ink, lineHeight: 1.35, textWrap: 'pretty',
        }}>
          “The first dentist who listened before they suggested anything. Six months later
          I still catch myself smiling at my reflection.”
        </p>
        <div style={{
          marginTop: 12, fontSize: 10.5, letterSpacing: '0.20em', textTransform: 'uppercase',
          color: t.sub,
        }}>
          <span style={{ color: t.ink, fontWeight: 500 }}>Camille B.</span>
          <span style={{ margin: '0 10px', color: t.mute }}>·</span>
          <span style={{ color: t.gold }}>Veneers</span>
        </div>
      </div>
    </div>
  );
}

export { COMPARE_ROWS, ComparisonTable, FeatureHero, JOURNEYS, JOURNEY_KEYS, ReviewsWidget, TreatmentJourney };
