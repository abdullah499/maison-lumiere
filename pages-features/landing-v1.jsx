// Maison Lumière — Ad Landing Page. Focused single-CTA layout for paid traffic.

function Landing({ compact = false }) {
  const t = useTheme();

  return (
    <div>
      {/* Top trust bar */}
      <div style={{
        background: t.ink, color: t.bg, padding: compact ? '8px 20px' : '10px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: compact ? 14 : 28,
        fontSize: 10.5, letterSpacing: '0.20em', textTransform: 'uppercase',
        fontFamily: t.body, fontWeight: 500, flexWrap: 'wrap',
      }}>
        <span style={{ color: t.gold }}>★ 4.9 · 680 reviews</span>
        <span style={{ display: compact ? 'none' : 'inline', color: 'rgba(244,235,221,0.5)' }}>·</span>
        <span>HIPAA · NY DOH</span>
        <span style={{ display: compact ? 'none' : 'inline', color: 'rgba(244,235,221,0.5)' }}>·</span>
        <span>42 carriers accepted</span>
      </div>

      {/* Hero — single, tight, with form card */}
      <section style={{
        padding: compact ? '36px 20px 32px' : '72px clamp(24px, 4vw, 72px) 64px',
        background: t.bg,
      }}>
        <div style={{
          display: compact ? 'block' : 'grid',
          gridTemplateColumns: compact ? undefined : '1.2fr 1fr',
          gap: compact ? 0 : 48, alignItems: 'center',
        }}>
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '6px 14px', borderRadius: 999, border: `1px solid ${t.gold}`,
              color: t.gold, fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase',
              fontWeight: 500, marginBottom: 22,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.gold }} />
              May offer · Smile Design at $120 (50% off)
            </div>

            <h1 style={{
              fontFamily: t.display, fontWeight: 400, margin: 0,
              fontSize: compact ? 'clamp(42px, 12vw, 58px)' : 'clamp(60px, 6.4vw, 96px)',
              lineHeight: 0.96, letterSpacing: '-0.022em', color: t.ink, textWrap: 'balance',
            }}>
              A smile worth<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>the consultation.</span>
            </h1>

            <p style={{
              margin: '22px 0 0', color: t.sub,
              fontSize: compact ? 15.5 : 18, lineHeight: 1.55,
              maxWidth: 540, textWrap: 'pretty',
            }}>
              Manhattan&rsquo;s quiet cosmetic dental studio. Forty-five minutes with Dr. Aubry,
              a digital scan, and a clear plan you can take home —
              <span style={{ color: t.ink, fontWeight: 500 }}> $120 this month</span> (usually $240).
            </p>

            {/* Trust bullets */}
            <div style={{
              marginTop: 28, display: 'grid',
              gridTemplateColumns: compact ? '1fr' : 'repeat(2, 1fr)',
              gap: compact ? 10 : 14,
            }}>
              {[
                ['1,240+ smiles',     'designed since 2018'],
                ['4.9 / 5',           '680 verified reviews'],
                ['No-obligation',     'plan, fully credited'],
                ['Insurance friendly', '42 carriers in-network'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <span style={{
                    width: 18, height: 18, borderRadius: '50%', background: t.accent.bg,
                    color: t.accent.fg, fontSize: 10, display: 'grid', placeItems: 'center',
                    flexShrink: 0, marginTop: 2,
                  }}>✓</span>
                  <div>
                    <div style={{ fontFamily: t.body, fontSize: 13.5, color: t.ink, fontWeight: 500 }}>{k}</div>
                    <div style={{ fontSize: 12, color: t.sub, marginTop: 1 }}>{v}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick form card */}
          <div style={{
            marginTop: compact ? 28 : 0,
            background: t.card, border: `1px solid ${t.rule}`,
            borderRadius: 4, padding: compact ? 22 : 28,
            boxShadow: '0 20px 60px rgba(26,20,22,0.08)',
          }}>
            <div style={{
              fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase',
              color: t.gold, marginBottom: 6,
            }}>Claim your $120 consultation</div>
            <div style={{
              fontFamily: t.display, fontSize: compact ? 22 : 26, color: t.ink,
              lineHeight: 1.18, letterSpacing: '-0.005em', marginBottom: 18,
            }}>
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>5 spots</span> remaining this month.
            </div>

            <div style={{
              padding: compact ? '24px 16px' : '28px 22px',
              background: t.bg, border: `1px dashed ${t.rule}`, borderRadius: 3,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
              textAlign: 'center',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%', border: `1px solid ${t.accent.soft}`,
                color: t.accent.bg, fontFamily: t.display, fontSize: 18,
                display: 'grid', placeItems: 'center',
              }}>◳</div>
              <div style={{
                fontFamily: t.mono, fontSize: 10.5, letterSpacing: '0.18em',
                textTransform: 'uppercase', color: t.sub,
              }}>{`{{ JotForm · HIPAA intake }}`}</div>
              <div style={{
                fontFamily: t.display, fontSize: compact ? 18 : 20, color: t.ink,
                lineHeight: 1.25, textWrap: 'balance', maxWidth: 300,
              }}>
                Embed the campaign-tracked form here.
              </div>
              <div style={{ fontSize: 12, color: t.sub, lineHeight: 1.5, maxWidth: 300 }}>
                UTM-aware, ConversionLab pixel, hidden offer field auto-filled.
              </div>
            </div>

            <div style={{
              marginTop: 14, fontSize: 11, color: t.sub, lineHeight: 1.5, textAlign: 'center',
            }}>
              By submitting you agree to our privacy policy. We&rsquo;ll reply by SMS within
              the working day. No marketing email, ever.
            </div>
          </div>
        </div>
      </section>

      {/* As seen in / press strip */}
      <section style={{
        padding: compact ? '0 20px 32px' : '0 clamp(24px, 4vw, 72px) 64px',
      }}>
        <div style={{
          padding: compact ? '20px 0' : '28px 0',
          borderTop: `1px solid ${t.rule}`, borderBottom: `1px solid ${t.rule}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: compact ? 14 : 32, flexWrap: 'wrap',
        }}>
          <span style={{
            fontSize: 10, letterSpacing: '0.26em', textTransform: 'uppercase',
            color: t.sub, fontFamily: t.body, flexShrink: 0,
          }}>As featured in</span>
          {['Vogue', 'The New York Times', 'New York Magazine', 'Architectural Digest', 'Town & Country'].map((p) => (
            <span key={p} style={{
              fontFamily: t.display, fontSize: compact ? 14 : 18, color: t.ink,
              letterSpacing: '0.01em', fontStyle: 'italic', opacity: 0.8,
            }}>{p}</span>
          ))}
        </div>
      </section>

      {/* Before / After teaser */}
      <section style={{
        padding: compact ? '24px 20px 32px' : '48px clamp(24px, 4vw, 72px) 64px',
      }}>
        <div style={{
          display: compact ? 'block' : 'grid',
          gridTemplateColumns: compact ? undefined : '1.1fr 1fr',
          gap: compact ? 0 : 48, alignItems: 'center',
        }}>
          <div>
            <Eyebrow>Drag to see</Eyebrow>
            <h2 style={{
              fontFamily: t.display, fontWeight: 400, margin: '16px 0 0',
              fontSize: compact ? 32 : 48, lineHeight: 1.04,
              letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
            }}>
              Forty-five minutes,<br />
              <span style={{ fontStyle: 'italic', color: t.accent.bg }}>a different reflection.</span>
            </h2>
            <p style={{
              margin: '18px 0 0', color: t.sub,
              fontSize: compact ? 14.5 : 16, lineHeight: 1.55, maxWidth: 460, textWrap: 'pretty',
            }}>
              Real patient, real lighting, no retouching. Drag the handle to see the
              difference your consultation could plan.
            </p>
            <div style={{
              marginTop: 24, display: 'flex', gap: 10,
              flexDirection: compact ? 'column' : 'row',
            }}>
              <MLButton variant="primary" size="lg" full={compact} as="a" href="#/contact">
                Claim $120 consultation
              </MLButton>
              <MLButton variant="secondary" full={compact} as="a" href="#/gallery">See more cases →</MLButton>
            </div>
          </div>
          <div style={{ marginTop: compact ? 22 : 0 }}>
            <BeforeAfter id="landing-ba" />
          </div>
        </div>
      </section>

      {/* Reviews widget */}
      <section style={{ padding: compact ? '24px 20px' : '48px clamp(24px, 4vw, 72px)' }}>
        <ReviewsWidget compact={compact} />
      </section>

      {/* Three reasons */}
      <section style={{
        padding: compact ? '24px 20px 32px' : '48px clamp(24px, 4vw, 72px) 64px',
      }}>
        <Eyebrow>Why Maison Lumière</Eyebrow>
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, margin: '20px 0 32px',
          fontSize: compact ? 30 : 48, lineHeight: 1.04,
          letterSpacing: '-0.018em', color: t.ink, textWrap: 'balance',
        }}>
          Three things <span style={{ fontStyle: 'italic', color: t.accent.bg }}>we do differently.</span>
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(3, 1fr)',
          gap: compact ? 14 : 24,
        }}>
          {[
            ['01', 'In-house ceramist', 'Every veneer is hand-layered upstairs, by the person who will photograph it the next morning. No outsourced labs.'],
            ['02', 'Mock-up before commit', 'You try the new smile on for an evening — in your mouth, in composite — before we prepare a single tooth.'],
            ['03', 'Transparent pricing', 'Quotes are in writing, on the day of consultation. No upsells, no surprises at the chair.'],
          ].map(([no, title, body]) => (
            <div key={no} style={{
              padding: compact ? 22 : 28,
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
                marginTop: 12, color: t.sub, fontSize: compact ? 13.5 : 14, lineHeight: 1.55, textWrap: 'pretty',
              }}>{body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section style={{
        padding: compact ? '32px 20px 64px' : '72px clamp(24px, 4vw, 72px) 120px',
      }}>
        <div style={{
          background: t.accent.bg, color: t.accent.fg, borderRadius: 4,
          padding: compact ? 28 : '64px 48px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 18,
        }}>
          <div style={{
            fontSize: 10.5, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: 'rgba(244,235,221,0.7)',
          }}>5 May consultations remaining</div>
          <h2 style={{
            fontFamily: t.display, fontWeight: 400, margin: 0,
            fontSize: compact ? 'clamp(36px, 10vw, 48px)' : 'clamp(44px, 5vw, 72px)',
            lineHeight: 1.02, color: t.accent.fg, letterSpacing: '-0.02em', textWrap: 'balance',
            maxWidth: 800,
          }}>
            Begin with <span style={{ fontStyle: 'italic', color: t.gold }}>a quiet hello.</span>
          </h2>
          <p style={{
            margin: '4px 0 0', color: 'rgba(244,235,221,0.82)',
            fontSize: compact ? 14.5 : 16, lineHeight: 1.55, maxWidth: 460,
          }}>
            Forty-five minutes with Dr. Aubry. Photographs, scan, plan.
            <span style={{ color: t.gold }}> $120 this month</span> — fully credited toward any treatment.
          </p>
          <div style={{
            marginTop: 14, display: 'flex', gap: 10,
            flexDirection: compact ? 'column' : 'row',
            width: compact ? '100%' : 'auto',
          }}>
            <MLButton variant="inverse" size="lg" full={compact} as="a" href="#/contact">Claim my $120 consultation</MLButton>
            <MLButton full={compact} as="a" href="tel:+12124770600" style={{
              background: 'transparent', color: t.gold, border: '1px solid rgba(201,166,100,0.45)',
            }}>Or call · (212) 477-0600</MLButton>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { Landing });
