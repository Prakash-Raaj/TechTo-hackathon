import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../theme/tokens.js';
import { MetaLabel, BodyText, Card, Blob, Pill, Dot } from '../components/ui.jsx';
import { useAppState } from '../state/AppState.jsx';
import { lensById } from '../data/lenses.js';
import { usePause } from '../state/pause.jsx';

export default function Reflect() {
  const navigate = useNavigate();
  const { lens } = useAppState();
  const pause = usePause();
  const activeLens = lensById(lens);

  const startPause = () => {
    pause.clear();
    navigate('/pause/intent');
  };

  return (
    <div className="fade-in" style={{ padding: '24px 22px 28px' }}>
      <MetaLabel>Reflect</MetaLabel>
      <div
        style={{
          fontFamily: fonts.display,
          fontSize: 28,
          color: V2.ink,
          marginTop: 8,
          lineHeight: 1.15,
        }}
      >
        Take a moment.
      </div>
      <BodyText size={13} style={{ marginTop: 8 }}>
        Two ways in. Think a decision through, or simply name how you feel right now.
      </BodyText>

      {/* Pause flow entry */}
      <Card
        fill={V2.sage}
        border={false}
        style={{ marginTop: 18, padding: 18, position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
        onClick={startPause}
      >
        <Blob
          w={140}
          h={140}
          color="rgba(255,255,255,0.08)"
          style={{ position: 'absolute', right: -36, top: -40 }}
        />
        <MetaLabel color="rgba(220,227,220,0.75)">A pause, before the trade</MetaLabel>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 22,
            color: V2.card,
            marginTop: 8,
            lineHeight: 1.25,
            position: 'relative',
          }}
        >
          Reflect on a decision
        </div>
        <BodyText size={12.5} color="rgba(255,255,255,0.85)" style={{ marginTop: 6 }}>
          Tell us what you&apos;re considering. We&apos;ll ask, never tell.
        </BodyText>
        <div
          style={{
            marginTop: 14,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: V2.card,
            fontFamily: fonts.body,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Begin a reflection →
        </div>
        {activeLens && (
          <Pill
            fill="rgba(255,255,255,0.16)"
            color={V2.card}
            style={{ position: 'absolute', top: 16, right: 16, fontSize: 10 }}
          >
            <Dot color={V2.sand} size={6} /> {activeLens.name.replace('The ', '')}
          </Pill>
        )}
      </Card>

      {/* Pulse check-in entry */}
      <Card
        fill={V2.sageWash}
        border={false}
        style={{ marginTop: 12, padding: 18, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
        onClick={() => navigate('/checkin/rate')}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            background: V2.card,
            border: `1px solid ${V2.sageSoft}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: fonts.display,
            fontSize: 22,
            color: V2.sageDeep,
            fontStyle: 'italic',
            fontWeight: 300,
            flexShrink: 0,
          }}
        >
          ?
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: fonts.display, fontSize: 17, color: V2.ink, lineHeight: 1.2 }}>
            A pulse check-in
          </div>
          <BodyText size={11.5} color={V2.sageDeep} style={{ marginTop: 2 }}>
            Rate how you&apos;re feeling, one to ten. No questions follow unless you want them.
          </BodyText>
        </div>
        <div style={{ fontFamily: fonts.body, fontSize: 16, color: V2.sageDeep }}>→</div>
      </Card>

      <button
        onClick={() => navigate('/pulse-history')}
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
        View your pulse history →
      </button>

      <BodyText size={10.5} color={V2.inkMute} style={{ marginTop: 18, textAlign: 'center' }}>
        Whatever you write stays on your device. We don&apos;t read it.
      </BodyText>
    </div>
  );
}
