import { useState } from 'react';
import { V2, fonts } from '../theme/tokens.js';
import { HeroLine, BodyText, Card, Pill, Dot } from '../components/ui.jsx';
import { useAppState } from '../state/AppState.jsx';

const SEED = [
  { date: 'Friday', time: '6:15p', intent: 'Sell all of QQQ', feeling: 'anxious', lens: 'couch', outcome: 'passed' },
  { date: 'Tuesday', time: '12:30p', intent: 'Average down TSLA', feeling: 'regret', lens: 'trend', outcome: 'proceeded' },
  { date: 'Last week', time: '8:01a', intent: 'Buy SHOP at earnings', feeling: 'urgent', lens: 'trend', outcome: 'proceeded' },
  { date: 'Last week', time: '10:11a', intent: 'Rotate to bonds', feeling: 'calm', lens: 'couch', outcome: 'sleeping on it' },
];

const FILTERS = ['All', 'Urgent', 'Anxious', 'Regret'];

export default function Journal() {
  const { journal } = useAppState();
  const [filter, setFilter] = useState('All');

  const own = journal.map((j) => ({
    date: j.date,
    time: j.time,
    intent: j.intent,
    feeling: j.feeling,
    lens: j.lens,
    outcome: j.outcome,
    current: true,
  }));
  const all = [...own, ...SEED];

  const items =
    filter === 'All' ? all : all.filter((it) => it.feeling?.toLowerCase() === filter.toLowerCase());

  const countFor = (f) => all.filter((it) => it.feeling?.toLowerCase() === f.toLowerCase()).length;

  return (
    <div className="fade-in" style={{ padding: '24px 22px 28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <HeroLine size={26}>Your decisions</HeroLine>
        <Pill fill={V2.cardWarm}>April</Pill>
      </div>
      <BodyText size={12.5} style={{ marginTop: 4 }}>
        {all.length} reflections this month ·{' '}
        {all.filter((i) => i.outcome === 'proceeded' || i.outcome === 'acted').length} acted,{' '}
        {all.filter((i) => /sleep|pass/.test(i.outcome)).length} paused.
      </BodyText>

      <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
        {FILTERS.map((f) => {
          const on = filter === f;
          const count = f === 'All' ? null : countFor(f);
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{ background: 'transparent', border: 'none', padding: 0 }}
            >
              <Pill fill={on ? V2.sage : V2.cardWarm} color={on ? V2.card : V2.inkSoft}>
                {f}
                {count != null ? ` · ${count}` : ''}
              </Pill>
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.length === 0 && (
          <BodyText size={13} color={V2.inkMute} style={{ textAlign: 'center', padding: '20px 0' }}>
            Nothing here yet.
          </BodyText>
        )}
        {items.map((it, i) => (
          <Card
            key={i}
            fill={it.current ? V2.sageWash : V2.card}
            pad={14}
            radius={14}
            style={{
              borderColor: it.current ? V2.sage : V2.hairline,
              borderWidth: it.current ? 1.5 : 1,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: fonts.label,
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: 1.4,
                  textTransform: 'uppercase',
                  color: V2.inkMute,
                }}
              >
                {it.date}
                {it.time ? ` · ${it.time}` : ''}
              </span>
              <Pill fill={V2.card} color={V2.inkSoft} style={{ fontSize: 10, padding: '3px 9px' }}>
                {it.outcome}
              </Pill>
            </div>
            <div style={{ fontFamily: fonts.display, fontSize: 17, color: V2.ink, marginTop: 6, lineHeight: 1.25 }}>
              {it.intent}
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
              {it.feeling && (
                <Pill fill={V2.warnSoft} color={V2.warn} style={{ fontSize: 11 }}>
                  <Dot color={V2.warn} size={5} /> {it.feeling}
                </Pill>
              )}
              {it.lens && (
                <Pill fill={V2.sageSoft} color={V2.sageDeep} style={{ fontSize: 11 }}>
                  <Dot color={V2.sage} size={5} /> {it.lens} lens
                </Pill>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
