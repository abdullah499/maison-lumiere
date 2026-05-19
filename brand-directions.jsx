// 4 brand directions for a luxury cosmetic dentistry website.
// Each artboard is a single "brand identity slide": mark + wordmark + tagline
// + palette + type pairing + a button styled in the brand voice.

const BRANDS = [
  {
    id: 'maison-lumiere',
    no: '01',
    name: 'MAISON LUMIÈRE',
    monogram: 'M\u2009L',
    tagline: 'Couture cosmetic dentistry',
    moodTags: ['Heirloom', 'Atelier', 'Couture'],
    bg: '#F4EBDD',
    ink: '#1A1416',
    sub: 'rgba(26,20,22,0.62)',
    rule: 'rgba(26,20,22,0.18)',
    swatches: [
      { hex: '#5C1F2A', name: 'Bordeaux' },
      { hex: '#C9A664', name: 'Champagne' },
      { hex: '#F4EBDD', name: 'Pearl' },
      { hex: '#1A1416', name: 'Ink' },
    ],
    display: 'Cormorant Garamond',
    body: 'Hanken Grotesk',
    typeNote: 'High-contrast serif paired with humanist sans',
    button: { bg: '#5C1F2A', fg: '#F4EBDD', label: 'Book a consultation', shape: 'pill' },
    markStyle: 'monogram-stamp',
  },
  {
    id: 'verdure',
    no: '02',
    name: 'VERDURE',
    monogram: 'V',
    tagline: 'Botanical dental atelier',
    moodTags: ['Apothecary', 'Botanical', 'Quiet'],
    bg: '#ECE4D2',
    ink: '#1F2A20',
    sub: 'rgba(31,42,32,0.62)',
    rule: 'rgba(31,42,32,0.18)',
    swatches: [
      { hex: '#1F3D2B', name: 'Forest' },
      { hex: '#B5894A', name: 'Brass' },
      { hex: '#ECE4D2', name: 'Cream' },
      { hex: '#2D4634', name: 'Moss' },
    ],
    display: 'Italiana',
    body: 'Manrope',
    typeNote: 'Engraved display caps over a calm geometric sans',
    button: { bg: '#1F3D2B', fg: '#ECE4D2', label: 'Reserve a visit', shape: 'rect' },
    markStyle: 'diamond-leaf',
  },
  {
    id: 'aurele',
    no: '03',
    name: 'AURÉLE',
    monogram: 'A',
    tagline: 'Editorial smile design',
    moodTags: ['Editorial', 'Magnetic', 'Nocturne'],
    bg: '#14182E',
    ink: '#E8DFD3',
    sub: 'rgba(232,223,211,0.66)',
    rule: 'rgba(232,223,211,0.22)',
    swatches: [
      { hex: '#14182E', name: 'Midnight' },
      { hex: '#C08470', name: 'Rose Gold' },
      { hex: '#E8DFD3', name: 'Bone' },
      { hex: '#E2B8AA', name: 'Blush' },
    ],
    display: 'Bodoni Moda',
    body: 'Outfit',
    typeNote: 'Fashion-house Didone paired with crisp neo-grotesque',
    button: { bg: '#C08470', fg: '#14182E', label: 'Begin your consultation', shape: 'pill' },
    markStyle: 'ring',
  },
  {
    id: 'lustre',
    no: '04',
    name: 'LUSTRE',
    monogram: 'L',
    tagline: 'The art of the smile',
    moodTags: ['Sun-soaked', 'Soft', 'Warm Luxe'],
    bg: '#EFE3D2',
    ink: '#3B1F12',
    sub: 'rgba(59,31,18,0.6)',
    rule: 'rgba(59,31,18,0.18)',
    swatches: [
      { hex: '#B5563A', name: 'Terracotta' },
      { hex: '#E8C5B0', name: 'Blush' },
      { hex: '#EFE3D2', name: 'Sand' },
      { hex: '#6B3A2A', name: 'Clay' },
    ],
    display: 'Marcellus',
    body: 'DM Sans',
    typeNote: 'Roman-capital serif resting on a friendly geometric sans',
    button: { bg: '#B5563A', fg: '#EFE3D2', label: 'Book your visit', shape: 'rect' },
    markStyle: 'arch',
  },
];

