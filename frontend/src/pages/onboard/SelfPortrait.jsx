import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, BodyText, Card, Dot, PrimaryButton } from '../../components/ui.jsx';
import { useAppState } from '../../state/AppState.jsx';

const STATEMENTS = [
  'I check prices more than once a day.',
  'I sometimes act on instinct, then regret it.',
  'I have a written plan I try to follow.',
  'I trade more when markets feel volatile.',
  'I average down when a position is losing.',
  'I sleep on big decisions.',
  'I research deeply before acting.',
  'I notice my feelings affecting my trades.',
];

// Indices that lean reactive — used to recommend the Value lens downstream.
const DEFAULT_SELECTED = [0, 1, 3, 7];

export default function SelfPortrait() {
  const navigate = useNavigate();
  const { setSelfPortrait } = useAppState();
  const [selected, setSelected] = useState(() => new Set(DEFAULT_SELECTED));

  const toggle = (i) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const onContinue = () => {
    setSelfPortrait([...selected]);
    navigate('/onboard/lens');
  };

  return (
    <div className="fade-in" style={{ padding: '24px 22px 36px' }}>
      <MetaLabel>Step 1 of 3 · About how you trade</MetaLabel>
      <div
        style={{
          fontFamily: fonts.display,
          fontSize: 28,
          color: V2.ink,
          marginTop: 10,
          lineHeight: 1.15,
        }}
      >
        Which of these sound like you?
      </div>
      <BodyText size={13} style={{ marginTop: 8 }}>
        Pick anything that feels familiar. We&apos;ll suggest a lens that fits — and you can change it
        any time.
      </BodyText>

      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {STATEMENTS.map((t, i) => {
          const sel = selected.has(i);
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                padding: '12px 14px',
                borderRadius: 14,
                background: sel ? V2.sageWash : V2.card,
                border: `${sel ? 1.5 : 1}px solid ${sel ? V2.sage : V2.hairline}`,
                textAlign: 'left',
                width: '100%',
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 6,
                  flexShrink: 0,
                  marginTop: 1,
                  background: sel ? V2.sage : 'transparent',
                  border: `1.5px solid ${sel ? V2.sage : V2.inkFaint}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: V2.card,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {sel && '✓'}
              </div>
              <div
                style={{
                  fontFamily: fonts.display,
                  fontSize: 15,
                  color: V2.ink,
                  lineHeight: 1.35,
                  flex: 1,
                }}
              >
                {t}
              </div>
            </button>
          );
        })}
      </div>

      <Card
        fill={V2.cardWarm}
        border={false}
        style={{ marginTop: 18, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}
      >
        <Dot color={V2.sage} size={8} />
        <BodyText size={12} color={V2.inkSoft}>
          Notice: nothing here asks about salary, savings, or risk tolerance. That&apos;s deliberate.
        </BodyText>
      </Card>

      <div style={{ marginTop: 22, display: 'flex', gap: 10, alignItems: 'center' }}>
        <BodyText size={12} color={V2.inkMute} style={{ flex: 1 }}>
          {selected.size} chosen
        </BodyText>
        <PrimaryButton style={{ padding: '14px 24px', width: 'auto' }} onClick={onContinue}>
          Continue
        </PrimaryButton>
      </div>
    </div>
  );
}
