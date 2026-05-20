// Maison Lumière — Patient Stories.
// Video testimonials + Before/After gallery + written reviews. The trust
// hub — designed to close bookings.

const PATIENT_VIDEOS = [
  {
    id: 'pv1', name: 'Camille R.',  service: 'Porcelain Veneers',
    duration: '2:14', age: 32,
    headline: '“I thought I would feel made-up. I just feel like myself.”',
    body: 'Four upper veneers, photographed weekly. Camille walks through her decision, her first scan, the temporary stage, and the day they were bonded.',
  },
  {
    id: 'pv2', name: 'Olivier M.',  service: 'Composite Bonding',
    duration: '1:48', age: 38,
    headline: '“Eight crowns elsewhere. Two visits here. A third of the price.”',
    body: 'Olivier had been quoted heavy restorative work elsewhere. We restored the same outcome with bonding in two visits — no anaesthetic.',
  },
  {
    id: 'pv3', name: 'Salomé B.',   service: 'Invisalign®',
    duration: '3:02', age: 28,
    headline: '“Eleven months. No one at work noticed.”',
    body: 'A long-form story about quiet correction — what life with aligners actually looks like, what we measured at each checkpoint, and how she finished a week early.',
  },
  {
    id: 'pv4', name: 'Mateo P.',    service: 'Smile Design',
    duration: '1:32', age: 44,
    headline: '“No sales pitch. A printed plan. I booked on my terms.”',
    body: 'What a Smile Design consultation actually feels like — Mateo went in expecting pressure, left with a $0 plan to consider for a week.',
  },
];

const STORY_REVIEWS = [
  { name: 'Camille R.',  service: 'Porcelain Veneers',  date: 'March 2026',     stars: 5,
    body: 'Three appointments. No discomfort. My smile looks like mine — only the version I had at twenty-five.' },
  { name: 'Olivier M.',  service: 'Composite Bonding',  date: 'February 2026',  stars: 5,
    body: 'I had been told elsewhere I needed eight crowns. Dr. Aubry restored everything with bonding in two visits. Honest, gentle, and a third of the price.' },
  { name: 'Salomé B.',   service: 'Invisalign®',         date: 'February 2026',  stars: 5,
    body: 'Eleven months. Dr. Lacroix is exacting in the best way — she predicted the finish week, and we landed on it. Quiet, professional, exact.' },
  { name: 'Léa T.',      service: 'Whitening',           date: 'January 2026',   stars: 4,
    body: 'Four shades whiter in a single afternoon. The take-home trays kept it consistent. Knocked off a star for the wait — they are very booked.' },
  { name: 'Henri V.',    service: 'Porcelain Veneers',   date: 'December 2025',  stars: 5,
    body: 'Forty years of being self-conscious about my front teeth, undone in six weeks. Ms. Lefèvre\u2019s ceramics are art.' },
  { name: 'Anaïs D.',    service: 'Bonding + Whitening', date: 'November 2025',  stars: 5,
    body: 'The studio feels like a small gallery. Tea in real cups, Brian Eno on the stereo, and the kindest staff on Madison.' },
];

const STORY_BA = [
  { id: 'sba1', title: 'Front four, refined',     service: 'Veneers',    note: '4 e.max · 14 days' },
  { id: 'sba2', title: 'Bright, but warm',        service: 'Whitening',  note: 'One afternoon' },
  { id: 'sba3', title: 'Crowding, quietly fixed', service: 'Invisalign', note: '11 months' },
  { id: 'sba4', title: 'Closing a gap',           service: 'Bonding',    note: 'Two visits' },
];