// ─── Logo marks — simple geometric primitives only ────────────────────
function LogoMark({ brand }) {
  const { markStyle, swatches, ink, bg } = brand;
  const accent = swatches[0].hex;
  const gold = swatches[1].hex;

  if (markStyle === 'monogram-stamp') {
    return (
      <div style={{
        width: 132, height: 132, borderRadius: '50%',
        border: `1.5px solid ${accent}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', inset: 8, borderRadius: '50%',
          border: `0.5px solid ${gold}`,
        }} />
        <div style={{
          fontFamily: '"Cormorant Garamond", serif', fontWeight: 500,
          fontSize: 64, color: accent, letterSpacing: '-0.04em',
          lineHeight: 1, paddingBottom: 4,
        }}>{brand.monogram}</div>
      </div>
    );
  }

  if (markStyle === 'diamond-leaf') {
    return (
      <div style={{ width: 132, height: 132, display: 'grid', placeItems: 'center', position: 'relative' }}>
        <div style={{
          width: 76, height: 76, transform: 'rotate(45deg)',
          border: `1.5px solid ${accent}`,
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', inset: 10,
            border: `0.5px solid ${gold}`,
          }} />
        </div>
        <div style={{
          position: 'absolute', width: 1, height: 38, background: accent,
          top: -2,
        }} />
      </div>
    );
  }

  if (markStyle === 'ring') {
    return (
      <div style={{ width: 132, height: 132, display: 'grid', placeItems: 'center', position: 'relative' }}>
        <div style={{
          width: 108, height: 108, borderRadius: '50%',
          border: `1px solid ${gold}`,
        }} />
        <div style={{
          position: 'absolute', width: 7, height: 7, borderRadius: '50%',
          background: gold, top: 8,
        }} />
        <div style={{
          position: 'absolute', fontFamily: '"Bodoni Moda", serif',
          fontStyle: 'italic', fontSize: 44, color: ink, lineHeight: 1,
          letterSpacing: '-0.02em', paddingTop: 4,
        }}>æ</div>
      </div>
    );
  }

  if (markStyle === 'arch') {
    return (
      <div style={{ width: 132, height: 132, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: 120, height: 70 }}>
          <div style={{
            position: 'absolute', inset: 0,
            borderTopLeftRadius: 120, borderTopRightRadius: 120,
            border: `1.5px solid ${accent}`,
            borderBottom: 'none',
          }} />
          <div style={{
            position: 'absolute', left: 10, right: 10, top: 10, bottom: 0,
            borderTopLeftRadius: 110, borderTopRightRadius: 110,
            border: `0.5px solid ${gold}`,
            borderBottom: 'none',
          }} />
          <div style={{
            position: 'absolute', left: '50%', top: 8, transform: 'translateX(-50%)',
            width: 6, height: 6, borderRadius: '50%', background: accent,
          }} />
        </div>
      </div>
    );
  }
  return null;
}

function Swatch({ hex, name, ink, isLight }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
      <div style={{
        height: 76, background: hex, borderRadius: 2,
        boxShadow: isLight ? `inset 0 0 0 1px ${ink}14` : 'none',
      }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{
          fontFamily: '"Hanken Grotesk", sans-serif', fontSize: 11,
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: ink, fontWeight: 500,
        }}>{name}</div>
        <div style={{
          fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
          fontSize: 11, color: ink, opacity: 0.6,
        }}>{hex}</div>
      </div>
    </div>
  );
}

function BrandSlide({ brand }) {
  const { bg, ink, sub, rule, display, body, button } = brand;
  const isLightPalette = brand.id !== 'aurele';

  return (
    <div style={{
      width: '100%', height: '100%', background: bg, color: ink,
      fontFamily: `"${body}", sans-serif`,
      padding: '56px 64px', display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Top strip — number + mood tags */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
        color: sub, fontWeight: 500,
      }}>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <span style={{
            fontFamily: `"${display}", serif`, fontSize: 14,
            fontStyle: brand.id === 'aurele' ? 'italic' : 'normal',
            letterSpacing: '0.08em', color: ink, opacity: 0.85,
          }}>{brand.no}</span>
          <span style={{ width: 18, height: 1, background: rule }} />
          <span>Direction · {brand.id.replace('-', ' ')}</span>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          {brand.moodTags.map((t, i) => (
            <React.Fragment key={t}>
              {i > 0 && <span style={{ opacity: 0.4 }}>·</span>}
              <span>{t}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Hero — logo + wordmark + tagline */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 28,
        paddingTop: 8,
      }}>
        <LogoMark brand={brand} />
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{
            fontFamily: `"${display}", serif`,
            fontSize: 64, lineHeight: 1, color: ink,
            letterSpacing: brand.id === 'verdure' ? '0.32em' : '0.06em',
            fontWeight: brand.id === 'aurele' ? 500 : 400,
            paddingLeft: brand.id === 'verdure' ? '0.32em' : 0,
          }}>{brand.name}</div>
          <div style={{
            fontFamily: `"${display}", serif`,
            fontStyle: 'italic', fontSize: 22, color: sub,
            letterSpacing: '0.02em',
          }}>— {brand.tagline} —</div>
        </div>

        {/* The CTA */}
        <div style={{ marginTop: 12 }}>
          <button style={{
            background: button.bg, color: button.fg,
            border: 'none', cursor: 'pointer',
            padding: '14px 32px',
            borderRadius: button.shape === 'pill' ? 999 : 2,
            fontFamily: `"${body}", sans-serif`,
            fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase',
            fontWeight: 500,
          }}>{button.label}</button>
        </div>
      </div>

      {/* Hairline */}
      <div style={{ height: 1, background: rule, margin: '32px 0 24px' }} />

      {/* Footer — palette + type meta */}
      <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
        <div style={{ flex: 1.6, display: 'flex', gap: 14 }}>
          {brand.swatches.map((s) => (
            <Swatch key={s.hex} hex={s.hex} name={s.name} ink={ink} isLight={isLightPalette && s.hex.toLowerCase() === bg.toLowerCase()} />
          ))}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 4 }}>
          <div style={{
            fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
            color: sub, fontWeight: 500,
          }}>Typography</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
            <span style={{
              fontFamily: `"${display}", serif`, fontSize: 26,
              fontStyle: brand.id === 'aurele' ? 'italic' : 'normal',
              color: ink, letterSpacing: '-0.005em',
            }}>{display}</span>
            <span style={{ color: sub, fontSize: 14 }}>/</span>
            <span style={{
              fontFamily: `"${body}", sans-serif`, fontSize: 16,
              color: ink, letterSpacing: '0.01em', fontWeight: 500,
            }}>{body}</span>
          </div>
          <div style={{ fontSize: 12, lineHeight: 1.5, color: sub, maxWidth: 340 }}>
            {brand.typeNote}.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── In-context hero mockups — only for the two finalists ──────────────
function HeroMockup({ brand }) {
  const { bg, ink, sub, rule, display, body, swatches } = brand;
  const accent = swatches[0].hex;
  const gold = swatches[1].hex;
  const isBordeaux = brand.id === 'maison-lumiere';

  return (
    <div style={{
      width: '100%', height: '100%', background: bg, color: ink,
      fontFamily: `"${body}", sans-serif`, display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Nav */}
      <div style={{
        padding: '24px 56px', display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', borderBottom: `1px solid ${rule}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            border: `1px solid ${accent}`, display: 'grid', placeItems: 'center',
            fontFamily: `"${display}", serif`, fontSize: 14, color: accent,
            paddingBottom: 2,
          }}>{brand.monogram.replace('\u2009', '')}</div>
          <div style={{
            fontFamily: `"${display}", serif`, fontSize: 16,
            letterSpacing: '0.22em', color: ink,
          }}>{brand.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 36, fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: sub }}>
          <span>Services</span><span>The Studio</span><span>Journal</span><span>Insurance</span><span>Contact</span>
        </div>
        <div style={{
          padding: '10px 22px', borderRadius: 999, background: accent, color: bg,
          fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
        }}>Book consultation</div>
      </div>

      {/* Hero */}
      <div style={{
        flex: 1, display: 'grid', gridTemplateColumns: '1.05fr 1fr',
        gap: 48, padding: '56px 56px 32px',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: sub }}>
            <span style={{ width: 24, height: 1, background: rule }} />
            <span>Est. 2018 · By appointment</span>
          </div>
          <h1 style={{
            fontFamily: `"${display}", serif`,
            fontSize: 88, lineHeight: 0.98, letterSpacing: '-0.015em',
            margin: 0, color: ink, fontWeight: isBordeaux ? 500 : 400,
          }}>
            A smile,<br />
            <span style={{ fontStyle: 'italic', color: accent }}>quietly</span> remade.
          </h1>
          <p style={{
            fontSize: 17, lineHeight: 1.55, color: sub, maxWidth: 460, margin: 0,
          }}>
            Veneers, whitening, and aligners performed by board-certified
            cosmetic dentists. Same-day digital impressions, hand-finished
            ceramics, results that look like you — only rested.
          </p>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', paddingTop: 4 }}>
            <button style={{
              background: accent, color: bg, border: 'none', cursor: 'pointer',
              padding: '16px 32px', borderRadius: isBordeaux ? 999 : 2,
              fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase',
              fontFamily: `"${body}", sans-serif`, fontWeight: 500,
            }}>Book a consultation</button>
            <button style={{
              background: 'transparent', color: ink,
              border: `1px solid ${rule}`, cursor: 'pointer',
              padding: '16px 28px', borderRadius: isBordeaux ? 999 : 2,
              fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase',
              fontFamily: `"${body}", sans-serif`,
            }}>See the work →</button>
          </div>
          <div style={{ display: 'flex', gap: 28, paddingTop: 14, borderTop: `1px solid ${rule}`, marginTop: 12 }}>
            {[['12 yrs', 'in practice'], ['4,200+', 'smiles delivered'], ['4.9★', '· 680 reviews']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: `"${display}", serif`, fontSize: 24, color: ink, lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: sub, marginTop: 6 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: image placeholder + floating insurance card */}
        <div style={{ position: 'relative', display: 'flex' }}>
          <div style={{
            flex: 1, borderRadius: isBordeaux ? 4 : 2,
            background: `repeating-linear-gradient(135deg, ${accent}14 0 12px, transparent 12px 24px), ${gold}1c`,
            border: `1px solid ${rule}`,
            display: 'flex', alignItems: 'flex-end', padding: 24,
          }}>
            <div style={{
              fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
              fontSize: 11, color: sub, letterSpacing: '0.06em',
            }}>[ portrait · patient smile, natural light ]</div>
          </div>
          {/* Floating insurance card */}
          <div style={{
            position: 'absolute', right: -8, bottom: 18, width: 240,
            background: bg, border: `1px solid ${rule}`, borderRadius: isBordeaux ? 8 : 2,
            padding: 18, boxShadow: `0 18px 40px ${accent}22`,
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: sub }}>Insurance check</div>
            <div style={{ fontFamily: `"${display}", serif`, fontSize: 18, color: ink, lineHeight: 1.2 }}>
              Verify your coverage in 30 seconds.
            </div>
            <div style={{
              height: 32, borderRadius: 999, background: `${ink}0a`, border: `1px solid ${rule}`,
              display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 11, color: sub,
            }}>Member ID or carrier…</div>
            <div style={{
              padding: '8px 14px', background: accent, color: bg, borderRadius: 999,
              fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
              textAlign: 'center', alignSelf: 'flex-start',
            }}>Check coverage</div>
          </div>
        </div>
      </div>

      {/* Bottom strip — services */}
      <div style={{
        padding: '20px 56px', borderTop: `1px solid ${rule}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: sub,
      }}>
        <span style={{ color: ink }}>Our services</span>
        <span>Porcelain veneers</span>
        <span>Whitening</span>
        <span>Invisalign</span>
        <span>Bonding</span>
        <span>Smile design</span>
        <span style={{ color: accent }}>All →</span>
      </div>
    </div>
  );
}

function BrandCanvas() {
  const finalists = BRANDS.filter((b) => b.id === 'maison-lumiere' || b.id === 'lustre');
  return (
    <DesignCanvas>
      <DCSection
        id="finalists"
        title="In context — your two finalists, as a real homepage hero"
        subtitle="Same content in each. Pick the one that feels right and we'll build out the rest of the site."
      >
        {finalists.map((b) => (
          <DCArtboard key={`hero-${b.id}`} id={`hero-${b.id}`} label={`${b.no} · ${b.name} — Hero`} width={1440} height={900}>
            <HeroMockup brand={b} />
          </DCArtboard>
        ))}
      </DCSection>
      <DCSection
        id="brand-directions"
        title="All four brand directions"
        subtitle="Original identity slides — color, type, mark, mood."
      >
        {BRANDS.map((b) => (
          <DCArtboard key={b.id} id={b.id} label={`${b.no} · ${b.name}`} width={1200} height={780}>
            <BrandSlide brand={b} />
          </DCArtboard>
        ))}
      </DCSection>
    </DesignCanvas>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<BrandCanvas />);
