// Maison Lumière — Custom Cost Calculator. Adaptive layout.

const CALC_SERVICES = [
  {
    key: 'veneers',
    title: 'Porcelain Veneers',
    unit: 'tooth',
    min: 1, max: 12, defaultQty: 6,
    materials: [
      { value: 'em',      label: 'e.max press',         price: 1400 },
      { value: 'feldspar', label: 'Feldspathic, layered', price: 1800 },
      { value: 'zir',     label: 'Zirconia hybrid',      price: 1600 },
    ],
  },
  {
    key: 'whitening',
    title: 'In-chair Whitening',
    unit: 'session',
    min: 1, max: 2, defaultQty: 1,
    materials: [
      { value: 'zoom',   label: 'Zoom + trays',          price: 480 },
      { value: 'pola',   label: 'Pola Office + trays',   price: 540 },
      { value: 'lumi',   label: 'House protocol',        price: 680 },
    ],
  },
  {
    key: 'invisalign',
    title: 'Invisalign®',
    unit: 'arch',
    min: 1, max: 2, defaultQty: 2,
    materials: [
      { value: 'i7',     label: 'Lite (i7)',             price: 2100 },
      { value: 'std',    label: 'Comprehensive',         price: 4200 },
      { value: 'first', label: 'First (under-16)',       price: 3200 },
    ],
  },
  {
    key: 'bonding',
    title: 'Composite Bonding',
    unit: 'tooth',
    min: 1, max: 10, defaultQty: 2,
    materials: [
      { value: 'std',  label: 'Single-layer',           price: 380 },
      { value: 'art',  label: 'Layered, hand-shaded',   price: 520 },
    ],
  },
];

const CALC_PAYMENTS = [
  { value: 'full',     label: 'In full',           months: 1,  apr: 0,    discount: 0.05, note: '5% paid-in-full discount' },
  { value: 'split3',   label: '3 installments',    months: 3,  apr: 0,    discount: 0,    note: '0% APR, no fees' },
  { value: 'months12', label: '12 months',         months: 12, apr: 0,    discount: 0,    note: 'via CareCredit · soft credit check' },
  { value: 'months24', label: '24 months',         months: 24, apr: 0.05, discount: 0,    note: 'via CareCredit · 5% APR' },
];

