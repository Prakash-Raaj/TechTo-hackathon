import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { HeroLine, BodyText, Card, Blob, MetaLabel, PrimaryButton, GhostButton } from '../../components/ui.jsx';
import { usePause } from '../../state/pause.jsx';
import { useAppState } from '../../state/AppState.jsx';
import { lensById } from '../../data/lenses.js';

export default function Logged() {
  const navigate = useNavigate();
  const pause = usePause();
  const { lens, addJournalEntry } = useAppState();
  const saved = useRef(false);

  // Persist the reflection to the journal once, on mount.
  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    const { parsed, intent, answers } = pause.draft;
    addJournalEntry({
      date: 'Today',
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      intent: intent?.slice(0, 80) || 'A reflection',
      ticker: parsed?.ticker !== '—' ? parsed?.ticker : null,
      action: parsed?.action,
      feeling: parsed?.hasUrgency ? 'urgent' : 'calm',
      lens: lensById(lens)?.id || 'value',
      outcome: 'sleeping on it',
      answers,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = (outcome) => {
    pause.clear();
    if (outcome === 'journal') navigate('/journal');
    else navigate('/today');
  };

  return (
    <div
      className="fade-in"
      style={{
        padding: '48px 22px 28px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ position: 'relative', width: 96, height: 96 }}>
        <Blob w={96} h={96} color={V2.sageWash} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: fonts.body,
            fontSize: 32,
            color: V2.sage,
            fontWeight: 400,
          }}
        >
          ✓
        </div>
      </div>

      <HeroLine size={28} style={{ marginTop: 28 }}>
        Logged — never graded.
      </HeroLine>
      <BodyText size={14} style={{ marginTop: 12, maxWidth: 280 }}>
        Your reflection is saved to your journal. Whatever you decide next, the thinking is already
        done.
      </BodyText>

      <Card
        fill={V2.cardWarm}
        border={false}
        style={{ marginTop: 28, width: '100%', padding: 16, textAlign: 'left' }}
      >
        <MetaLabel>Your decision</MetaLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          <PrimaryButton onClick={() => finish('today')}>Proceed in my broker</PrimaryButton>
          <GhostButton onClick={() => finish('today')}>Sleep on it — re-ask in 24 hours</GhostButton>
          <GhostButton color={V2.inkMute} border="transparent" onClick={() => finish('journal')}>
            Pass and close
          </GhostButton>
        </div>
      </Card>

      <BodyText size={11.5} color={V2.inkMute} style={{ marginTop: 20, maxWidth: 280 }}>
        This app doesn&apos;t place trades. We never see your broker, your balance, or your portfolio.
      </BodyText>
    </div>
  );
}
