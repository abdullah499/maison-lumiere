import React from 'react';
import { BeforeAfter, FAQItem, MLButton, Ornament, SectionHead, Stripe } from '../components.jsx';
import { About } from './about.jsx';
import { Insurance } from './insurance.jsx';
import { Services } from './services.jsx';
import { useHashRoute, useTheme } from '../tokens.jsx';

// Maison Lumière — Service detail page. Data-driven: 5 services in SERVICE_DETAIL.
// The selected slug is read from the hash route ("service/<slug>").
// All five entries written in the voice of a working US cosmetic-dentistry practice.

const SERVICE_DETAIL = {
  veneers: {
    no: '01', section: 'The Studio',
    title: 'Porcelain',
    italic: 'Veneers.',
    crumb: 'Porcelain Veneers',
    lede: 'Wafer-thin shells of high-grade dental porcelain, hand-layered by our ceramist Ms. Lefèvre. Each veneer is fired in the studio across eight visits. The result is a smile that catches light the way enamel does.',
    heroLabel: "ceramist's hands · brushing porcelain",
    stats: [
      ['$1,400', 'per tooth, from'],
      ['8 visits', 'over 4–6 weeks'],
      ['15+ yrs', 'expected lifespan'],
      ['0.3 mm', 'enamel removed'],
    ],
    statsDesktop: [
      ['$1,400', 'per tooth'], ['8 visits', '4–6 weeks'],
      ['15+ yrs', 'lifespan'], ['0.3 mm', 'enamel'],
    ],
    processTitle: 'Eight visits,',
    processItalic: 'in measured order.',
    processLede: 'From your first scan to the polish that follows bonding, every step is paced to the porcelain — never to the calendar.',
    steps: [
      ['01', 'Smile Design',        'Forty-five minutes. Scan, photograph, mock-up.'],
      ['02', 'Trial Smile',         'A printed preview you wear home for forty-eight hours.'],
      ['03', 'Tooth Preparation',   'A whisper of enamel — 0.3 mm — under local anesthesia.'],
      ['04', 'Temporaries',         'You leave with provisional veneers, indistinguishable from the finals.'],
      ['05', 'In-studio Firing',    'Ms. Lefèvre hand-layers and fires each veneer in our studio.'],
      ['06', 'Try-in',              'A dry fit. Final adjustments to shape, length, and shade.'],
      ['07', 'Bonding',             'Final cementation under microscope. The longest visit — two hours.'],
      ['08', 'Polish & Photograph', 'Eight days later. We photograph for your file, and yours.'],
    ],
    aftercareTitle: 'A quiet routine.',
    aftercare: [
      'Soft-bristle brush, twice daily, two minutes.',
      'Floss nightly — water flossers are accepted.',
      'Avoid biting hard objects directly (pens, pistachio shells, fingernails).',
      'Professional polish every six months, on the house, for the first two years.',
    ],
    caseLabel: 'Case 037 · 8 upper veneers',
    caseMeta: 'F · 38',
    faqs: [
      { q: 'Does the procedure hurt?',     a: 'No. Preparation is performed under local anesthesia; most patients report no discomfort during or after.' },
      { q: 'How long do veneers last?',    a: 'Fifteen to twenty-five years with appropriate care. We replace at no charge any veneer that debonds within the first three years.' },
      { q: 'Can I get just one veneer?',   a: 'Yes — though we will typically recommend pairing for symmetry. Smile Design will make this clear.' },
      { q: 'What is the recovery time?',   a: 'None to speak of. You will eat dinner the same evening, and return to work the next morning.' },
    ],
    closeTitle: 'Begin with a',
    closeItalic: 'Smile Design.',
    closeSub: '$240 · 45 minutes · fully credited toward treatment.',
    brochureSubject: 'Porcelain Veneers brochure',
  },

  whitening: {
    no: '02', section: 'In-chair',
    title: 'Professional',
    italic: 'Whitening.',
    crumb: 'Whitening',
    lede: 'In-office whitening with a custom take-home tray system. Two to eight shades brighter in a single afternoon, then maintained at home with pharmacy-grade gel. Cold-LED activation. No sensitivity for most patients.',
    heroLabel: 'in-chair whitening · cold LED',
    stats: [
      ['$480', 'in-chair, from'],
      ['1 visit', '120 minutes'],
      ['2–8', 'shades brighter'],
      ['12–18 mo', 'with maintenance'],
    ],
    statsDesktop: [
      ['$480', 'in-chair'], ['1 visit', '120 min'],
      ['2–8', 'shades'], ['12–18 mo', 'with trays'],
    ],
    processTitle: 'Four steps,',
    processItalic: 'one afternoon.',
    processLede: 'A quick shade analysis, then three short bleaching cycles. You leave with custom trays and a maintenance plan that takes about ninety seconds a night.',
    steps: [
      ['01', 'Shade Analysis',     'A photograph against the Vita shade guide. We agree on a target before we start.'],
      ['02', 'Gum Isolation',      'A light-cured gum dam protects soft tissue. Cheek retractors, lip balm, headphones.'],
      ['03', 'Three Cycles',       'Three fifteen-minute applications of hydrogen peroxide under cold LED. You read or nap.'],
      ['04', 'Trays & Maintenance','Custom-molded trays plus pharmacy-grade gel for one-night-a-week upkeep at home.'],
    ],
    aftercareTitle: 'The first 48 hours.',
    aftercare: [
      'No coffee, red wine, or curry for two days — pores are open and stain easily.',
      'Brush with a non-whitening, low-abrasive paste.',
      'A sip of milk after coffee, long-term, holds the color longer than you would think.',
      'One night a week in your tray keeps the result steady for twelve to eighteen months.',
    ],
    caseLabel: 'Case 109 · in-chair + trays',
    caseMeta: 'M · 45 · 14 d',
    faqs: [
      { q: 'Will my teeth be sensitive?',         a: 'About one in five patients feels mild zings for twenty-four hours. We pre-treat with a desensitizing gel to keep that rare.' },
      { q: 'How white can I go?',                 a: 'Two to eight shades on the Vita guide, depending on starting color and enamel translucency. We will show you the realistic range during the shade analysis.' },
      { q: 'Does whitening work on veneers or crowns?', a: 'No — porcelain holds its original color. If you have existing restorations on display teeth, we will plan whitening before any veneer or bonding work, never after.' },
      { q: 'How long does the result last?',      a: 'Twelve to eighteen months with one tray night a week. Longer if you avoid heavy staining drinks and tobacco.' },
    ],
    closeTitle: 'Brighter, by',
    closeItalic: 'lunchtime.',
    closeSub: '$480 · in-chair session plus custom trays. Same-day appointments most weeks.',
    brochureSubject: 'Whitening brochure',
  },

  invisalign: {
    no: '03', section: 'Clear Aligners',
    title: 'Invisalign',
    italic: '® treatment.',
    crumb: 'Invisalign®',
    lede: 'Clear aligners planned in 3D, fitted in our chair, supervised every six to eight weeks. Most adult cases finish in eight to fourteen months, without anyone at the office noticing you are in treatment.',
    heroLabel: 'aligner tray · 3D-printed model',
    stats: [
      ['$4,200', 'comprehensive, from'],
      ['8–14 mo', 'typical adult case'],
      ['22 hrs', 'wear, per day'],
      ['6–8 wk', 'check-in cadence'],
    ],
    statsDesktop: [
      ['$4,200', 'from'], ['8–14 mo', 'typical'],
      ['22 hrs/d', 'wear time'], ['6–8 wk', 'check-ins'],
    ],
    processTitle: 'Five chapters,',
    processItalic: 'one quiet correction.',
    processLede: 'Most patients lose count of which tray they are on after the first month — and that is the point. The work is small, weekly, and invisible.',
    steps: [
      ['01', 'iTero Scan',          'A two-minute digital scan replaces the goop. You see the projected final smile that day.'],
      ['02', 'Treatment Plan',      'Dr. Lacroix reviews and refines the plan in 3D. We approve nothing automatic.'],
      ['03', 'First Aligners',      'Small tooth-colored anchors are bonded; you leave with the first three sets of trays.'],
      ['04', 'Quiet Progress',      'New aligners every one to two weeks. Brief check-ins every six to eight weeks.'],
      ['05', 'Refinement & Retain', 'A short refinement phase, then custom retainers. We see you at six and twelve months.'],
    ],
    aftercareTitle: 'Living with aligners.',
    aftercare: [
      'Twenty-two hours of wear per day — meals and coffee out, brush, tray back in.',
      'Water is the only thing you can drink with trays in. Anything else stains them.',
      'Carry a small case. Napkin-wrapped trays end up in the trash with the napkin.',
      'Retainers nightly, for life. Bone remembers. Ten minutes saves ten months.',
    ],
    caseLabel: 'Case 184 · 11 months',
    caseMeta: 'M · 24',
    faqs: [
      { q: 'Will it affect my speech?',         a: 'A faint lisp for two to four days. Reading aloud at home speeds it up; by the second tray you will have forgotten about it.' },
      { q: 'Can I drink coffee with trays in?', a: 'No — hot liquids warp the aligner and staining drinks discolor them quickly. Take the tray out, sip, brush, replace.' },
      { q: 'How is this different from mail-order?', a: 'A licensed orthodontist examines you, takes 3D imaging, and supervises every six weeks. Mail-order plans skip bite analysis and IPR; we do not.' },
      { q: 'Does my insurance cover Invisalign?',a: 'Most comprehensive plans include lifetime orthodontic coverage of $2,000–$4,500. Our insurance verifier shows your exact range in thirty seconds.' },
    ],
    closeTitle: 'Quiet correction,',
    closeItalic: 'starting Monday.',
    closeSub: '$240 Smile Design · iTero scan · fully credited toward treatment.',
    brochureSubject: 'Invisalign brochure',
  },

  bonding: {
    no: '04', section: 'Same-day Sculpting',
    title: 'Composite',
    italic: 'Bonding.',
    crumb: 'Composite Bonding',
    lede: 'Tooth-colored composite, sculpted freehand under magnification. The conservative answer to chipped edges, small gaps, and uneven length. No drilling on healthy enamel, no anesthesia, no temporaries.',
    heroLabel: 'composite layering · under magnification',
    stats: [
      ['$380', 'per tooth, from'],
      ['1–2 visits', '90 min each'],
      ['0 mm', 'enamel removed'],
      ['4–8 yrs', 'before refresh'],
    ],
    statsDesktop: [
      ['$380', 'per tooth'], ['1 visit', '90 min'],
      ['0 mm', 'enamel'], ['4–8 yrs', 'lifespan'],
    ],
    processTitle: 'Three steps,',
    processItalic: 'one appointment.',
    processLede: 'The most reversible cosmetic procedure we offer. If you do not love it, we can re-shape or remove it in twenty minutes.',
    steps: [
      ['01', 'Shape Study',  'We sketch the new edge directly on a photograph of your smile. You approve before we touch a tooth.'],
      ['02', 'Sculpt',       'Composite layered freehand under 4× magnification. No drilling, no anesthesia.'],
      ['03', 'Polish',       'A diamond-impregnated polish brings the lustre. Optional one-week review for fine adjustments.'],
    ],
    aftercareTitle: 'Keeping the edge.',
    aftercare: [
      'Avoid using your front teeth as scissors — bonded composite picks up impact stress.',
      'Rinse after coffee, red wine, or curry. Pigment binds to composite, not enamel.',
      'A six-month polish, included with your hygiene visit, keeps the surface like new.',
      'Plan a quiet refresh every four to eight years — twenty minutes, no anesthesia, no drilling.',
    ],
    caseLabel: 'Case 162 · 4 teeth bonded',
    caseMeta: 'F · 29 · 1 visit',
    faqs: [
      { q: 'Will it look obvious?',         a: 'No. Modern composite comes in over thirty shades and three translucencies. Layered correctly it is indistinguishable from enamel at conversational distance.' },
      { q: 'Is bonding reversible?',        a: 'Yes — completely. Because no enamel is removed, your tooth underneath is unchanged. We can shape, replace, or remove the composite at any time.' },
      { q: 'How does it compare to veneers?',a: 'Bonding is faster, cheaper, and reversible — but lasts roughly half as long and resists stain less well. For 1–4 teeth, it is often the right answer. For a full smile reshape, veneers are usually better.' },
      { q: 'Does insurance cover bonding?', a: 'Often, partially — most plans cover composite for restorative purposes (a chip from injury) but not purely cosmetic reshaping. The verifier will show your specific coverage.' },
    ],
    closeTitle: 'Often the right',
    closeItalic: 'small answer.',
    closeSub: '$240 Smile Design · we will tell you honestly if bonding is enough, or if you should consider more.',
    brochureSubject: 'Composite Bonding brochure',
  },

  design: {
    no: '05', section: 'The Consultation',
    title: 'Smile',
    italic: 'Design.',
    crumb: 'Smile Design',
    lede: 'Forty-five minutes with Dr. Aubry. An intraoral scan, a photograph series, and a written plan for every option open to you — with timelines, prices, and trade-offs. The fee is credited toward any treatment you choose.',
    heroLabel: 'consultation room · north light',
    stats: [
      ['$240', 'fully credited'],
      ['45 min', 'with Dr. Aubry'],
      ['3D scan', 'intraoral · iTero'],
      ['0', 'pressure to commit'],
    ],
    statsDesktop: [
      ['$240', 'credited'], ['45 min', 'with Dr. Aubry'],
      ['3D scan', 'iTero'], ['0', 'pressure'],
    ],
    processTitle: 'A quiet hour,',
    processItalic: 'and a plan to take home.',
    processLede: 'Most patients arrive expecting a sales pitch and leave with a written plan, a printed mock-up, and the time to decide. We never quote at the chair.',
    steps: [
      ['01', 'Listen',           'You tell us what you would change if anything could change. We write it down. No screen between us.'],
      ['02', 'Photograph & Scan','Twelve clinical photographs and a two-minute iTero scan. Together they become your digital file.'],
      ['03', 'Analyze',          'Smile-line, midline, bite, and gum architecture. We point out what is working before what is not.'],
      ['04', 'Mock-up',          'A 3D rendering — and, if you want, a printed try-in you wear home for the evening.'],
      ['05', 'Write the Plan',   'Two or three options on the page, with timelines, prices, and trade-offs. You leave with a PDF.'],
    ],
    aftercareTitle: 'After the consultation.',
    aftercare: [
      'Your plan is good for ninety days. Insurance ranges are locked in writing for that period.',
      'Treatment, if chosen, books you in within two weeks at the studio.',
      'No phone follow-up unless you ask — we will not chase a decision that should be quiet.',
      'The $240 fee is credited in full to any cosmetic treatment plan begun within twelve months.',
    ],
    caseLabel: 'Case 201 · planning sheet',
    caseMeta: 'F · 52',
    faqs: [
      { q: 'What if I decide not to do anything?', a: 'That is a fine outcome. We will send your plan as a PDF; you keep it for reference, the $240 is yours to walk away with the information.' },
      { q: 'Do you up-sell during the consult?',   a: 'No. We do not quote at the chair, and we do not have commission-paid staff. The plan is written after you leave the room.' },
      { q: 'Can I bring my partner or a friend?',  a: 'Of course. The consult room seats two visitors comfortably; many people find a second opinion helps.' },
      { q: 'Is the consult covered by insurance?', a: 'Most comprehensive plans cover diagnostic photographs and scans at 60–100%. We bill on your behalf and credit any out-of-pocket back to your treatment.' },
    ],
    closeTitle: 'Forty-five minutes,',
    closeItalic: 'no obligation.',
    closeSub: '$240 · fully credited toward treatment · book online or by phone.',
    brochureSubject: 'Smile Design brochure',
  },
};

