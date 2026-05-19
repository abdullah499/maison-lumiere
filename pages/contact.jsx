import React from 'react';
import { Eyebrow, FAQItem, SectionHead } from '../components.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Contact page (booking, directions, FAQ).

function Contact() {
  const t = useTheme();

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '28px 20px 24px' }}>
        <Eyebrow>Contact</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: 'clamp(46px, 13vw, 64px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          Begin with<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>a quiet hello.</span>
        </h1>
        <p style={{ margin: '20px 0 0', color: t.sub, fontSize: 15.5, lineHeight: 1.55, textWrap: 'pretty' }}>
          Leave us a note and a number. We&rsquo;ll reply by SMS within the working day to confirm a consultation.
        </p>
      </section>

      {/* Booking form — JotForm placeholder */}
      <section style={{ padding: '8px 20px 0' }}>
        <div style={{
          background: t.card, border: `1px dashed ${t.rule}`,
          borderRadius: 4, padding: 24,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingBottom: 14, borderBottom: `1px solid ${t.rule}`,
          }}>
            <div style={{
              fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase',
              color: t.gold,
            }}>Request a consultation</div>
            <div style={{
              padding: '4px 10px', borderRadius: 999,
              border: `1px solid ${t.gold}`, color: t.gold,
              fontSize: 9, letterSpacing: '0.20em', textTransform: 'uppercase', fontWeight: 500,
            }}>● HIPAA · NY DOH</div>
          </div>

          <div style={{
            marginTop: 24, padding: '36px 18px',
            background: t.bg, border: `1px dashed ${t.rule}`, borderRadius: 3,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              border: `1px solid ${t.accent.soft}`, display: 'grid', placeItems: 'center',
              color: t.accent.bg, fontFamily: t.display, fontSize: 22,
            }}>◳</div>
            <div style={{
              fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
              fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: t.sub,
            }}>{`{{ JotForm · HIPAA-compliant intake }}`}</div>
            <div style={{
              fontFamily: t.display, fontSize: 22, color: t.ink, lineHeight: 1.2,
              letterSpacing: '-0.005em', textWrap: 'balance', maxWidth: 280,
            }}>
              The embedded form lives <span style={{ fontStyle: 'italic', color: t.accent.bg }}>here.</span>
            </div>
            <div style={{
              fontSize: 12.5, color: t.sub, lineHeight: 1.55, maxWidth: 300, textWrap: 'pretty',
            }}>
              Drop the JotForm embed snippet into this block. Submissions route to
              <span style={{ color: t.gold }}> care@maisonlumiere.com</span> with full
              HIPAA business-associate logging.
            </div>
          </div>

          <div style={{
            marginTop: 14, fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase',
            color: t.mute, fontFamily: t.body, display: 'flex', justifyContent: 'space-between',
          }}>
            <span>Form ID · 2026-ML-INTAKE</span>
            <span>v1.0</span>
          </div>
        </div>
      </section>

      {/* Direct contact strip */}
      <section style={{ padding: '36px 20px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {[
            { label: 'Phone',     value: '(212) 477-0600',            href: 'tel:+12124770600' },
            { label: 'Email',     value: 'care@maisonlumiere.com',     href: 'mailto:care@maisonlumiere.com' },
            { label: 'WhatsApp',  value: '+1 (917) 555-0142',          href: 'https://wa.me/19175550142' },
            { label: 'Zocdoc',    value: 'Book online →',              href: 'https://www.zocdoc.com' },
          ].map((c) => (
            <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined} style={{
              padding: 16, background: t.card, border: `1px solid ${t.rule}`,
              borderRadius: 3, textDecoration: 'none', color: t.ink,
              display: 'flex', flexDirection: 'column', gap: 6,
            }}>
              <span style={{ fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase', color: t.sub }}>{c.label}</span>
              <span style={{ fontFamily: t.display, fontSize: 15, color: t.accent.bg, lineHeight: 1.25, textWrap: 'pretty' }}>{c.value}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Directions / Map */}
      <section style={{ padding: '48px 20px 0' }}>
        <SectionHead
          eyebrow="Find us"
          title="A short walk from the 6 train."
          accentWord="short walk"
        />

        {/* Map placeholder */}
        <div style={{
          marginTop: 22, position: 'relative', width: '100%', aspectRatio: '4 / 3',
          background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4, overflow: 'hidden',
        }}>
          {/* Stylised faux street grid */}
          <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} viewBox="0 0 400 300" preserveAspectRatio="none">
            <rect width="400" height="300" fill={t.card} />
            <g stroke={t.rule} strokeWidth="1" fill="none">
              <path d="M0 60 L400 80" />
              <path d="M0 120 L400 140" />
              <path d="M0 180 L400 200" />
              <path d="M0 240 L400 250" />
              <path d="M80 0 L60 300" />
              <path d="M160 0 L150 300" />
              <path d="M260 0 L260 300" />
              <path d="M340 0 L350 300" />
            </g>
            <g stroke={t.gold} strokeWidth="2" fill="none">
              <path d="M60 120 L260 140 L260 200" />
            </g>
            <circle cx="260" cy="140" r="9" fill={t.accent.bg} />
            <circle cx="260" cy="140" r="3" fill={t.gold} />
          </svg>
          <div style={{
            position: 'absolute', left: 14, top: 14,
            padding: '6px 12px', background: t.bg, border: `1px solid ${t.rule}`,
            borderRadius: 999, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub,
          }}>Madison Ave · Upper East Side</div>
          <div style={{
            position: 'absolute', right: 14, bottom: 14,
            background: t.accent.bg, color: t.accent.fg, padding: '10px 16px',
            borderRadius: 999, fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase',
            fontWeight: 500,
          }}>One-click directions →</div>
        </div>

        {/* Address + actions */}
        <div style={{
          marginTop: 16, background: t.card, border: `1px solid ${t.rule}`,
          borderRadius: 4, padding: 18,
        }}>
          <div style={{ fontFamily: t.display, fontSize: 22, color: t.ink, lineHeight: 1.2 }}>
            127 Madison Avenue<br />Suite 04 · New York, NY 10075
          </div>
          <div style={{
            marginTop: 12, fontSize: 12, color: t.sub, lineHeight: 1.6, letterSpacing: '0.04em',
          }}>
            <div>3 min from 77 St (6 train)</div>
            <div>6 min from 86 St (4 / 5 / 6 trains)</div>
            <div>Icon Parking on Lexington · Citi Bike at the corner</div>
          </div>
          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {[
              ['Apple',      'https://maps.apple.com/?q=127+Madison+Ave,+New+York,+NY+10075'],
              ['Google',     'https://www.google.com/maps/search/?api=1&query=127+Madison+Avenue+New+York+NY+10075'],
              ['Citymapper', 'https://citymapper.com/directions?endcoord=40.7733,-73.9633&endname=Maison+Lumi%C3%A8re'],
            ].map(([m, href]) => (
              <a key={m} href={href} target="_blank" rel="noopener noreferrer" style={{
                padding: '12px 8px', borderRadius: 2, border: `1px solid ${t.rule}`,
                textAlign: 'center', textDecoration: 'none', color: t.ink,
                fontFamily: t.body, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase',
              }}>{m} →</a>
            ))}
          </div>
        </div>
      </section>

      {/* Hours */}
      <section style={{ padding: '48px 20px 0' }}>
        <SectionHead eyebrow="Hours" title="By appointment." />
        <div style={{ marginTop: 18 }}>
          {[
            ['Monday',     '9:00 AM – 6:00 PM'],
            ['Tuesday',    '9:00 AM – 6:00 PM'],
            ['Wednesday',  '9:00 AM – 7:00 PM'],
            ['Thursday',   '9:00 AM – 6:00 PM'],
            ['Friday',     '9:00 AM – 5:00 PM'],
            ['Saturday',   '10:00 AM – 2:00 PM'],
            ['Sunday',     'Closed'],
          ].map(([d, h]) => (
            <div key={d} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              padding: '12px 0', borderBottom: `1px solid ${t.rule}`,
              fontSize: 14, color: t.ink,
            }}>
              <span style={{ fontFamily: t.body, letterSpacing: '0.04em' }}>{d}</span>
              <span style={{
                fontFamily: t.display, color: h === 'Closed' ? t.mute : t.accent.bg, fontSize: 15,
                fontStyle: h === 'Closed' ? 'italic' : 'normal',
              }}>{h}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '56px 20px 64px' }}>
        <SectionHead
          eyebrow="Questions"
          title="Before your visit."
          accentWord="before"
        />
        <div style={{ marginTop: 18 }}>
          {[
            { q: 'How long is a first consultation?',  a: 'Forty-five minutes. We will review your wishes, take photographs and a digital scan, then walk you through every option open to you. $240, fully credited toward any treatment.', defaultOpen: true },
            { q: 'Do you take insurance?',             a: 'Yes — forty-two carriers in-network, including Aetna, Cigna, MetLife, Delta Dental, and UnitedHealthcare. Use our verifier to see your benefits in under a minute.' },
            { q: 'Is there parking nearby?',           a: 'No on-site parking. Icon Parking on Lexington (between 76th and 77th) is a 2-minute walk; Citi Bike dock at the corner.' },
            { q: 'Can I bring a friend?',              a: 'Of course. We have a small waiting salon with tea and Wi-Fi, and you can request a +1 in any treatment room.' },
            { q: 'What about emergencies?',            a: 'Existing patients reach our on-call dentist via the same number, 24/7. New patients should call NYU Langone Dental Emergency.' },
            { q: 'Do you offer payment plans?',        a: 'Yes — interest-free over three installments, or twelve months from $466/mo via CareCredit. Discussed on the day of treatment planning.' },
          ].map((f) => <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={f.defaultOpen} />)}
        </div>
      </section>
    </div>
  );
}

export { Contact };
