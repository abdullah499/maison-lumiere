import React from 'react';
import { useTheme } from './tokens.jsx';

// Maison Lumière — shared UI building blocks.

function MLButton({ children, variant = 'primary', size = 'md', onClick, full = false, as = 'button', href, target, rel, style = {}, icon }) {
  const t = useTheme();
  const sizes = {
    sm: { padding: '10px 18px', fontSize: 10.5, letterSpacing: '0.22em' },
    md: { padding: '14px 26px', fontSize: 11, letterSpacing: '0.24em' },
    lg: { padding: '18px 32px', fontSize: 12, letterSpacing: '0.24em' },
  };
  const variants = {
    primary:   { background: t.accent.bg, color: t.accent.fg, border: '1px solid transparent' },
    secondary: { background: 'transparent', color: t.ink, border: `1px solid ${t.rule}` },
    ghost:     { background: 'transparent', color: t.ink, border: '1px solid transparent' },
    accentGhost: { background: 'transparent', color: t.accent.bg, border: `1px solid ${t.accent.soft}` },
    inverse:   { background: t.bg, color: t.ink, border: '1px solid transparent' },
  };
  const base = {
    fontFamily: t.body, fontWeight: 500, textTransform: 'uppercase',
    cursor: 'pointer', borderRadius: 999, lineHeight: 1,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    width: full ? '100%' : 'auto', textDecoration: 'none',
    transition: 'transform .18s ease, opacity .18s ease',
    ...sizes[size], ...variants[variant], ...style,
  };
  const Tag = as;
  const props = as === 'a'
    ? { href, onClick, target, rel: rel || (target === '_blank' ? 'noopener noreferrer' : undefined) }
    : { onClick };
  return <Tag {...props} style={base}>{children}{icon ? <span style={{ marginLeft: 2 }}>{icon}</span> : null}</Tag>;
}

// Eyebrow — small caps label with hairline
function Eyebrow({ children, color, style = {} }) {
  const t = useTheme();
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      fontFamily: t.body, fontSize: 10.5, letterSpacing: '0.28em',
      textTransform: 'uppercase', color: color || t.sub, fontWeight: 500,
      ...style,
    }}>
      <span style={{ width: 18, height: 1, background: t.rule }} />
      <span>{children}</span>
    </div>
  );
}

// Section heading: eyebrow, big serif title, optional kicker
function SectionHead({ eyebrow, title, lede, accentWord, align = 'left' }) {
  const t = useTheme();
  // If accentWord provided, italicize and color it in the title.
  let titleNode = title;
  if (accentWord && typeof title === 'string') {
    const parts = title.split(accentWord);
    titleNode = (
      <>
        {parts[0]}
        <span style={{ fontStyle: 'italic', color: t.accent.bg, fontWeight: 500 }}>{accentWord}</span>
        {parts[1]}
      </>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, textAlign: align, alignItems: align === 'center' ? 'center' : 'flex-start' }}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 style={{
        fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
        fontSize: 'clamp(34px, 8vw, 56px)', lineHeight: 1.02,
        letterSpacing: '-0.015em', textWrap: 'pretty',
      }}>{titleNode}</h2>
      {lede ? (
        <p style={{ margin: 0, color: t.sub, fontSize: 15, lineHeight: 1.55, maxWidth: 520, textWrap: 'pretty' }}>{lede}</p>
      ) : null}
    </div>
  );
}

// Stripe placeholder — for any image slot. Hosts an <image-slot> beneath
// the stripes so the user can drop a real photo in.
function Stripe({ id, label, ratio = '4 / 5', radius = 6, dark = false, style = {} }) {
  const t = useTheme();
  const stripe = dark
    ? `repeating-linear-gradient(135deg, ${t.accent.bg} 0 14px, ${t.ink}cc 14px 28px)`
    : `repeating-linear-gradient(135deg, ${t.accent.soft} 0 12px, transparent 12px 24px), ${t.goldSoft}`;
  return (
    <div style={{
      position: 'relative', width: '100%', aspectRatio: ratio,
      background: t.card, borderRadius: radius,
      overflow: 'hidden', border: `1px solid ${t.rule}`,
      ...style,
    }}>
      <div style={{ position: 'absolute', inset: 0, background: stripe }} />
      {id ? (
        <image-slot
          id={id}
          placeholder={label}
          style={{ position: 'absolute', inset: 0, background: 'transparent', border: 'none' }}
        ></image-slot>
      ) : null}
      <div style={{
        position: 'absolute', left: 12, bottom: 10,
        fontFamily: t.mono, fontSize: 10, color: t.sub, letterSpacing: '0.04em',
        background: t.bg, padding: '3px 8px', borderRadius: 2,
        pointerEvents: 'none',
      }}>[ {label} ]</div>
    </div>
  );
}

// Logo monogram (small circular mark)
function Monogram({ size = 28 }) {
  const t = useTheme();
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      border: `1px solid ${t.accent.bg}`,
      display: 'grid', placeItems: 'center', position: 'relative',
      flexShrink: 0,
    }}>
      <div style={{
        position: 'absolute', inset: size * 0.13, borderRadius: '50%',
        border: `0.5px solid ${t.gold}`,
      }} />
      <span style={{
        fontFamily: t.display, fontSize: size * 0.5, color: t.accent.bg,
        lineHeight: 1, paddingBottom: 1,
      }}>ML</span>
    </div>
  );
}

