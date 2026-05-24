import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, HeroLine, BodyText, Card, Pill, Dot, Blob, PrimaryButton } from '../../components/ui.jsx';
import { usePause } from '../../state/pause.jsx';

export default function Intent() {
  const navigate = useNavigate();
  const pause = usePause();
  const { intent, ticker } = pause.draft;

  const placeholder = ticker
    ? `What are you considering with ${ticker}? Say it in your own words…`
    : 'What are you considering? Say it in your own words…';

  return (
    <div className="fade-in" style={{ padding: '24px 22px 28px' }}>
      <MetaLabel>Reflect · Step 1 of 4</MetaLabel>
      <HeroLine size={28} style={{ marginTop: 12 }}>
        Tell me what you&apos;re considering.
      </HeroLine>
      <BodyText size={13} style={{ marginTop: 8 }}>
        No buy or sell button yet — just words. Speak it, type it, or share a screenshot.
      </BodyText>

      <Card style={{ marginTop: 22, padding: 18, minHeight: 170 }}>
        <textarea
          autoFocus
          value={intent}
          onChange={(e) => pause.setIntent(e.target.value)}
          placeholder={placeholder}
          rows={5}
          style={{
            width: '100%',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: fonts.body,
            fontSize: 15,
            color: V2.ink,
            lineHeight: 1.55,
          }}
        />
      </Card>

      <div style={{ marginTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Pill>
          <Dot color={V2.sage} size={6} /> Voice
        </Pill>
        <Pill>
          <Dot color={V2.sage} size={6} /> Screenshot
        </Pill>
        <Pill>
          <Dot color={V2.sage} size={6} /> Type
        </Pill>
      </div>

      <div
        style={{
          marginTop: 22,
          padding: 14,
          background: V2.sageWash,
          borderRadius: 14,
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start',
        }}
      >
        <Blob w={28} h={28} color={V2.sage} style={{ flexShrink: 0, marginTop: 2 }} />
        <BodyText size={12.5} color={V2.sageDeep}>
          Whatever you write here stays on this device. We don&apos;t see your account, your portfolio,
          or your balance.
        </BodyText>
      </div>

      <div style={{ marginTop: 22 }}>
        <PrimaryButton
          style={{ opacity: intent.trim() ? 1 : 0.5 }}
          disabled={!intent.trim()}
          onClick={() => navigate('/pause/parsed')}
        >
          Continue when you&apos;re ready
        </PrimaryButton>
      </div>
    </div>
  );
}
