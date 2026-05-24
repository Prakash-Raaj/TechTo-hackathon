import { useLocation, useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, BodyText, Card, Blob, PrimaryButton, GhostButton } from '../../components/ui.jsx';

const PULSE_30 = [
  6, 7, 5, 8, 7, 4, 3, 5, 6, 7, 8, 6, 5, 4, 3, 2, 3, 5, 6, 7, 6, 5, 6, 7, 8, 6, 5, 4, 3, 4,
];

export default function Saved() {
  const navigate = useNavigate();
  const location = useLocation();
  const value = location.state?.value ?? 4;

  return (
    <div
      className="fade-in"
      style={{
        minHeight: '100vh',
        background: `linear-gradient(180deg, ${V2.sageWash} 0%, ${V2.page} 60%)`,
        padding: '56px 22px 28px',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ position: 'relative', width: 110, height: 110, margin: '0 auto' }}>
          <Blob w={110} h={110} color={V2.sageSoft} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: fonts.display,
              fontSize: 44,
              color: V2.sageDeep,
              fontStyle: 'italic',
              fontWeight: 300,
            }}
          >
            {value}
          </div>
        </div>
        <div style={{ fontFamily: fonts.display, fontSize: 28, color: V2.ink, marginTop: 18, lineHeight: 1.15 }}>
          Logged. Take a breath.
        </div>
        <BodyText size={13} style={{ marginTop: 10, maxWidth: 280, marginInline: 'auto' }}>
          Whatever you&apos;re feeling, you don&apos;t have to act on it. You can sit with it a minute.
        </BodyText>
      </div>

      {/* gentle context */}
      <Card style={{ marginTop: 26, padding: 16 }}>
        <MetaLabel>Quietly noticed</MetaLabel>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 16,
            fontStyle: 'italic',
            color: V2.ink,
            marginTop: 8,
            lineHeight: 1.45,
          }}
        >
          You rated yourself a 3 the last time QQQ dropped this much. You waited four days, then
          bought.
        </div>

        <div style={{ marginTop: 14, padding: 12, background: V2.cardWarm, borderRadius: 12 }}>
          <MetaLabel size={9.5}>Your pulse · last 30 days</MetaLabel>
          <div style={{ display: 'flex', gap: 4, marginTop: 10, alignItems: 'flex-end', height: 38 }}>
            {PULSE_30.map((v, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${v * 10}%`,
                  background: v <= 4 ? V2.sand : v >= 8 ? V2.sage : V2.sageMid,
                  borderRadius: 2,
                  opacity: 0.85,
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 6,
              fontFamily: fonts.body,
              fontSize: 9.5,
              color: V2.inkMute,
            }}
          >
            <span>4 weeks ago</span>
            <span>today</span>
          </div>
        </div>
      </Card>

      <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton
          fill={V2.card}
          color={V2.sageDeep}
          style={{ border: `1px solid ${V2.sage}` }}
          onClick={() => navigate('/ticker/QQQ')}
        >
          Reflect on QQQ now
        </PrimaryButton>
        <PrimaryButton fill={V2.sage} onClick={() => navigate('/today')}>
          Sit with it · back to Today
        </PrimaryButton>
        <GhostButton color={V2.inkMute} border="transparent" onClick={() => navigate('/pulse-history')}>
          See my pulse history
        </GhostButton>
      </div>

      <BodyText size={10.5} color={V2.inkMute} style={{ marginTop: 18, textAlign: 'center' }}>
        Three minutes is often enough to know.
      </BodyText>
    </div>
  );
}