// Hairline divider — used everywhere
function Rule({ style = {} }) {
  const t = useTheme();
  return <div style={{ height: 1, background: t.rule, width: '100%', ...style }} />;
}

// Five-petal ornament — a single typographic flourish (very small, simple)
function Ornament({ style = {} }) {
  const t = useTheme();
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: t.gold, ...style }}>
      <span style={{ width: 24, height: 1, background: t.gold }} />
      <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 14, lineHeight: 1 }}>✦</span>
      <span style={{ width: 24, height: 1, background: t.gold }} />
    </div>
  );
}

// Before/after card with a draggable handle
function BeforeAfter({ id }) {
  const t = useTheme();
  const [pos, setPos] = React.useState(52);
  const ref = React.useRef(null);
  const onMove = (clientX) => {
    const rect = ref.current.getBoundingClientRect();
    const p = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setPos(p);
  };
  const dragging = React.useRef(false);
  return (
    <div
      ref={ref}
      onMouseDown={(e) => { dragging.current = true; onMove(e.clientX); }}
      onMouseMove={(e) => dragging.current && onMove(e.clientX)}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onTouchStart={(e) => { dragging.current = true; onMove(e.touches[0].clientX); }}
      onTouchMove={(e) => dragging.current && onMove(e.touches[0].clientX)}
      onTouchEnd={() => { dragging.current = false; }}
      style={{
        position: 'relative', width: '100%', aspectRatio: '4 / 5',
        borderRadius: 6, overflow: 'hidden', cursor: 'ew-resize',
        userSelect: 'none', border: `1px solid ${t.rule}`,
        background: t.card,
      }}
    >
      {/* "After" base layer */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `repeating-linear-gradient(135deg, ${t.accent.soft} 0 12px, transparent 12px 24px), ${t.goldSoft}`,
      }} />
      {/* "Before" overlay clipped to left */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: 0, width: `${pos}%`,
        background: `repeating-linear-gradient(135deg, ${t.ink}1a 0 12px, transparent 12px 24px), ${t.rule}`,
        borderRight: `1px solid ${t.gold}`,
      }} />
      {/* Labels */}
      <div style={{
        position: 'absolute', left: 12, top: 12,
        fontFamily: t.body, fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
        color: t.ink, background: t.bg, padding: '4px 10px', borderRadius: 999,
      }}>Before</div>
      <div style={{
        position: 'absolute', right: 12, top: 12,
        fontFamily: t.body, fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
        color: t.accent.fg, background: t.accent.bg, padding: '4px 10px', borderRadius: 999,
      }}>After</div>
      {/* Handle */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, transform: 'translateX(-50%)',
        width: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: 1, height: '100%', background: t.gold }} />
        <div style={{
          position: 'absolute', width: 32, height: 32, borderRadius: '50%',
          background: t.bg, border: `1px solid ${t.gold}`,
          display: 'grid', placeItems: 'center',
          fontFamily: t.display, fontSize: 14, color: t.accent.bg,
        }}>↔</div>
      </div>
    </div>
  );
}

// FAQ accordion item
function FAQItem({ q, a, defaultOpen = false }) {
  const t = useTheme();
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div style={{ borderBottom: `1px solid ${t.rule}` }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', textAlign: 'left', background: 'transparent', border: 'none',
          padding: '20px 0', cursor: 'pointer', display: 'flex',
          alignItems: 'flex-start', justifyContent: 'space-between', gap: 16,
          fontFamily: t.display, fontSize: 19, color: t.ink, lineHeight: 1.3,
          fontWeight: 400, textWrap: 'pretty',
        }}
      >
        <span style={{ flex: 1 }}>{q}</span>
        <span style={{
          fontFamily: t.body, fontSize: 14, color: t.accent.bg, marginTop: 4,
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
          transition: 'transform .18s', flexShrink: 0,
        }}>+</span>
      </button>
      {open ? (
        <div style={{ padding: '0 0 22px', color: t.sub, fontSize: 14.5, lineHeight: 1.6, maxWidth: 540 }}>
          {a}
        </div>
      ) : null}
    </div>
  );
}

// Star rating display
function Stars({ count = 5, color, size = 12 }) {
  const t = useTheme();
  return (
    <div style={{ display: 'inline-flex', gap: 2, color: color || t.gold, fontSize: size }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < count ? '★' : '☆'}</span>
      ))}
    </div>
  );
}

// Newsletter subscribe button — clicks show momentary "Subscribed ✓" confirmation.
function SubscribeButton({ variant = 'primary', full = false, size = 'md', style = {} }) {
  const [sent, setSent] = React.useState(false);
  const click = () => {
    if (sent) return;
    setSent(true);
    setTimeout(() => setSent(false), 2400);
  };
  return (
    <MLButton variant={variant} full={full} size={size} onClick={click} style={style}>
      {sent ? 'Subscribed ✓' : 'Subscribe'}
    </MLButton>
  );
}

export { BeforeAfter, Eyebrow, FAQItem, MLButton, Monogram, Ornament, Rule, SectionHead, Stars, Stripe, SubscribeButton };
