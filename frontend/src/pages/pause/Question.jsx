import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, HeroLine, Card, Pill, Dot, Blob, GhostButton, PrimaryButton } from '../../components/ui.jsx';
import { usePause } from '../../state/pause.jsx';
import { useAppState } from '../../state/AppState.jsx';
import { lensById, LENSES } from '../../data/lenses.js';

export default function Question() {
  const navigate = useNavigate();
  const pause = usePause();
  const { lens } = useAppState();
  const activeLens = lensById(lens) || LENSES[0];
  const questions = activeLens.questions;
  const ticker = pause.draft.ticker || pause.draft.parsed?.ticker || 'this';

  const [idx, setIdx] = useState(0);
  const total = questions.length;
  const question = questions[idx].replace(/\bthis\b/i, ticker !== 'this' ? ticker : 'this');
  const answer = pause.draft.answers[idx] || '';

  const lensTag = activeLens.name.replace('The ', '').replace(' Lens', '');

  const next = () => {
    if (idx < total - 1) setIdx((i) => i + 1);
    else navigate('/pause/logged');
  };
  const back = () => {
    if (idx > 0) setIdx((i) => i - 1);
    else navigate('/pause/parsed');
  };

  return (
    <div className="fade-in" style={{ padding: '24px 22px 28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <MetaLabel>
          Question {idx + 1} of {total}
        </MetaLabel>
        <Pill fill={V2.sageWash} color={V2.sageDeep}>
          <Dot color={V2.sage} size={6} /> {lensTag} lens
        </Pill>
      </div>

      {/* progress bars */}
      <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
        {questions.map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 2,
              background: i <= idx ? V2.sage : V2.sageSoft,
              transition: 'background .3s',
            }}
          />
        ))}
      </div>

      <Card style={{ marginTop: 24, padding: 22, position: 'relative', overflow: 'hidden' }}>
        <Blob
          w={90}
          h={90}
          color={V2.sageWash}
          style={{ position: 'absolute', right: -22, top: -22, opacity: 0.8 }}
        />
        <MetaLabel color={V2.sage} style={{ position: 'relative' }}>
          {activeLens.name}
        </MetaLabel>
        <HeroLine size={24} style={{ marginTop: 10, position: 'relative' }}>
          {question}
        </HeroLine>
      </Card>

      <Card fill={V2.cardWarm} border={false} style={{ marginTop: 14, padding: 16, minHeight: 130 }}>
        <MetaLabel color={V2.inkMute}>Your answer · no rush</MetaLabel>
        <textarea
          value={answer}
          onChange={(e) => pause.setAnswer(idx, e.target.value)}
          placeholder="Write as little or as much as you like…"
          rows={4}
          style={{
            width: '100%',
            marginTop: 10,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: fonts.display,
            fontSize: 15,
            fontStyle: 'italic',
            color: V2.ink,
            lineHeight: 1.5,
          }}
        />
      </Card>

      <div
        style={{
          marginTop: 22,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <GhostButton
          color={V2.inkMute}
          border="transparent"
          style={{ width: 'auto', paddingLeft: 4 }}
          onClick={back}
        >
          Back
        </GhostButton>
        <PrimaryButton style={{ width: 'auto', paddingLeft: 28, paddingRight: 28 }} onClick={next}>
          {idx < total - 1 ? 'Next question →' : 'Done →'}
        </PrimaryButton>
      </div>
    </div>
  );
}