function Calculator({ compact = false, noHero = false, preselect }) {
  const t = useTheme();
  const initialPicked = React.useMemo(() => {
    if (preselect && CALC_SERVICES.find((s) => s.key === preselect)) {
      const svc = CALC_SERVICES.find((s) => s.key === preselect);
      return { [preselect]: { qty: svc.defaultQty, material: svc.materials[0].value } };
    }
    return { veneers: { qty: 6, material: 'em' } };
  }, [preselect]);
  const [picked, setPicked] = React.useState(initialPicked);
  const [payment, setPayment] = React.useState('split3');

  // Update picked when preselect changes (handoff from Finder).
  React.useEffect(() => {
    if (preselect && CALC_SERVICES.find((s) => s.key === preselect) && !picked[preselect]) {
      const svc = CALC_SERVICES.find((s) => s.key === preselect);
      setPicked((p) => ({ ...p, [preselect]: { qty: svc.defaultQty, material: svc.materials[0].value } }));
    }
  }, [preselect]);

  const togglePick = (key) => {
    if (picked[key]) {
      const next = { ...picked };
      delete next[key];
      setPicked(next);
    } else {
      const svc = CALC_SERVICES.find((s) => s.key === key);
      setPicked({ ...picked, [key]: { qty: svc.defaultQty, material: svc.materials[0].value } });
    }
  };
  const setQty = (key, qty) => setPicked({ ...picked, [key]: { ...picked[key], qty } });
  const setMaterial = (key, mat) => setPicked({ ...picked, [key]: { ...picked[key], material: mat } });

  // Compute total
  const lineItems = Object.entries(picked).map(([key, val]) => {
    const svc = CALC_SERVICES.find((s) => s.key === key);
    const mat = svc.materials.find((m) => m.value === val.material);
    return {
      key, title: svc.title, qty: val.qty, unit: svc.unit,
      matLabel: mat.label, unitPrice: mat.price,
      total: mat.price * val.qty,
    };
  });
  const subtotal = lineItems.reduce((sum, it) => sum + it.total, 0);
  const pay = CALC_PAYMENTS.find((p) => p.value === payment);
  const afterDiscount = subtotal * (1 - pay.discount);
  const totalWithApr = afterDiscount * (1 + pay.apr);
  const monthly = pay.months > 1 ? totalWithApr / pay.months : 0;

  const fmt = (n) => '$' + Math.round(n).toLocaleString();

  return (
    <div>
      {noHero ? null : (
        <FeatureHero
          eyebrow="Cost Calculator"
          title="Build the plan,"
          accent="see the price."
          lede="Pick the treatments you are weighing, choose materials, and we will show a transparent estimate with payment plans — before you set foot in the door."
          compact={compact}
        />
      )}

      <section style={{
        padding: compact ? '24px 20px 64px' : '72px clamp(24px, 4vw, 72px) 120px',
      }}>
        <div style={{
          display: compact ? 'block' : 'grid',
          gridTemplateColumns: compact ? undefined : '1.3fr 1fr', gap: compact ? 0 : 32,
          alignItems: 'start',
        }}>
          {/* Builder */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.gold, marginBottom: 4 }}>
              Select services
            </div>
            {CALC_SERVICES.map((s) => {
              const on = !!picked[s.key];
              return (
                <div key={s.key} style={{
                  background: on ? t.card : t.bg,
                  border: `1px solid ${on ? t.accent.bg : t.rule}`,
                  borderRadius: 4,
                  transition: 'border-color .15s, background .15s',
                }}>
                  <button onClick={() => togglePick(s.key)} style={{
                    width: '100%', textAlign: 'left', cursor: 'pointer',
                    background: 'transparent', border: 'none',
                    padding: compact ? '18px 18px' : '22px 24px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{
                        width: 22, height: 22, borderRadius: 4,
                        border: `1px solid ${on ? t.accent.bg : t.rule}`,
                        background: on ? t.accent.bg : 'transparent',
                        color: t.accent.fg, display: 'grid', placeItems: 'center',
                        fontSize: 13, fontFamily: t.body, fontWeight: 500,
                      }}>{on ? '✓' : ''}</div>
                      <div>
                        <div style={{
                          fontFamily: t.display, fontSize: compact ? 20 : 24,
                          color: t.ink, letterSpacing: '-0.005em', lineHeight: 1.15,
                        }}>{s.title}</div>
                        <div style={{ fontSize: 11, color: t.sub, marginTop: 4, letterSpacing: '0.04em' }}>
                          From {fmt(s.materials[0].price)} per {s.unit}
                        </div>
                      </div>
                    </div>
                    {on ? (
                      <div style={{ fontFamily: t.display, fontSize: 22, color: t.accent.bg }}>
                        {fmt(lineItems.find((it) => it.key === s.key).total)}
                      </div>
                    ) : (
                      <span style={{
                        fontFamily: t.body, fontSize: 10.5, letterSpacing: '0.22em',
                        textTransform: 'uppercase', color: t.accent.bg, fontWeight: 500,
                      }}>Add +</span>
                    )}
                  </button>

                  {on ? (
                    <div style={{
                      padding: compact ? '0 18px 18px' : '0 24px 24px',
                      display: 'flex', flexDirection: 'column', gap: 16,
                    }}>
                      {/* Material radios */}
                      <div>
                        <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub, marginBottom: 8 }}>
                          Material / option
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {s.materials.map((m) => {
                            const active = picked[s.key].material === m.value;
                            return (
                              <button key={m.value} onClick={() => setMaterial(s.key, m.value)} style={{
                                padding: '10px 14px', borderRadius: 999,
                                border: `1px solid ${active ? t.accent.bg : t.rule}`,
                                background: active ? t.accent.bg : 'transparent',
                                color: active ? t.accent.fg : t.ink,
                                fontFamily: t.body, fontSize: 10.5, letterSpacing: '0.14em',
                                textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
                              }}>{m.label} · {fmt(m.price)}</button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Quantity */}
                      <div>
                        <div style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8,
                        }}>
                          <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub }}>
                            Quantity ({s.unit}{picked[s.key].qty !== 1 ? 's' : ''})
                          </div>
                          <div style={{ fontFamily: t.display, fontSize: 20, color: t.accent.bg }}>
                            {picked[s.key].qty}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <button onClick={() => setQty(s.key, Math.max(s.min, picked[s.key].qty - 1))} style={{
                            width: 36, height: 36, borderRadius: '50%',
                            border: `1px solid ${t.rule}`, background: t.bg, cursor: 'pointer',
                            color: t.ink, fontSize: 16, fontFamily: t.display,
                          }}>−</button>
                          <input type="range" min={s.min} max={s.max} value={picked[s.key].qty}
                            onChange={(e) => setQty(s.key, parseInt(e.target.value, 10))}
                            style={{ flex: 1, accentColor: t.accent.bg }} />
                          <button onClick={() => setQty(s.key, Math.min(s.max, picked[s.key].qty + 1))} style={{
                            width: 36, height: 36, borderRadius: '50%',
                            border: `1px solid ${t.rule}`, background: t.bg, cursor: 'pointer',
                            color: t.ink, fontSize: 16, fontFamily: t.display,
                          }}>+</button>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div style={{
            marginTop: compact ? 24 : 0,
            position: compact ? 'static' : 'sticky', top: compact ? undefined : 120,
            background: t.ink, color: t.bg,
            borderRadius: 4, padding: compact ? 22 : 32,
          }}>
            <div style={{ fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.gold, marginBottom: 18 }}>
              Estimated plan
            </div>

            {lineItems.length === 0 ? (
              <div style={{
                padding: '60px 0', textAlign: 'center',
                fontFamily: t.display, fontStyle: 'italic', fontSize: 22,
                color: 'rgba(244,235,221,0.55)',
              }}>
                Select a service to begin.
              </div>
            ) : (
              <>
                <div style={{ marginBottom: 22 }}>
                  {lineItems.map((it) => (
                    <div key={it.key} style={{
                      padding: '14px 0', borderBottom: '1px solid rgba(244,235,221,0.18)',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12,
                    }}>
                      <div>
                        <div style={{ fontFamily: t.display, fontSize: 17, color: t.bg, lineHeight: 1.2 }}>
                          {it.title}
                        </div>
                        <div style={{
                          fontSize: 11, letterSpacing: '0.04em',
                          color: 'rgba(244,235,221,0.62)', marginTop: 4,
                        }}>{it.qty} × {it.matLabel}</div>
                      </div>
                      <div style={{ fontFamily: t.display, fontSize: 18, color: t.gold }}>
                        {fmt(it.total)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Payment plan */}
                <div style={{ marginBottom: 22 }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(244,235,221,0.62)', marginBottom: 10 }}>
                    Payment plan
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {CALC_PAYMENTS.map((p) => {
                      const active = payment === p.value;
                      return (
                        <button key={p.value} onClick={() => setPayment(p.value)} style={{
                          textAlign: 'left', cursor: 'pointer',
                          padding: '12px 14px', borderRadius: 3,
                          border: `1px solid ${active ? t.gold : 'rgba(244,235,221,0.18)'}`,
                          background: active ? 'rgba(201,166,100,0.10)' : 'transparent',
                          color: t.bg, display: 'flex', justifyContent: 'space-between',
                          alignItems: 'center', gap: 10,
                        }}>
                          <div>
                            <div style={{ fontFamily: t.body, fontSize: 13, color: t.bg, fontWeight: 500 }}>{p.label}</div>
                            <div style={{ fontSize: 11, color: 'rgba(244,235,221,0.60)', marginTop: 2 }}>{p.note}</div>
                          </div>
                          <span style={{
                            width: 16, height: 16, borderRadius: '50%',
                            background: active ? t.gold : 'transparent',
                            border: `1px solid ${t.gold}`,
                          }} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Totals */}
                <div style={{
                  padding: '20px 0', borderTop: '1px solid rgba(244,235,221,0.30)',
                  borderBottom: '1px solid rgba(244,235,221,0.18)',
                }}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                  }}>
                    <span style={{ fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(244,235,221,0.62)' }}>
                      {pay.discount ? 'Total (after 5% off)' : pay.apr ? 'Total (incl. APR)' : 'Total'}
                    </span>
                    <span style={{
                      fontFamily: t.display, fontSize: compact ? 36 : 48, color: t.gold,
                      letterSpacing: '-0.02em', lineHeight: 1,
                    }}>{fmt(totalWithApr)}</span>
                  </div>
                  {monthly ? (
                    <div style={{
                      marginTop: 10, display: 'flex', justifyContent: 'space-between',
                      alignItems: 'baseline',
                    }}>
                      <span style={{ fontSize: 12, color: 'rgba(244,235,221,0.62)' }}>
                        Equivalent monthly
                      </span>
                      <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 22, color: t.bg }}>
                        {fmt(monthly)}/mo × {pay.months}
                      </span>
                    </div>
                  ) : null}
                </div>

                <p style={{
                  margin: '14px 0 0', fontSize: 11, lineHeight: 1.55,
                  color: 'rgba(244,235,221,0.62)',
                }}>
                  Indicative only — your plan is confirmed in writing after a Smile Design
                  consultation. Insurance may reduce out-of-pocket by 40–80%.
                </p>

                <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <MLButton variant="inverse" size="lg" full as="a" href="#/contact">Book Smile Design · $240</MLButton>
                  <MLButton full as="a" href="#/insurance" style={{
                    background: 'transparent', color: t.gold, border: '1px solid rgba(201,166,100,0.40)',
                  }}>Check my insurance →</MLButton>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { Calculator, CALC_SERVICES, CALC_PAYMENTS });
