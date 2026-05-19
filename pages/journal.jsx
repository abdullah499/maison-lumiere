import React from 'react';
import { Eyebrow, Ornament, Stripe, SubscribeButton } from '../components.jsx';
import { Insurance } from './insurance.jsx';
import { useTheme } from '../tokens.jsx';

// Maison Lumière — Journal (blog) page.

const POSTS = [
  { tag: 'Veneers',   date: 'April 12, 2026',  title: 'How long do porcelain veneers actually last?',  read: '6 min', author: 'Dr. Camille Aubry',
    excerpt: 'The honest answer is: fifteen to twenty-five years, if you and your dentist do five small things consistently. Here they are.' },
  { tag: 'Care',      date: 'March 28, 2026',  title: 'A quiet routine for whitened teeth.',           read: '4 min', author: 'Dr. Théo Marchand',
    excerpt: 'No magic — just four cups, two brushes, and one habit you may already have. What we tell every patient on the day of whitening.' },
  { tag: 'Studio',    date: 'March 14, 2026',  title: 'In the studio with Ms. Lefèvre.',               read: '8 min', author: 'The House',
    excerpt: 'A morning with our ceramist, the kiln, and a single upper veneer in progress. Eighty-six photographs, none of them retouched.' },
  { tag: 'Invisalign', date: 'February 22, 2026', title: 'Six months in. What Invisalign actually feels like.', read: '5 min', author: 'Dr. Inès Lacroix',
    excerpt: 'A diary from a patient — anonymised, with consent — of her first six months in clear aligners. The bumps, the surprises, the wins.' },
  { tag: 'Insurance', date: 'February 8, 2026', title: 'Reading your dental policy without losing the afternoon.', read: '7 min', author: 'The House',
    excerpt: 'Annual maximums. Cosmetic exclusions. Lifetime orthodontic caps. A plain-English glossary, and a worksheet to take to the phone call.' },
  { tag: 'Bonding',   date: 'January 19, 2026', title: 'Bonding before veneers — when less is more.',   read: '5 min', author: 'Dr. Théo Marchand',
    excerpt: 'Bonded composite has come a long way. For some smiles it is the right answer, full stop. How we decide.' },
];

const TAGS = ['All', 'Veneers', 'Whitening', 'Invisalign', 'Bonding', 'Care', 'Studio', 'Insurance'];

function Journal() {
  const t = useTheme();
  const [tag, setTag] = React.useState('All');
  const shown = tag === 'All' ? POSTS : POSTS.filter((p) => p.tag === tag);
  const featured = shown[0];
  const rest = shown.slice(1);

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '28px 20px 20px' }}>
        <Eyebrow>The Journal</Eyebrow>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: '18px 0 0',
          fontSize: 'clamp(46px, 13vw, 64px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          Reading,<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>in the chair.</span>
        </h1>
        <p style={{ margin: '20px 0 0', color: t.sub, fontSize: 15.5, lineHeight: 1.55, textWrap: 'pretty' }}>
          Notes from the studio. Honest writing about cosmetic dentistry —
          what to expect, what to ignore, and what nobody else will tell you.
        </p>
      </section>

      {/* Tags */}
      <section style={{ padding: '14px 0 0' }}>
        <div style={{
          display: 'flex', gap: 8, overflowX: 'auto', padding: '0 20px 18px',
          scrollbarWidth: 'none',
        }}>
          {TAGS.map((g) => (
            <button key={g} onClick={() => setTag(g)} style={{
              flexShrink: 0, padding: '10px 16px', borderRadius: 999,
              border: `1px solid ${tag === g ? t.accent.bg : t.rule}`,
              background: tag === g ? t.accent.bg : 'transparent',
              color: tag === g ? t.accent.fg : t.ink,
              fontFamily: t.body, fontSize: 11, letterSpacing: '0.16em',
              textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
            }}>{g}</button>
          ))}
        </div>
      </section>

      {/* Featured post */}
      {featured ? (
        <section style={{ padding: '0 20px 0' }}>
          <a href="#/journal" style={{
            display: 'block', textDecoration: 'none', color: t.ink,
            paddingBottom: 30, borderBottom: `1px solid ${t.rule}`,
          }}>
            <Stripe id="journal-featured" label={`feature · ${featured.tag.toLowerCase()}`} ratio="4 / 3" radius={4} />
            <div style={{
              fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
              color: t.gold, marginTop: 18,
            }}>{featured.tag} · {featured.date} · {featured.read} read</div>
            <h2 style={{
              fontFamily: t.display, fontSize: 30, lineHeight: 1.1, margin: '10px 0 12px',
              color: t.ink, fontWeight: 400, letterSpacing: '-0.01em', textWrap: 'pretty',
            }}>{featured.title}</h2>
            <p style={{ margin: 0, color: t.sub, fontSize: 14.5, lineHeight: 1.55, textWrap: 'pretty' }}>{featured.excerpt}</p>
            <div style={{
              marginTop: 16, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: t.sub, fontFamily: t.body,
            }}>By {featured.author}</div>
          </a>
        </section>
      ) : null}

      {/* Rest */}
      <section style={{ padding: '0 20px 0' }}>
        {rest.map((p, i) => (
          <a key={i} href="#/journal" style={{
            display: 'flex', gap: 14, padding: '22px 0',
            borderBottom: `1px solid ${t.rule}`,
            textDecoration: 'none', color: t.ink,
          }}>
            <div style={{ width: 96, flexShrink: 0 }}>
              <Stripe id={`journal-${i}`} label={p.tag.toLowerCase()} ratio="1 / 1" radius={3} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 9.5, letterSpacing: '0.22em', textTransform: 'uppercase',
                color: t.gold, marginBottom: 6,
              }}>{p.tag} · {p.date}</div>
              <div style={{
                fontFamily: t.display, fontSize: 18, lineHeight: 1.2, color: t.ink,
                textWrap: 'pretty',
              }}>{p.title}</div>
              <div style={{
                fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase',
                color: t.sub, marginTop: 8, fontFamily: t.body,
              }}>{p.read} read · {p.author}</div>
            </div>
          </a>
        ))}
      </section>

      {/* Newsletter */}
      <section style={{ padding: '52px 20px 64px' }}>
        <div style={{
          background: t.card, border: `1px solid ${t.rule}`,
          borderRadius: 4, padding: 24,
        }}>
          <Ornament style={{ justifyContent: 'flex-start', marginBottom: 14 }} />
          <h2 style={{
            fontFamily: t.display, fontSize: 26, lineHeight: 1.15, margin: 0,
            color: t.ink, letterSpacing: '-0.01em', textWrap: 'pretty',
          }}>
            One short letter,<br />
            <span style={{ fontStyle: 'italic', color: t.accent.bg }}>the first of each month.</span>
          </h2>
          <p style={{ margin: '12px 0 18px', color: t.sub, fontSize: 14, lineHeight: 1.55 }}>
            New essays from the studio, no advertising, no chatter. Unsubscribe in one tap.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input placeholder="Your email" style={{
              background: t.bg, border: `1px solid ${t.rule}`, borderRadius: 2,
              padding: '14px 14px', fontSize: 14, color: t.ink, fontFamily: t.body,
              boxSizing: 'border-box',
            }} />
            <SubscribeButton variant="primary" full />
          </div>
        </div>
      </section>
    </div>
  );
}

export { Journal, POSTS };
