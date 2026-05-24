import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { Blob, MetaLabel, BodyText, PrimaryButton, GhostButton } from '../../components/ui.jsx';

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div
      className="fade-in"
      style={{
        padding: '40px 22px 36px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <div style={{ position: 'relative', height: 200, marginTop: 20 }}>
        <Blob
          w={200}
          h={200}
          color={V2.sageWash}
          style={{ position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)' }}
        />
        <Blob
          w={120}
          h={120}
          color={V2.sandSoft}
          style={{ position: 'absolute', left: '32%', top: 40, opacity: 0.7 }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: fonts.display,
            fontSize: 60,
            fontStyle: 'italic',
            color: V2.sageDeep,
            fontWeight: 300,
          }}
        >
          ?
        </div>
      </div>

      <div style={{ marginTop: 32, textAlign: 'center' }}>
        <MetaLabel color={V2.sage}>Welcome</MetaLabel>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 36,
            color: V2.ink,
            marginTop: 10,
            lineHeight: 1.1,
            letterSpacing: -0.4,
          }}
        >
          A pause, before the trade.
        </div>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 18,
            fontStyle: 'italic',
            color: V2.inkSoft,
            marginTop: 14,
            lineHeight: 1.35,
            maxWidth: 280,
            marginInline: 'auto',
          }}
        >
          Three short steps to set up the gentle parts. None of them ask about your money.
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton
          style={{ padding: '16px 22px', fontSize: 15 }}
          onClick={() => navigate('/onboard/self-portrait')}
        >
          Begin
        </PrimaryButton>
        <GhostButton color={V2.inkMute} border="transparent" onClick={() => navigate('/today')}>
          I&apos;m just looking around
        </GhostButton>
      </div>

      <BodyText size={10.5} color={V2.inkMute} style={{ marginTop: 16, textAlign: 'center' }}>
        We don&apos;t ask risk tolerance, income or time horizon. Those are your private business.
      </BodyText>
    </div>
  );
}
