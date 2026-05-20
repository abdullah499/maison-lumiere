// Maison Lumière — Treatment Finder (quiz). Adaptive: compact (mobile) / full.

const FINDER_Q = [
  {
    id: 'concern',
    label: 'What would you change first?',
    options: [
      { value: 'color',     label: 'Color',      tag: 'Mine feel yellow or dull.',     scores: { whitening: 4, veneers: 3, bonding: 1, invisalign: 0, design: 1 } },
      { value: 'shape',     label: 'Shape',      tag: 'Chips, uneven edges, length.',  scores: { whitening: 0, veneers: 4, bonding: 4, invisalign: 1, design: 2 } },
      { value: 'alignment', label: 'Alignment',  tag: 'Crowding, crookedness.',        scores: { whitening: 0, veneers: 1, bonding: 0, invisalign: 5, design: 2 } },
      { value: 'gaps',      label: 'Gaps',       tag: 'Small spaces between teeth.',   scores: { whitening: 0, veneers: 3, bonding: 4, invisalign: 4, design: 2 } },
      { value: 'overall',   label: 'Everything', tag: 'A whole-smile rework.',         scores: { whitening: 2, veneers: 5, bonding: 1, invisalign: 2, design: 5 } },
    ],
  },
  {
    id: 'timeframe',
    label: 'How quickly do you want it done?',
    options: [
      { value: 'today',    label: 'Today',         tag: 'I have an event this month.', scores: { whitening: 5, bonding: 4, veneers: 1, invisalign: 0, design: 3 } },
      { value: 'month',    label: 'A few weeks',   tag: 'Within four to six weeks.',   scores: { whitening: 3, bonding: 3, veneers: 4, invisalign: 1, design: 3 } },
      { value: 'patient',  label: 'I can be patient', tag: 'Months are fine.',         scores: { whitening: 1, bonding: 1, veneers: 3, invisalign: 5, design: 3 } },
    ],
  },
  {
    id: 'budget',
    label: 'Comfort with budget?',
    options: [
      { value: 'low',  label: 'Under $2,000',  tag: 'Conservative.',     scores: { whitening: 4, bonding: 4, veneers: 0, invisalign: 0, design: 3 } },
      { value: 'mid',  label: '$2,000 – $8,000', tag: 'Mid-range.',     scores: { whitening: 2, bonding: 2, veneers: 2, invisalign: 4, design: 3 } },
      { value: 'high', label: '$8,000 +',      tag: 'No ceiling.',        scores: { whitening: 1, bonding: 1, veneers: 5, invisalign: 4, design: 5 } },
    ],
  },
  {
    id: 'reversible',
    label: 'Preference for reversibility?',
    options: [
      { value: 'rev',   label: 'Keep it reversible', tag: 'Nothing permanent.',    scores: { whitening: 4, bonding: 4, invisalign: 4, veneers: 0, design: 3 } },
      { value: 'open',  label: 'Open either way',    tag: 'Best result, please.',  scores: { whitening: 2, bonding: 2, invisalign: 2, veneers: 4, design: 4 } },
    ],
  },
];

const TREATMENT_INFO = {
  veneers:    { title: 'Porcelain Veneers',  no: '01', from: 'From $1,400 / tooth',  slug: 'veneers',    blurb: 'Hand-layered porcelain. The most complete change we offer.' },
  whitening:  { title: 'In-chair Whitening', no: '02', from: 'From $480',            slug: 'whitening',  blurb: 'One afternoon, two to eight shades. Reversible.' },
  invisalign: { title: 'Invisalign®',        no: '03', from: 'From $4,200',          slug: 'invisalign', blurb: 'Quiet correction over eight to fourteen months.' },
  bonding:    { title: 'Composite Bonding',  no: '04', from: 'From $380 / tooth',    slug: 'bonding',    blurb: 'Same-day sculpting for chips and small reshapes.' },
  design:     { title: 'Smile Design',       no: '05', from: '$240 consultation',    slug: 'design',     blurb: 'If unsure: sit with us for 45 minutes. Fully credited.' },
};

