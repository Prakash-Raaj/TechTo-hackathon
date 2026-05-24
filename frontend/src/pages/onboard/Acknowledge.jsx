import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, BodyText, Card, PrimaryButton } from '../../components/ui.jsx';
import { useAppState } from '../../state/AppState.jsx';

const ROWS = [
  { is: true, t: 'A reflection tool. We ask you questions.' },
  { is: true, t: 'A journal of decisions you wrote down.' },
  { is: true, t: 'A way to notice your own patterns over time.' },
  { is: false, t: 'A recommendation to buy, sell or hold anything.' },
  { is: false, t: 'A suitability check or risk assessment.' },
  { is: false, t: 'A connection to your broker, balance or trades.' },
];

export default function Acknowledge() {
  const navigate = useNavigate();
  const { completeOnboarding } = useAppState();
  const [agreed, setAgreed] = useState(false);

  const onEnter = () => {
    completeOnboarding();
    navigate('/today');
  };

  return (
    <div
      className="fade-in"
      style={{ padding: '32px 22px 36px', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <MetaLabel color={V2.sage}>Before we begin</MetaLabel>
      <div
        style={{
          fontFamily: fonts.display,
          fontSize: 28,
          color: V2.ink,
          marginTop: 10,
          lineHeight: 1.15,
        }}
      >
        What this app is, and isn&apos;t.
      </div>

      <Card fill={V2.card} style={{ marginTop: 18, padding: 18 }}>
        {ROWS.map((row, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'center',
              padding: '10px 0',
              borderBottom: i === ROWS.length - 1 ? 'none' : `1px solid ${V2.hairline}`,
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: row.is ? V2.sageSoft : V2.cardWarm,
                color: row.is ? V2.sage : V2.inkMute,
                fontFamily: fonts.body,
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {row.is ? '✓' : '×'}
            </div>
            <div
              style={{
                fontFamily: fonts.display,
                fontSize: 14,
                color: V2.ink,
                lineHeight: 1.3,
                flex: 1,
              }}
            >
              {row.t}
            </div>
          </div>
        ))}
      </Card>

      <Card fill={V2.cardWarm} border={false} style={{ marginTop: 14, padding: 14 }}>
        <BodyText size={11.5} color={V2.inkSoft}>
          This app does not provide investment advice. It does not recommend any security, does not
          assess suitability, does not consider your personal financial situation, and is not a
          substitute for licensed advice. You alone are responsible for your investment decisions.
        </BodyText>
      </Card>

      <div style={{ flex: 1, minHeight: 18 }} />

      <button
        onClick={() => setAgreed((a) => !a)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 16px',
          borderRadius: 14,
          background: agreed ? V2.sageWash : V2.card,
          border: `1px solid ${agreed ? V2.sage : V2.hairlineMid}`,
          width: '100%',
          textAlign: 'left',
        }}
      >
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 6,
            background: agreed ? V2.sage : 'transparent',
            border: `1.5px solid ${agreed ? V2.sage : V2.inkFaint}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: V2.card,
            fontFamily: fonts.body,
            fontSize: 12,
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {agreed && '✓'}
        </div>
        <BodyText size={12.5} color={V2.ink}>
          I understand. Let&apos;s go.
        </BodyText>
      </button>

      <PrimaryButton
        style={{
          marginTop: 10,
          padding: '16px 22px',
          fontSize: 15,
          opacity: agreed ? 1 : 0.5,
        }}
        disabled={!agreed}
        onClick={onEnter}
      >
        Enter the app
      </PrimaryButton>
    </div>
  );
}
