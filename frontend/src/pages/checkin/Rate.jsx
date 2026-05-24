import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, BodyText, Card, PrimaryButton } from '../../components/ui.jsx';
import { useAppState } from '../../state/AppState.jsx';

const FEELINGS = [
  'anxious',
  'scared',
  'calm',
  'hopeful',
  'numb',
  'angry',
  'tired',
  'excited',
  'tempted',
  'reassured',
];

const DESCRIPTORS = {
  1: 'really shaken',
  2: 'rattled',
  3: 'on edge',
  4: 'shaken, but breathing',
  5: 'unsettled',
  6: 'finding footing',
  7: 'mostly steady',
  8: 'calm',
  9: 'clear',
  10: 'completely calm',
};

export default function Rate() {
  const navigate = useNavigate();
  const { addPulse } = useAppState();
  const [value, setValue] = useState(4);
  const [selected, setSelected] = useState(() => new Set(['anxious', 'tired', 'tempted']));
  const [note, setNote] = useState('');

  const toggle = (f) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(f)) next.delete(f);
      else next.add(f);
      return next;
    });

  const save = () => {
    addPulse({
      value,
      feelings: [...selected],
      note,
      date: 'Today',
      why: 'QQQ down 4.2%',
    });
    navigate('/checkin/saved', { state: { value } });
  };

  return (
    <div className="fade-in" style={{ padding: '18px 22px 28px' }}>
      <button
        onClick={() => navigate('/today')}
        style={{
          background: 'transparent',
          border: 'none',
          color: V2.inkMute,
          fontFamily: fonts.body,
          fontSize: 13,
          fontWeight: 500,
          padding: 0,
        }}
      >
        ‹ Today
      </button>

      {/* context */}
      <Card
        fill={V2.cardWarm}
        border={false}
        style={{ marginTop: 14, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            flexShrink: 0,
            background: V2.sandSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: fonts.display,
            fontSize: 14,
            color: V2.sandDeep,
            fontWeight: 500,
          }}
        >
          QQQ
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: fonts.display, fontSize: 14, color: V2.ink, lineHeight: 1.25 }}>
            QQQ is down <b>4.2%</b> today.
          </div>
          <BodyText size={11.5} style={{ marginTop: 2 }}>
            You started this check-in moments ago.
          </BodyText>
        </div>
      </Card>

      <div
        style={{
          fontFamily: fonts.display,
          fontSize: 32,
          color: V2.ink,
          marginTop: 24,
          lineHeight: 1.1,
          letterSpacing: -0.4,
        }}
      >
        How are you, right now?
      </div>
      <BodyText size={13} style={{ marginTop: 8 }}>
        One to ten. Whatever the number is, it&apos;s the right one.
      </BodyText>

      {/* big number */}
      <div style={{ marginTop: 22, textAlign: 'center' }}>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 92,
            fontWeight: 300,
            color: V2.sageDeep,
            lineHeight: 1,
            letterSpacing: -2,
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 16,
            fontStyle: 'italic',
            color: V2.inkSoft,
            marginTop: 4,
          }}
        >
          {DESCRIPTORS[value]}
        </div>
      </div>

      {/* 1-10 dots */}
      <div style={{ marginTop: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
          {Array.from({ length: 10 }).map((_, i) => {
            const n = i + 1;
            const on = n === value;
            return (
              <button
                key={n}
                onClick={() => setValue(n)}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  background: 'transparent',
                  border: 'none',
                  padding: '4px 0',
                }}
              >
                <div
                  style={{
                    width: on ? 22 : 14,
                    height: on ? 22 : 14,
                    borderRadius: '50%',
                    background: on ? V2.sage : 'transparent',
                    border: `1.5px solid ${on ? V2.sage : V2.inkFaint}`,
                    transition: 'all .2s',
                  }}
                />
                <div
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 10,
                    fontWeight: on ? 700 : 500,
                    color: on ? V2.sageDeep : V2.inkMute,
                    letterSpacing: 0.3,
                  }}
                >
                  {n}
                </div>
              </button>
            );
          })}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 8,
            fontFamily: fonts.body,
            fontSize: 11,
            color: V2.inkMute,
          }}
        >
          <span style={{ fontStyle: 'italic' }}>really shaken</span>
          <span style={{ fontStyle: 'italic' }}>completely calm</span>
        </div>
      </div>

      {/* feeling chips */}
      <div style={{ marginTop: 26 }}>
        <MetaLabel size={10}>If you can name it</MetaLabel>
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {FEELINGS.map((f) => {
            const on = selected.has(f);
            return (
              <button
                key={f}
                onClick={() => toggle(f)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  background: on ? V2.sage : V2.card,
                  border: `1px solid ${on ? V2.sage : V2.hairlineMid}`,
                  color: on ? V2.card : V2.inkSoft,
                  fontFamily: fonts.body,
                  fontSize: 12.5,
                  fontWeight: 500,
                  letterSpacing: 0.1,
                  fontStyle: 'italic',
                }}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* vent space */}
      <div style={{ marginTop: 22 }}>
        <MetaLabel size={10}>A few words, for you</MetaLabel>
        <Card style={{ marginTop: 8, padding: 14, minHeight: 110 }}>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Whatever&rsquo;s on your mind…"
            rows={4}
            style={{
              width: '100%',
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
        <BodyText size={10.5} color={V2.inkMute} style={{ marginTop: 8, textAlign: 'center' }}>
          This stays on your device. We don&apos;t read it.
        </BodyText>
      </div>

      <div style={{ marginTop: 22 }}>
        <PrimaryButton style={{ padding: '16px 22px', fontSize: 15 }} onClick={save}>
          Save check-in
        </PrimaryButton>
      </div>
    </div>
  );
}
