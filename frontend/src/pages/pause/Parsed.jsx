import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, HeroLine, BodyText, Card, Dot, GhostButton, PrimaryButton } from '../../components/ui.jsx';
import { usePause } from '../../state/pause.jsx';
import { parseIntent } from '../../data/parseIntent.js';
import { lensById } from '../../data/lenses.js';
import { useAppState } from '../../state/AppState.jsx';

export default function Parsed() {
  const navigate = useNavigate();
  const pause = usePause();
  const { lens } = useAppState();
  const { intent, ticker } = pause.draft;

  const parsed = useMemo(() => parseIntent(intent, ticker), [intent, ticker]);

  useEffect(() => {
    pause.setParsed(parsed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parsed]);

  // Redirect back if user landed here without an intent.
  useEffect(() => {
    if (!intent.trim()) navigate('/pause/intent', { replace: true });
  }, [intent, navigate]);

  const rows = [
    ['Action', parsed.action],
    ['What', parsed.ticker],
    ['Amount', parsed.amount],
    ['Horizon', parsed.horizon],
    ['Feeling', parsed.feeling],
  ];

  const questionCount = (lensById(lens)?.questions.length) || 3;

  return (
    <div className="fade-in" style={{ padding: '24px 22px 28px' }}>
      <MetaLabel>Reflect · Step 2 of 4</MetaLabel>
      <HeroLine size={26} style={{ marginTop: 12 }}>
        Here&apos;s what I heard.
      </HeroLine>
      <BodyText size={13} style={{ marginTop: 8 }}>
        Edit anything that doesn&apos;t feel right before we go further.
      </BodyText>

      <Card style={{ marginTop: 22, padding: '6px 18px' }}>
        {rows.map(([k, v], i) => (
          <div
            key={k}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
              padding: '14px 0',
              borderBottom: i === rows.length - 1 ? 'none' : `1px solid ${V2.hairline}`,
            }}
          >
            <div style={{ fontFamily: fonts.body, fontSize: 12.5, color: V2.inkMute, fontWeight: 500 }}>
              {k}
            </div>
            <div
              style={{
                fontFamily: fonts.display,
                fontSize: 16,
                color: V2.ink,
                textAlign: 'right',
              }}
            >
              {v}
            </div>
          </div>
        ))}
      </Card>

      {parsed.hasUrgency && (
        <Card
          fill={V2.warnSoft}
          border={false}
          style={{ marginTop: 14, padding: 14, display: 'flex', gap: 10, alignItems: 'center' }}
        >
          <Dot color={V2.warn} size={8} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: V2.warn }}>
              A note, not a verdict
            </div>
            <BodyText size={12} color={V2.inkSoft} style={{ marginTop: 2 }}>
              The language you used suggests urgency. We&apos;ll keep that in mind as we ask questions.
            </BodyText>
          </div>
        </Card>
      )}

      <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
        <GhostButton style={{ flex: 1 }} onClick={() => navigate('/pause/intent')}>
          Edit
        </GhostButton>
        <PrimaryButton style={{ flex: 1.4 }} onClick={() => navigate('/pause/question')}>
          Ask me {questionCount} questions
        </PrimaryButton>
      </div>
    </div>
  );
}
