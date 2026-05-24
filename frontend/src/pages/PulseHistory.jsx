import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../theme/tokens.js';
import { MetaLabel, BodyText, Card, Pill, Blob } from '../components/ui.jsx';
import { useAppState } from '../state/AppState.jsx';

const GRID = [
  [7, 6, 8, 5, 4, 7, 6],
  [5, 4, 3, 2, 3, 5, 6],
  [7, 8, 7, 6, 8, 7, 7],
  [5, 6, 4, 3, 4, 5, 6],
  [6, 7, 5, 5, 7, 8, 7],
];
const WEEK_LABELS = ['Mar 10', 'Mar 17', 'Mar 24', 'Mar 31', 'Apr 7'];

const colorFor = (v) => {
  if (v <= 3) return V2.sand;
  if (v <= 5) return V2.sandSoft;
  if (v <= 7) return V2.sageSoft;
  return V2.sage;
};

const SEED_ENTRIES = [
  { d: 'Yesterday', value: 6, why: 'Quiet day', feelings: ['calm'] },
  { d: 'Friday', value: 3, why: 'NVDA earnings', feelings: ['tempted'] },
  { d: 'Thursday', value: 7, why: '—', feelings: ['reassured'] },
];

export default function PulseHistory() {
  const navigate = useNavigate();
  const { pulse } = useAppState();

  const entries = [
    ...pulse.map((p) => ({
      d: p.date || 'Today',
      value: p.value,
      why: p.why || '—',
      feelings: p.feelings || [],
    })),
    ...SEED_ENTRIES,
  ];

  return (
    <div className="fade-in" style={{ padding: '24px 22px 28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <MetaLabel>Pulse · last five weeks</MetaLabel>
          <div style={{ fontFamily: fonts.display, fontSize: 26, color: V2.ink, marginTop: 6, lineHeight: 1.15 }}>
            How you&apos;ve been.
          </div>
        </div>
        <Pill fill={V2.sageWash} color={V2.sageDeep}>
          avg 5.8
        </Pill>
      </div>

      {/* grid */}
      <Card style={{ marginTop: 16, padding: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '40px repeat(7, 1fr)', gap: 8, alignItems: 'center' }}>
          <div />
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <div
              key={i}
              style={{ fontFamily: fonts.body, fontSize: 10, color: V2.inkMute, textAlign: 'center', fontWeight: 600 }}
            >
              {d}
            </div>
          ))}
          {GRID.map((week, wi) => (
            <div key={wi} style={{ display: 'contents' }}>
              <div style={{ fontFamily: fonts.body, fontSize: 10, color: V2.inkMute, fontWeight: 500 }}>
                {WEEK_LABELS[wi]}
              </div>
              {week.map((v, di) => (
                <div key={di} style={{ aspectRatio: '1 / 1', position: 'relative' }}>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 2,
                      borderRadius: 8,
                      background: colorFor(v),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: fonts.body,
                      fontSize: 11,
                      fontWeight: 700,
                      color: v <= 5 ? V2.sandDeep : V2.sageDeep,
                    }}
                  >
                    {v}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, justifyContent: 'center' }}>
          <span style={{ fontFamily: fonts.body, fontSize: 10.5, color: V2.inkMute, fontStyle: 'italic' }}>
            shaken
          </span>
          {[V2.sand, V2.sandSoft, V2.sageSoft, V2.sage].map((c, i) => (
            <div key={i} style={{ width: 18, height: 12, borderRadius: 4, background: c }} />
          ))}
          <span style={{ fontFamily: fonts.body, fontSize: 10.5, color: V2.inkMute, fontStyle: 'italic' }}>
            calm
          </span>
        </div>
      </Card>

      {/* quiet pattern */}
      <Card fill={V2.sageWash} border={false} style={{ marginTop: 14, padding: 16, position: 'relative', overflow: 'hidden' }}>
        <Blob w={120} h={120} color="rgba(74,92,80,0.10)" style={{ position: 'absolute', right: -28, top: -28 }} />
        <MetaLabel color={V2.sageDeep} style={{ position: 'relative' }}>
          A quiet pattern
        </MetaLabel>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 17,
            fontStyle: 'italic',
            color: V2.ink,
            marginTop: 8,
            lineHeight: 1.4,
            position: 'relative',
          }}
        >
          Your pulse tends to drop on Mondays. Three of your last five Monday check-ins came in below
          five.
        </div>
      </Card>

      {/* recent entries */}
      <div style={{ marginTop: 20 }}>
        <MetaLabel size={10}>Recent entries</MetaLabel>
        <Card pad={0} style={{ marginTop: 8, overflow: 'hidden' }}>
          {entries.map((e, i) => (
            <div
              key={i}
              style={{
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                borderBottom: i === entries.length - 1 ? 'none' : `1px solid ${V2.hairline}`,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: colorFor(e.value),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: fonts.display,
                  fontSize: 16,
                  fontWeight: 500,
                  color: e.value <= 5 ? V2.sandDeep : V2.sageDeep,
                  flexShrink: 0,
                }}
              >
                {e.value}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: fonts.display,
                    fontSize: 14,
                    color: V2.ink,
                    fontStyle: 'italic',
                    lineHeight: 1.2,
                  }}
                >
                  {e.feelings.length ? e.feelings.join(', ') : 'no words'}
                </div>
                <BodyText size={11} style={{ marginTop: 2 }}>
                  {e.d} · {e.why}
                </BodyText>
              </div>
              <div style={{ color: V2.inkMute, fontSize: 14 }}>›</div>
            </div>
          ))}
        </Card>
      </div>

      <button
        onClick={() => navigate('/checkin/rate')}
        style={{
          marginTop: 18,
          width: '100%',
          background: 'transparent',
          border: 'none',
          textAlign: 'center',
          fontFamily: fonts.body,
          fontSize: 12.5,
          fontWeight: 600,
          color: V2.sageDeep,
        }}
      >
        New check-in →
      </button>
    </div>
  );
}