function Finder({ compact = false, noHero = false, onResult }) {
  const t = useTheme();
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState({});

  const pick = (qid, opt) => {
    setAnswers({ ...answers, [qid]: opt });
    if (step < FINDER_Q.length - 1) setStep(step + 1);
    else setStep(FINDER_Q.length); // results
  };
  const back = () => setStep(Math.max(0, step - 1));
  const restart = () => { setAnswers({}); setStep(0); };

  // Compute results
  const ranked = React.useMemo(() => {
    const totals = { veneers: 0, whitening: 0, invisalign: 0, bonding: 0, design: 0 };
    Object.values(answers).forEach((opt) => {
      Object.entries(opt.scores || {}).forEach(([k, v]) => { totals[k] = (totals[k] || 0) + v; });
    });
    const max = Math.max(...Object.values(totals), 1);
    return Object.entries(totals)
      .map(([k, v]) => ({ key: k, score: v, pct: Math.round((v / max) * 100), info: TREATMENT_INFO[k] }))
      .sort((a, b) => b.score - a.score);
  }, [answers]);

  const isResults = step >= FINDER_Q.length;
  const progress = isResults ? 100 : Math.round((step / FINDER_Q.length) * 100);

  // Notify parent of result for cross-component handoff (Plan page).
  React.useEffect(() => {
    if (isResults && onResult && ranked[0]) onResult(ranked[0]);
  }, [isResults, ranked]);

  return (
    <div>
      {noHero ? null : (
        <FeatureHero
          eyebrow="Treatment Finder"
          title="Which path"
          accent="is yours?"
          lede="Four short questions. We will point to the one or two treatments that fit your goals — not the most expensive ones."
          compact={compact}
        />
      )}

      <section style={{
        padding: compact ? '24px 20px 64px' : '72px clamp(24px, 4vw, 72px) 120px',
      }}>
        <div style={{
          display: compact ? 'block' : 'grid',
          gridTemplateColumns: compact ? undefined : '1.1fr 1fr', gap: compact ? 0 : 48,
          alignItems: 'start',
        }}>
          {/* Quiz card */}
          <div style={{
            background: t.card, border: `1px solid ${t.rule}`,
            borderRadius: 4, padding: compact ? 22 : 36,
          }}>
            {/* Progress */}
            <div style={{ marginBottom: compact ? 22 : 32 }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                marginBottom: 10,
              }}>
                <div style={{ fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.gold }}>
                  {isResults ? 'Result' : `Step ${step + 1} of ${FINDER_Q.length}`}
                </div>
                <div style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 14, color: t.sub }}>
                  {progress}%
                </div>
              </div>
              <div style={{ height: 2, background: t.rule, borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: `${progress}%`, height: '100%', background: t.accent.bg, transition: 'width .3s' }} />
              </div>
            </div>

            {!isResults ? (
              <div>
                <h3 style={{
                  fontFamily: t.display, fontWeight: 400, margin: 0,
                  fontSize: compact ? 26 : 38, lineHeight: 1.1,
                  letterSpacing: '-0.01em', color: t.ink, textWrap: 'balance',
                }}>{FINDER_Q[step].label}</h3>

                <div style={{ marginTop: compact ? 22 : 30, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {FINDER_Q[step].options.map((opt) => {
                    const selected = answers[FINDER_Q[step].id]?.value === opt.value;
                    return (
                      <button key={opt.value} onClick={() => pick(FINDER_Q[step].id, opt)} style={{
                        textAlign: 'left', cursor: 'pointer',
                        padding: compact ? '16px 18px' : '20px 24px',
                        borderRadius: 3,
                        border: `1px solid ${selected ? t.accent.bg : t.rule}`,
                        background: selected ? t.accent.tint : t.bg,
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14,
                      }}>
                        <div>
                          <div style={{
                            fontFamily: t.display, fontSize: compact ? 18 : 22, color: t.ink,
                            letterSpacing: '-0.005em', lineHeight: 1.1,
                          }}>{opt.label}</div>
                          <div style={{
                            marginTop: 4, fontSize: compact ? 12 : 13, color: t.sub, fontFamily: t.body,
                          }}>{opt.tag}</div>
                        </div>
                        <span style={{
                          color: t.accent.bg, fontFamily: t.display, fontSize: 22,
                        }}>→</span>
                      </button>
                    );
                  })}
                </div>

                {step > 0 ? (
                  <button onClick={back} style={{
                    marginTop: 22, background: 'transparent', border: 'none', cursor: 'pointer',
                    color: t.sub, fontFamily: t.body, fontSize: 10.5,
                    letterSpacing: '0.22em', textTransform: 'uppercase', padding: '8px 0',
                  }}>← Back</button>
                ) : null}
              </div>
            ) : (
              // Results
              <div>
                <h3 style={{
                  fontFamily: t.display, fontWeight: 400, margin: 0,
                  fontSize: compact ? 28 : 40, lineHeight: 1.08,
                  letterSpacing: '-0.015em', color: t.ink, textWrap: 'balance',
                }}>
                  Based on your answers,<br />
                  <span style={{ fontStyle: 'italic', color: t.accent.bg }}>
                    we&rsquo;d start with {ranked[0].info.title}.
                  </span>
                </h3>

                <div style={{ marginTop: compact ? 22 : 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {ranked.slice(0, 3).map((r, i) => (
                    <div key={r.key} style={{
                      padding: compact ? 18 : 22,
                      background: i === 0 ? t.accent.bg : t.bg, color: i === 0 ? t.accent.fg : t.ink,
                      border: i === 0 ? 'none' : `1px solid ${t.rule}`,
                      borderRadius: 3,
                    }}>
                      <div style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8,
                      }}>
                        <div style={{
                          fontFamily: t.display, fontStyle: 'italic', fontSize: 12,
                          color: i === 0 ? t.gold : t.gold,
                          letterSpacing: '0.04em',
                        }}>{r.info.no} · {i === 0 ? 'Best fit' : i === 1 ? 'Strong second' : 'Worth considering'}</div>
                        <div style={{
                          fontFamily: t.display, fontSize: 14,
                          color: i === 0 ? 'rgba(244,235,221,0.85)' : t.sub,
                        }}>{r.pct}% match</div>
                      </div>
                      <div style={{
                        fontFamily: t.display, fontSize: compact ? 22 : 28,
                        color: i === 0 ? t.accent.fg : t.ink, letterSpacing: '-0.01em', lineHeight: 1.1,
                      }}>{r.info.title}</div>
                      <div style={{
                        marginTop: 8,
                        fontSize: compact ? 13 : 14, lineHeight: 1.55,
                        color: i === 0 ? 'rgba(244,235,221,0.82)' : t.sub,
                        textWrap: 'pretty',
                      }}>{r.info.blurb}</div>
                      <div style={{
                        marginTop: 14, display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', gap: 10,
                      }}>
                        <div style={{
                          fontFamily: t.display, fontSize: 14,
                          color: i === 0 ? t.gold : t.accent.bg,
                        }}>{r.info.from}</div>
                        <a href={`#/service/${r.info.slug}`} style={{
                          fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase',
                          color: i === 0 ? t.gold : t.accent.bg, textDecoration: 'none', fontWeight: 500,
                        }}>Learn more →</a>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 22, display: 'flex', flexDirection: compact ? 'column' : 'row', gap: 10 }}>
                  <MLButton variant="primary" size="lg" full={compact} as="a" href="#/contact">Book Smile Design · $240</MLButton>
                  <MLButton variant="secondary" full={compact} onClick={restart}>Take quiz again →</MLButton>
                </div>
              </div>
            )}
          </div>

          {/* Side rail: answers summary (desktop only) */}
          {!compact ? (
            <div style={{ position: 'sticky', top: 120 }}>
              <Eyebrow>Your answers</Eyebrow>
              <div style={{ marginTop: 18 }}>
                {FINDER_Q.map((q, i) => {
                  const a = answers[q.id];
                  return (
                    <div key={q.id} style={{
                      padding: '18px 0', borderBottom: `1px solid ${t.rule}`,
                      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 14,
                    }}>
                      <span style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub }}>
                        {q.label}
                      </span>
                      <span style={{
                        fontFamily: t.display, fontSize: 18, color: a ? t.ink : t.mute,
                        fontStyle: a ? 'normal' : 'italic',
                      }}>{a ? a.label : 'not yet'}</span>
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 28 }}>
                <ReviewsWidget />
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { Finder, FINDER_Q, TREATMENT_INFO });
