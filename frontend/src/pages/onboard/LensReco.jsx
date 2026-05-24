import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, BodyText, Pill, GhostButton, PrimaryButton } from '../../components/ui.jsx';
import { LENSES, lensById } from '../../data/lenses.js';
import { useAppState } from '../../state/AppState.jsx';

const RECOMMENDED = 'value';
const WHY =
  'Three of your answers suggest you act on instinct around volatility — this lens slows that down by returning to the business, not the chart.';

export default function LensReco() {
  const navigate = useNavigate();
  const { setLens } = useAppState();
  const [chosen, setChosen] = useState(RECOMMENDED);

  const choose = (id) => {
    setLens(id);
    navigate('/onboard/watchlist');
  };

  return (
    <div className="fade-in" style={{ padding: '24px 22px 36px' }}>
      <MetaLabel>Step 2 of 3 · Pick a lens</MetaLabel>
      <div
        style={{
          fontFamily: fonts.display,
          fontSize: 26,
          color: V2.ink,
          marginTop: 10,
          lineHeight: 1.25,
        }}
      >
        Based on your self-portrait, we suggest the Value Lens.
      </div>
      <BodyText size={13} style={{ marginTop: 14 }}>
        A lens shapes the questions we&apos;ll ask — never the answer. Switch any time.
      </BodyText>

      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {LENSES.map((l) => {
          const rec = l.id === RECOMMENDED;
          const active = l.id === chosen;
          return (
            <button
              key={l.id}
              onClick={() => setChosen(l.id)}
              style={{
                borderRadius: 14,
                padding: 14,
                textAlign: 'left',
                width: '100%',
                background: active ? V2.sageWash : V2.card,
                border: `${active ? 1.5 : 1}px solid ${active ? V2.sage : V2.hairline}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <div style={{ fontFamily: fonts.display, fontSize: 17, color: V2.ink }}>
                  {l.name}
                </div>
                {rec && (
                  <Pill fill={V2.sage} color={V2.card} style={{ fontSize: 10 }}>
                    Suggested
                  </Pill>
                )}
              </div>
              <BodyText size={12.5} style={{ marginTop: 6 }}>
                {l.desc}
              </BodyText>
              {rec && (
                <div
                  style={{
                    marginTop: 10,
                    padding: 10,
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.6)',
                    fontFamily: fonts.display,
                    fontSize: 12.5,
                    fontStyle: 'italic',
                    color: V2.sageDeep,
                    lineHeight: 1.4,
                  }}
                >
                  {WHY}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
        <GhostButton style={{ flex: 1 }} onClick={() => choose(chosen)}>
          Browse all
        </GhostButton>
        <PrimaryButton style={{ flex: 1.3 }} onClick={() => choose(chosen)}>
          Use {lensById(chosen).name.replace('The ', '')}
        </PrimaryButton>
      </div>
    </div>
  );
}
