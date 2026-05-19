import React from 'react';
import { Eyebrow, MLButton, Ornament, SectionHead, Stripe } from '../components.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — About / The Studio (team page).

const TEAM = [
  { name: 'Dr. Camille Aubry',  role: 'Founder · Cosmetic Dentist',  bio: 'Twenty-two years of practice. DDS from Columbia College of Dental Medicine, fellowship at the Rosenthal Institute, NYU.' },
  { name: 'Dr. Théo Marchand',  role: 'Cosmetic Dentist',             bio: 'Specialist in minimally-invasive veneers and bonding. Eleven years of practice, including six on East 72nd.' },
  { name: 'Dr. Inès Lacroix',   role: 'Orthodontist · Invisalign®',   bio: 'Invisalign Diamond Provider. Seven hundred and twenty cases personally completed.' },
  { name: 'Ms. Mariam Lefèvre', role: 'Studio Ceramist',              bio: 'Trained in Florence under Massimo Ridi. Every porcelain veneer leaves our studio through her hands.' },
];

function About() {
  const t = useTheme();
  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '28px 20px 32px' }}>
        <Eyebrow>The Studio</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: 'clamp(46px, 13vw, 64px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          A practice of four.<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>And one ceramist.</span>
        </h1>
        <p style={{ margin: '20px 0 0', color: t.sub, fontSize: 15.5, lineHeight: 1.55, textWrap: 'pretty' }}>
          Maison Lumière is a small studio on Madison Avenue, two flights above
          76th Street. We never see more than six patients in a day, because the
          slowness is the point.
        </p>
      </section>

      <section style={{ padding: '0 20px 16px' }}>
        <Stripe id="about-studio-1" label="studio · north light" ratio="4 / 5" radius={4} />
      </section>

      {/* Manifesto */}
      <section style={{
        padding: '40px 20px 44px', background: t.card,
        borderTop: `1px solid ${t.rule}`, borderBottom: `1px solid ${t.rule}`,
      }}>
        <Ornament style={{ justifyContent: 'flex-start', marginBottom: 18 }} />
        <p style={{
          fontFamily: t.display, fontStyle: 'italic', fontSize: 22, lineHeight: 1.32,
          margin: 0, color: t.ink, letterSpacing: '-0.005em', textWrap: 'pretty',
        }}>
          We chose the word studio deliberately. A clinic measures throughput. A studio
          measures the work. Every veneer we place, you can hold in your hand before it
          is bonded — because we made it, here, in this room.
        </p>
        <div style={{ marginTop: 22, fontFamily: t.body, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.sub }}>
          The house principle
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '56px 20px 0' }}>
        <SectionHead
          eyebrow="The Team"
          title="Four hands you will know by name."
          accentWord="name"
        />
        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 32 }}>
          {TEAM.map((m, i) => (
            <div key={m.name}>
              <Stripe id={`team-${i}`} label={`portrait · ${m.name.split(' ').slice(-1)[0]}`} ratio="4 / 5" radius={4} />
              <div style={{ marginTop: 16 }}>
                <div style={{
                  fontSize: 10.5, letterSpacing: '0.24em', textTransform: 'uppercase',
                  color: t.gold, fontFamily: t.body,
                }}>{m.role}</div>
                <h3 style={{
                  fontFamily: t.display, fontSize: 28, lineHeight: 1.1, margin: '8px 0 12px',
                  color: t.ink, fontWeight: 400, letterSpacing: '-0.01em',
                }}>{m.name}</h3>
                <p style={{ margin: 0, color: t.sub, fontSize: 14.5, lineHeight: 1.55, textWrap: 'pretty' }}>{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Numbers / proofs */}
      <section style={{ padding: '64px 20px 0' }}>
        <SectionHead
          eyebrow="The House, in figures"
          title="Numbers we keep on the wall."
        />
        <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1, background: t.rule, border: `1px solid ${t.rule}` }}>
          {[
            ['4,200', 'smiles delivered'],
            ['680',   'five-star reviews'],
            ['6/day', 'maximum patients'],
            ['0.3 mm', 'enamel removed'],
            ['15 yrs', 'expected lifespan'],
            ['1',     'in-studio ceramist'],
          ].map(([n, l]) => (
            <div key={l} style={{ background: t.bg, padding: '24px 18px' }}>
              <div style={{ fontFamily: t.display, fontSize: 32, color: t.ink, lineHeight: 1, letterSpacing: '-0.01em' }}>{n}</div>
              <div style={{
                fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
                color: t.sub, marginTop: 10,
              }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Credentials */}
      <section style={{ padding: '64px 20px 0' }}>
        <SectionHead eyebrow="Credentials" title="Where we trained." />
        <div style={{ marginTop: 22 }}>
          {[
            'American Academy of Cosmetic Dentistry · Accredited',
            'American Dental Association · Member',
            'Invisalign® Diamond Provider',
            'HIPAA · NY DOH compliant',
            'New York State Board of Dental Examiners',
          ].map((line, i) => (
            <div key={i} style={{
              padding: '16px 0', borderBottom: `1px solid ${t.rule}`,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
            }}>
              <span style={{ color: t.ink, fontSize: 13.5, letterSpacing: '0.04em' }}>{line}</span>
              <span style={{ color: t.gold, fontFamily: t.display, fontStyle: 'italic' }}>✓</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '64px 20px 64px', textAlign: 'center' }}>
        <Ornament style={{ marginBottom: 20 }} />
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
          fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.015em',
        }}>
          Come and<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>see the studio.</span>
        </h2>
        <p style={{ margin: '14px auto 24px', color: t.sub, fontSize: 14.5, maxWidth: 320 }}>
          A 45-minute consultation with Dr. Aubry — including the studio tour.
        </p>
        <MLButton variant="primary" size="lg" full as="a" href="#/contact">Book a visit</MLButton>
      </section>
    </div>
  );
}

export { About, TEAM };