function PatientStories({ compact = false }) {
  const t = useTheme();
  const [featured, setFeatured] = React.useState(PATIENT_VIDEOS[0]);
  const [playing, setPlaying] = React.useState(false);
  const [reviewFilter, setReviewFilter] = React.useState('All');

  React.useEffect(() => { setPlaying(false); }, [featured]);

  const services = ['All', ...Array.from(new Set(STORY_REVIEWS.map((r) => r.service)))];
  const reviews = reviewFilter === 'All' ? STORY_REVIEWS : STORY_REVIEWS.filter((r) => r.service === reviewFilter);

  return (
    <div>
      {/* ── Page hero ───────────────────────────────────────────────────── */}
      <section style={{
        padding: compact ? '28px 20px 18px' : '88px clamp(24px, 4vw, 72px) 36px',
      }}>
        <Eyebrow>Helping Patients · 03 / 03</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: compact ? 'clamp(40px, 12vw, 60px)' : 'clamp(56px, 7vw, 96px)',
          lineHeight: 0.96, letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          Real patients.<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>Real outcomes.</span>
        </h1>
        <p style={{
          margin: compact ? '18px 0 0' : '22px 0 0', color: t.sub,
          fontSize: compact ? 15 : 17, lineHeight: 1.55, maxWidth: 620, textWrap: 'pretty',
        }}>
          Six hundred and eighty quiet recommendations. We asked twelve of them to
          sit down and talk on camera, unscripted, about what it was actually like.
        </p>

        {/* Aggregate strip */}
        <div style={{
          marginTop: compact ? 28 : 40,
          display: 'grid',
          gridTemplateColumns: compact ? '1fr 1fr' : 'repeat(4, 1fr)',
          gap: 1, background: t.rule, border: `1px solid ${t.rule}`, borderRadius: 4, overflow: 'hidden',
        }}>
          {[
            ['4.9',  'aggregate rating'],
            ['680',  'verified reviews'],
            ['12',   'patient films'],
            ['98%',  'would refer a friend'],
          ].map(([k, v]) => (
            <div key={k} style={{
              background: t.bg, padding: compact ? '20px 16px' : '28px 22px',
              display: 'flex', flexDirection: 'column', gap: 6,
            }}>
              <div style={{
                fontFamily: t.display, fontSize: compact ? 28 : 44, color: t.accent.bg,
                letterSpacing: '-0.02em', lineHeight: 1,
              }}>{k}</div>
              <div style={{
                fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub,
              }}>{v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured video player ───────────────────────────────────────── */}
      <section style={{
        padding: compact ? '24px 20px 12px' : '32px clamp(24px, 4vw, 72px) 24px',
      }}>
        <SectionHead
          eyebrow="On camera"
          title="Twelve patients, in their own words."
          accentWord="own words."
        />

        <div style={{
          marginTop: compact ? 24 : 36,
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : '1.6fr 1fr',
          gap: compact ? 18 : 32,
          alignItems: 'start',
        }}>
          {/* Player */}
          <div>
            <div style={{
              position: 'relative', aspectRatio: '16 / 10', borderRadius: 4, overflow: 'hidden',
              background: t.ink, border: `1px solid ${t.rule}`,
            }}>
              {/* Subtly-striped placeholder for the video */}
              <div style={{
                position: 'absolute', inset: 0,
                background: `repeating-linear-gradient(135deg, ${t.accent.bg} 0 16px, ${t.ink}cc 16px 32px)`,
                opacity: 0.85,
              }} />
              <image-slot
                id={`video-${featured.id}`}
                placeholder={`${featured.name} · ${featured.duration}`}
                style={{ position: 'absolute', inset: 0, background: 'transparent', border: 'none' }}
              ></image-slot>

              {/* Play / pause overlay */}
              <button onClick={() => setPlaying(!playing)} style={{
                position: 'absolute', inset: 0, background: playing ? 'transparent' : 'rgba(26,20,22,0.32)',
                border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center',
                transition: 'background .15s',
              }}>
                <div style={{
                  width: compact ? 72 : 96, height: compact ? 72 : 96, borderRadius: '50%',
                  background: t.bg, color: t.accent.bg,
                  display: 'grid', placeItems: 'center',
                  fontFamily: t.display, fontSize: compact ? 28 : 38,
                  boxShadow: '0 18px 48px rgba(0,0,0,0.32)',
                  opacity: playing ? 0 : 1, transition: 'opacity .2s',
                  paddingLeft: 6,
                }}>{playing ? '❚❚' : '▶'}</div>
              </button>

              {/* Footer overlay */}
              <div style={{
                position: 'absolute', left: 0, right: 0, bottom: 0,
                padding: compact ? '16px 18px' : '22px 26px',
                background: 'linear-gradient(transparent, rgba(26,20,22,0.78))',
                color: t.bg, display: 'flex', justifyContent: 'space-between',
                alignItems: 'flex-end', gap: 14,
              }}>
                <div>
                  <div style={{
                    fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
                    color: t.gold, marginBottom: 6,
                  }}>{featured.service} · age {featured.age}</div>
                  <div style={{
                    fontFamily: t.display, fontSize: compact ? 19 : 24, lineHeight: 1.2,
                    letterSpacing: '-0.005em', textWrap: 'balance', maxWidth: 520,
                  }}>{featured.headline}</div>
                </div>
                <div style={{
                  fontFamily: t.mono, fontSize: 11, color: 'rgba(244,235,221,0.78)',
                  whiteSpace: 'nowrap',
                }}>{featured.duration}</div>
              </div>
            </div>

            {/* Caption */}
            <p style={{
              margin: '18px 0 0', color: t.sub, fontSize: compact ? 14 : 15,
              lineHeight: 1.6, textWrap: 'pretty', maxWidth: 640,
            }}>{featured.body}</p>
          </div>

          {/* Story list */}
          <div style={{
            display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <div style={{
              fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase',
              color: t.gold, marginBottom: 4,
            }}>More films</div>
            {PATIENT_VIDEOS.map((v) => {
              const active = featured.id === v.id;
              return (
                <button key={v.id} onClick={() => setFeatured(v)} style={{
                  textAlign: 'left', cursor: 'pointer',
                  background: active ? t.accent.bg : t.card,
                  color: active ? t.accent.fg : t.ink,
                  border: `1px solid ${active ? t.accent.bg : t.rule}`,
                  borderRadius: 3, padding: compact ? '14px 14px' : '16px 18px',
                  display: 'grid', gridTemplateColumns: '64px 1fr auto', gap: 14,
                  alignItems: 'center',
                }}>
                  {/* Thumb */}
                  <div style={{
                    width: 64, height: 48, borderRadius: 3, overflow: 'hidden',
                    position: 'relative', background: t.ink, flexShrink: 0,
                  }}>
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: active
                        ? `repeating-linear-gradient(135deg, ${t.gold}aa 0 8px, ${t.accent.bg} 8px 16px)`
                        : `repeating-linear-gradient(135deg, ${t.accent.soft} 0 8px, transparent 8px 16px), ${t.goldSoft}`,
                    }} />
                    <span style={{
                      position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
                      color: active ? t.accent.fg : t.accent.bg,
                      fontFamily: t.display, fontSize: 16, paddingLeft: 3,
                    }}>▶</span>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontFamily: t.display, fontSize: compact ? 17 : 19,
                      letterSpacing: '-0.005em', lineHeight: 1.15,
                      color: active ? t.accent.fg : t.ink,
                    }}>{v.name}</div>
                    <div style={{
                      marginTop: 4, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase',
                      color: active ? 'rgba(244,235,221,0.78)' : t.sub,
                    }}>{v.service}</div>
                  </div>
                  <span style={{
                    fontFamily: t.mono, fontSize: 11,
                    color: active ? t.gold : t.mute,
                    whiteSpace: 'nowrap',
                  }}>{v.duration}</span>
                </button>
              );
            })}

            <button style={{
              marginTop: 6, textAlign: 'left', cursor: 'pointer', background: 'transparent',
              border: `1px dashed ${t.rule}`, borderRadius: 3,
              padding: compact ? '14px 14px' : '16px 18px',
              fontFamily: t.body, fontSize: 10.5, letterSpacing: '0.22em',
              textTransform: 'uppercase', color: t.sub, fontWeight: 500,
            }}>+ Eight more films →</button>
          </div>
        </div>
      </section>

      {/* ── Before / After gallery (subset) ──────────────────────────────── */}
      <section style={{
        padding: compact ? '36px 20px 12px' : '72px clamp(24px, 4vw, 72px) 24px',
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: compact ? 'flex-start' : 'flex-end',
          flexDirection: compact ? 'column' : 'row',
          gap: 18, marginBottom: compact ? 22 : 32,
        }}>
          <SectionHead
            eyebrow="Photographs · honest, never retouched"
            title="Drag to see the change."
            accentWord="the change."
          />
          <a href="#/gallery" style={{
            color: t.accent.bg, textDecoration: 'none', fontSize: 10.5, letterSpacing: '0.22em',
            textTransform: 'uppercase', fontWeight: 500, whiteSpace: 'nowrap',
          }}>View full gallery →</a>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(4, 1fr)',
          gap: compact ? 22 : 20,
        }}>
          {STORY_BA.map((c) => (
            <div key={c.id}>
              <BeforeAfter id={c.id} />
              <div style={{ marginTop: 12 }}>
                <div style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.gold,
                }}>{c.service}</div>
                <div style={{
                  fontFamily: t.display, fontSize: compact ? 20 : 19, color: t.ink,
                  marginTop: 6, lineHeight: 1.2, letterSpacing: '-0.005em',
                }}>{c.title}</div>
                <div style={{ marginTop: 6, fontSize: 12, color: t.sub }}>{c.note}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Written reviews ─────────────────────────────────────────────── */}
      <section style={{
        padding: compact ? '36px 20px 12px' : '72px clamp(24px, 4vw, 72px) 24px',
      }}>
        <SectionHead
          eyebrow="In writing"
          title="Six hundred and eighty quiet recommendations."
          accentWord="recommendations."
          lede="Verified on Google and Zocdoc. Filter by treatment to read what your specific case sounded like, in their words."
        />

        {/* Filters */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: compact ? 22 : 32 }}>
          {services.map((s) => (
            <button key={s} onClick={() => setReviewFilter(s)} style={{
              padding: compact ? '10px 14px' : '12px 18px', borderRadius: 999,
              border: `1px solid ${reviewFilter === s ? t.accent.bg : t.rule}`,
              background: reviewFilter === s ? t.accent.bg : 'transparent',
              color: reviewFilter === s ? t.accent.fg : t.ink,
              fontFamily: t.body, fontSize: compact ? 10.5 : 11, letterSpacing: '0.18em',
              textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
            }}>{s}</button>
          ))}
        </div>

        <div style={{
          marginTop: compact ? 24 : 32,
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(2, 1fr)',
          gap: compact ? 14 : 18,
        }}>
          {reviews.map((r) => (
            <div key={r.name + r.date} style={{
              background: t.card, border: `1px solid ${t.rule}`,
              borderRadius: 4, padding: compact ? 22 : 28,
              display: 'flex', flexDirection: 'column', gap: 14,
            }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <Stars count={r.stars} size={13} />
                <span style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub,
                }}>{r.date}</span>
              </div>
              <p style={{
                margin: 0, fontFamily: t.display, fontStyle: 'italic',
                fontSize: compact ? 17 : 19, color: t.ink, lineHeight: 1.4, textWrap: 'pretty',
              }}>&ldquo;{r.body}&rdquo;</p>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                paddingTop: 12, borderTop: `1px solid ${t.rule}`,
              }}>
                <span style={{ fontFamily: t.body, fontSize: 12, color: t.ink, fontWeight: 500 }}>
                  {r.name}
                </span>
                <span style={{
                  fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.gold,
                }}>{r.service}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Capture row */}
        <div style={{
          marginTop: compact ? 28 : 40,
          padding: compact ? 22 : 28,
          background: t.card, border: `1px dashed ${t.accent.soft}`, borderRadius: 4,
          display: compact ? 'flex' : 'grid',
          flexDirection: compact ? 'column' : undefined,
          gridTemplateColumns: compact ? undefined : '1.4fr 1fr',
          gap: compact ? 14 : 24, alignItems: 'center',
        }}>
          <div>
            <Eyebrow>For patients</Eyebrow>
            <div style={{
              marginTop: 12, fontFamily: t.display, fontSize: compact ? 22 : 26, color: t.ink,
              lineHeight: 1.2, letterSpacing: '-0.01em',
            }}>
              Already a patient? <span style={{ fontStyle: 'italic', color: t.accent.bg }}>Tell us how it went.</span>
            </div>
            <p style={{ margin: '10px 0 0', color: t.sub, fontSize: 14, lineHeight: 1.55 }}>
              We capture reviews automatically two weeks after your final appointment — feel free to send it sooner.
            </p>
          </div>
          <MLButton variant="primary" full={compact} as="a" href="https://www.google.com" target="_blank">Leave a review →</MLButton>
        </div>
      </section>

      {/* ── Closing CTA ─────────────────────────────────────────────────── */}
      <section style={{
        padding: compact ? '48px 20px 64px' : '96px clamp(24px, 4vw, 72px) 120px',
      }}>
        <div style={{
          background: t.accent.bg, color: t.accent.fg, borderRadius: 4,
          padding: compact ? 28 : '56px 48px',
          display: compact ? 'flex' : 'grid',
          flexDirection: compact ? 'column' : undefined,
          gridTemplateColumns: compact ? undefined : '1.5fr 1fr',
          gap: compact ? 18 : 32, alignItems: 'center',
        }}>
          <div>
            <div style={{
              fontSize: 10.5, letterSpacing: '0.26em', textTransform: 'uppercase',
              color: 'rgba(244,235,221,0.7)', marginBottom: 16,
            }}>Yours next</div>
            <h3 style={{
              fontFamily: t.display, fontWeight: 400, margin: 0,
              fontSize: compact ? 28 : 44, lineHeight: 1.08,
              color: t.accent.fg, letterSpacing: '-0.015em', textWrap: 'balance',
            }}>
              Bring your own story.<br />
              <span style={{ fontStyle: 'italic', color: t.gold }}>Forty-five minutes.</span>
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <MLButton variant="inverse" size="lg" full as="a" href="#/contact">Book Smile Design · $240</MLButton>
            <MLButton full as="a" href="#/plan" style={{
              background: 'transparent', color: t.gold, border: '1px solid rgba(201,166,100,0.40)',
            }}>Plan your treatment →</MLButton>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { PatientStories, PATIENT_VIDEOS, STORY_REVIEWS, STORY_BA });
