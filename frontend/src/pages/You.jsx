import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../theme/tokens.js';
import { MetaLabel, HeroLine, BodyText, Card, Pill, Dot, GhostButton } from '../components/ui.jsx';
import { useAppState } from '../state/AppState.jsx';
import { LENSES, lensById } from '../data/lenses.js';

const PATTERNS = [
  {
    n: 1,
    name: 'Single-day moves trigger urgency',
    desc: 'A 5%+ jump tends to compress your decision window.',
    strength: 5,
    top: true,
  },
  {
    n: 2,
    name: 'Faster on buys than sells',
    desc: '83% of your buys logged within an hour. Sells take 11.',
    strength: 4,
  },
  {
    n: 3,
    name: 'Anchored to original cost basis',
    desc: 'Your sell rate drops sharply when a position is down.',
    strength: 4,
  },
  {
    n: 4,
    name: 'Most active near market open',
    desc: '7 of 14 reflections happen before 10:30am.',
    strength: 3,
  },
  {
    n: 5,
    name: 'Less reflection on small trades',
    desc: 'Under $1,000, you tend to act without questions.',
    strength: 2,
  },
];

export default function You() {
  const navigate = useNavigate();
  const { lens, setLens, journal, reset } = useAppState();
  const activeLens = lensById(lens);
  const reflectionCount = 30 + journal.length;

  return (
    <div className="fade-in" style={{ padding: '24px 22px 28px' }}>
      {/* active lens */}
      <Card fill={V2.cardWarm} border={false} style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <MetaLabel>Your lens</MetaLabel>
          {activeLens && (
            <Pill fill={V2.sageWash} color={V2.sageDeep}>
              <Dot color={V2.sage} size={6} /> active
            </Pill>
          )}
        </div>
        <div style={{ fontFamily: fonts.display, fontSize: 20, color: V2.ink, marginTop: 6 }}>
          {activeLens ? activeLens.name : 'No lens chosen yet'}
        </div>
        {activeLens && (
          <BodyText size={12.5} style={{ marginTop: 4 }}>
            {activeLens.desc}
          </BodyText>
        )}
        <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
          {LENSES.map((l) => {
            const on = l.id === lens;
            return (
              <button
                key={l.id}
                onClick={() => setLens(l.id)}
                style={{ background: 'transparent', border: 'none', padding: 0 }}
              >
                <Pill
                  fill={on ? V2.sage : V2.card}
                  color={on ? V2.card : V2.inkSoft}
                  border={on ? null : V2.hairlineMid}
                  style={{ fontSize: 11 }}
                >
                  {l.name.replace('The ', '').replace(' Lens', '')}
                </Pill>
              </button>
            );
          })}
        </div>
      </Card>

      <div style={{ marginTop: 22 }}>
        <MetaLabel>Your bias profile · April 14</MetaLabel>
        <HeroLine size={26} style={{ marginTop: 10 }}>
          Five quiet patterns we&apos;ve noticed.
        </HeroLine>
        <BodyText size={12.5} style={{ marginTop: 6 }}>
          From {reflectionCount} reflections. Decision quality only — never P&amp;L.
        </BodyText>
      </div>

      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {PATTERNS.map((p) => (
          <Card
            key={p.n}
            fill={p.top ? V2.sageWash : V2.card}
            style={{ borderColor: p.top ? V2.sage : V2.hairline, padding: 14 }}
          >
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: p.top ? V2.sage : V2.cardWarm,
                  border: `1px solid ${p.top ? V2.sage : V2.hairlineMid}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: p.top ? V2.card : V2.inkSoft,
                  fontFamily: fonts.display,
                  fontSize: 16,
                  fontWeight: 400,
                }}
              >
                {p.n}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: fonts.display, fontSize: 15, color: V2.ink, lineHeight: 1.3 }}>
                  {p.name}
                </div>
                <BodyText size={12} style={{ marginTop: 4 }}>
                  {p.desc}
                </BodyText>
                <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 3,
                        borderRadius: 2,
                        background: i < p.strength ? V2.sand : V2.inkFaint,
                        opacity: i < p.strength ? 1 : 0.4,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card fill={V2.cardWarm} border={false} style={{ marginTop: 16, padding: 14 }}>
        <BodyText size={11.5} color={V2.inkSoft}>
          This reading reflects how you decided, not what you earned. We do not see or estimate your
          P&amp;L.
        </BodyText>
      </Card>

      <GhostButton
        color={V2.inkMute}
        border={V2.hairline}
        style={{ marginTop: 18 }}
        onClick={() => {
          reset();
          navigate('/onboard/welcome');
        }}
      >
        Reset &amp; start over
      </GhostButton>
    </div>
  );
}