const SERVICE_DETAIL_SLUGS = ['veneers', 'whitening', 'invisalign', 'bonding', 'design'];

// Resolve the active slug from the hash. Routes look like "service/whitening".
function useServiceSlug() {
  const [route] = useHashRoute();
  const parts = route.split('/');
  const slug = parts[1];
  return SERVICE_DETAIL[slug] ? slug : 'veneers';
}

function ServiceDetail() {
  const t = useTheme();
  const slug = useServiceSlug();
  const d = SERVICE_DETAIL[slug];

  return (
    <div>
      {/* Crumb */}
      <div style={{
        padding: '18px 20px 0', fontSize: 10.5, letterSpacing: '0.22em',
        textTransform: 'uppercase', color: t.sub, fontFamily: t.body,
      }}>
        <a href="#/services" style={{ color: t.sub, textDecoration: 'none' }}>Services</a>
        <span style={{ margin: '0 8px', color: t.mute }}>/</span>
        <span style={{ color: t.ink }}>{d.crumb}</span>
      </div>

      {/* Hero */}
      <section style={{ padding: '16px 20px 32px' }}>
        <div style={{
          fontFamily: t.display, fontStyle: 'italic', fontSize: 14,
          color: t.gold, marginBottom: 10,
        }}>{d.no} · {d.section}</div>
        <h1 style={{
          fontFamily: t.display, fontWeight: 400, margin: 0,
          fontSize: 'clamp(46px, 13vw, 62px)', lineHeight: 0.98,
          letterSpacing: '-0.02em', color: t.ink, textWrap: 'balance',
        }}>
          {d.title}<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>{d.italic}</span>
        </h1>
        <p style={{ margin: '20px 0 24px', color: t.sub, fontSize: 15.5, lineHeight: 1.55, textWrap: 'pretty' }}>
          {d.lede}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 22 }}>
          {d.stats.map(([n, l]) => (
            <div key={l} style={{
              background: t.card, border: `1px solid ${t.rule}`,
              borderRadius: 3, padding: '14px 14px',
            }}>
              <div style={{ fontFamily: t.display, fontSize: 22, color: t.ink, lineHeight: 1 }}>{n}</div>
              <div style={{
                fontSize: 9.5, letterSpacing: '0.18em', textTransform: 'uppercase',
                color: t.sub, marginTop: 6,
              }}>{l}</div>
            </div>
          ))}
        </div>

        <Stripe id={`svc-${slug}-hero`} label={d.heroLabel} ratio="4 / 5" radius={4} />
      </section>

      {/* Process */}
      <section style={{
        padding: '48px 20px 48px', background: t.card,
        borderTop: `1px solid ${t.rule}`, borderBottom: `1px solid ${t.rule}`,
      }}>
        <SectionHead
          eyebrow="The Process"
          title={d.processTitle + ' ' + d.processItalic}
          accentWord={d.processItalic}
        />
        <p style={{ margin: '14px 0 0', color: t.sub, fontSize: 14, lineHeight: 1.55, textWrap: 'pretty' }}>
          {d.processLede}
        </p>
        <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {d.steps.map(([no, title, body]) => (
            <div key={no} style={{ display: 'flex', gap: 14 }}>
              <div style={{
                fontFamily: t.display, fontStyle: 'italic', fontSize: 14,
                color: t.gold, paddingTop: 4, flexShrink: 0, width: 26,
              }}>{no}</div>
              <div style={{ flex: 1, borderBottom: `1px solid ${t.rule}`, paddingBottom: 14 }}>
                <div style={{ fontFamily: t.display, fontSize: 20, color: t.ink, lineHeight: 1.2 }}>{title}</div>
                <div style={{ marginTop: 6, color: t.sub, fontSize: 13.5, lineHeight: 1.5, textWrap: 'pretty' }}>{body}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before/after */}
      <section style={{ padding: '52px 20px 0' }}>
        <SectionHead
          eyebrow="The Result"
          title="Quietly different."
          accentWord="Quietly"
        />
        <div style={{ marginTop: 24 }}>
          <BeforeAfter id={`ba-${slug}-1`} />
          <div style={{
            marginTop: 12, display: 'flex', justifyContent: 'space-between',
            fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
            color: t.sub, fontFamily: t.body,
          }}>
            <span style={{ color: t.ink }}>{d.caseLabel}</span>
            <span>{d.caseMeta}</span>
          </div>
        </div>
      </section>

      {/* Care */}
      <section style={{ padding: '56px 20px 0' }}>
        <SectionHead eyebrow="Aftercare" title={d.aftercareTitle} />
        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {d.aftercare.map((line, i) => (
            <div key={i} style={{ display: 'flex', gap: 12 }}>
              <span style={{ color: t.gold, fontFamily: t.display, fontStyle: 'italic', flexShrink: 0 }}>·</span>
              <span style={{ color: t.ink, fontSize: 14.5, lineHeight: 1.5 }}>{line}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ short */}
      <section style={{ padding: '56px 20px 0' }}>
        <SectionHead eyebrow="Questions" title="Asked most often." />
        <div style={{ marginTop: 18 }}>
          {d.faqs.slice(0, 3).map((f) => <FAQItem key={f.q} q={f.q} a={f.a} />)}
        </div>
        <div style={{ marginTop: 22 }}>
          <MLButton variant="ghost" full as="a" href="#/contact">All questions →</MLButton>
        </div>
      </section>

      {/* Cross-link to siblings */}
      <section style={{ padding: '56px 20px 0' }}>
        <SectionHead eyebrow="Also at the studio" title="Four other services." />
        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SERVICE_DETAIL_SLUGS.filter((s) => s !== slug).map((s) => {
            const o = SERVICE_DETAIL[s];
            return (
              <a key={s} href={`#/service/${s}`} style={{
                display: 'grid', gridTemplateColumns: '34px 1fr 22px', gap: 12,
                alignItems: 'center', padding: '14px 16px',
                background: t.card, border: `1px solid ${t.rule}`, borderRadius: 4,
                textDecoration: 'none', color: t.ink,
              }}>
                <span style={{ fontFamily: t.display, fontStyle: 'italic', fontSize: 14, color: t.gold }}>{o.no}</span>
                <span style={{ fontFamily: t.display, fontSize: 18, color: t.ink, lineHeight: 1.2 }}>{o.crumb}</span>
                <span style={{ fontFamily: t.display, fontSize: 20, color: t.accent.bg, justifySelf: 'end' }}>→</span>
              </a>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '64px 20px 64px', textAlign: 'center' }}>
        <Ornament style={{ marginBottom: 18 }} />
        <h2 style={{
          fontFamily: t.display, fontWeight: 400, color: t.ink, margin: 0,
          fontSize: 34, lineHeight: 1.05, letterSpacing: '-0.015em',
        }}>
          {d.closeTitle}<br />
          <span style={{ fontStyle: 'italic', color: t.accent.bg }}>{d.closeItalic}</span>
        </h2>
        <p style={{ margin: '14px auto 24px', color: t.sub, fontSize: 14.5, maxWidth: 320 }}>
          {d.closeSub}
        </p>
        <MLButton variant="primary" size="lg" full as="a" href="#/contact">Book a consultation</MLButton>
      </section>
    </div>
  );
}

export { SERVICE_DETAIL, SERVICE_DETAIL_SLUGS, ServiceDetail, useServiceSlug };
