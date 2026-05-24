import { useNavigate, useParams } from 'react-router-dom';
import { V2, fonts } from '../theme/tokens.js';
import {
  MetaLabel,
  BodyText,
  Card,
  Pill,
  Blob,
  GentleSpark,
  PulseDot,
  PrimaryButton,
  GhostButton,
} from '../components/ui.jsx';
import { tickerInfo } from '../data/market.js';
import { useAppState } from '../state/AppState.jsx';
import { lensById } from '../data/lenses.js';
import { usePause } from '../state/pause.jsx';

const PAST = [
  { date: 'Mar 24', outcome: 'sleeping', intent: 'Buy half a position', feeling: 'urgent' },
  { date: 'Feb 8', outcome: 'passed', intent: 'Sell on earnings', feeling: 'anxious' },
  { date: 'Jan 19', outcome: 'acted', intent: 'Open a starter position', feeling: null },
];

export default function TickerDetail() {
  const navigate = useNavigate();
  const { symbol } = useParams();
  const tk = decodeURIComponent(symbol);
  const info = tickerInfo(tk);
  const { lens, watchlist, removeTicker } = useAppState();
  const pause = usePause();
  const lensName = lens ? lensById(lens)?.name.replace('The ', '').replace(' Lens', '') : 'value';
  const inWatchlist = watchlist.includes(tk);

  if (!info) {
    return (
      <div style={{ padding: 24 }}>
        <button
          onClick={() => navigate('/today')}
          style={{ background: 'transparent', border: 'none', color: V2.inkMute, fontSize: 13 }}
        >
          ‹ Today
        </button>
        <BodyText style={{ marginTop: 20 }}>We don&apos;t have data for {tk}.</BodyText>
      </div>
    );
  }

  const startReflection = () => {
    pause.clear();
    pause.setTicker(tk);
    navigate('/pause/intent');
  };

  return (
    <div className="fade-in" style={{ padding: '18px 18px 28px' }}>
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

      {/* header */}
      <div
        style={{
          marginTop: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <div>
          <MetaLabel>
            {tk} · {info.exchange}
          </MetaLabel>
          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 32,
              color: V2.ink,
              lineHeight: 1.05,
              marginTop: 4,
            }}
          >
            {info.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
            <div style={{ fontFamily: fonts.display, fontSize: 26, color: V2.ink, lineHeight: 1 }}>
              {info.price}
            </div>
            <Pill
              fill={info.pos ? V2.sageWash : V2.sandSoft}
              color={info.pos ? V2.sage : V2.sandDeep}
              style={{ fontSize: 11 }}
            >
              {info.pos ? '↗' : '↘'} {info.delta} · 5d
            </Pill>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
            <PulseDot size={5} />
            <div style={{ fontFamily: fonts.body, fontSize: 10.5, color: V2.inkMute }}>
              Updated moments ago
            </div>
          </div>
        </div>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: `1px solid ${V2.hairlineMid}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: inWatchlist ? V2.sand : V2.inkSoft,
            fontSize: 16,
          }}
        >
          ★
        </div>
      </div>

      {/* chart */}
      <Card style={{ marginTop: 16, padding: 14 }}>
        <GentleSpark
          w={320}
          h={110}
          color={info.pos ? V2.sage : V2.sandDeep}
          fill={info.pos ? V2.sageWash : V2.sandSoft}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
          {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map((p) => (
            <Pill
              key={p}
              fill={p === '1W' ? V2.sage : 'transparent'}
              color={p === '1W' ? V2.card : V2.inkMute}
              style={{ fontSize: 10.5, padding: '4px 11px' }}
            >
              {p}
            </Pill>
          ))}
        </div>
      </Card>

      {/* gentle prompt */}
      <Card
        fill={V2.sageWash}
        border={false}
        style={{ marginTop: 14, padding: 16, position: 'relative', overflow: 'hidden' }}
      >
        <Blob
          w={120}
          h={120}
          color="rgba(74,92,80,0.10)"
          style={{ position: 'absolute', right: -34, top: -34 }}
        />
        <MetaLabel color={V2.sageDeep}>Why this might be on your mind</MetaLabel>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 18,
            color: V2.ink,
            lineHeight: 1.35,
            marginTop: 8,
            position: 'relative',
          }}
        >
          A {info.delta} week tends to compress your decision window. A {lensName} lens would ask:
        </div>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 16,
            fontStyle: 'italic',
            color: V2.sageDeep,
            marginTop: 10,
            lineHeight: 1.4,
            position: 'relative',
          }}
        >
          &ldquo;What changed about the business — or just the price?&rdquo;
        </div>
      </Card>

      <div style={{ marginTop: 14 }}>
        <PrimaryButton style={{ padding: '16px 22px', fontSize: 15 }} onClick={startReflection}>
          Reflect on {tk} →
        </PrimaryButton>
      </div>

      {/* past reflections */}
      <div style={{ marginTop: 22 }}>
        <MetaLabel>Your past reflections on {tk}</MetaLabel>
        <Card pad={0} style={{ marginTop: 10, overflow: 'hidden' }}>
          {PAST.map((r, i) => (
            <div
              key={i}
              style={{
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                borderBottom: i === PAST.length - 1 ? 'none' : `1px solid ${V2.hairline}`,
              }}
            >
              <div
                style={{
                  width: 52,
                  fontFamily: fonts.body,
                  fontSize: 11,
                  color: V2.inkMute,
                  fontWeight: 500,
                }}
              >
                {r.date}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: fonts.display, fontSize: 14, color: V2.ink, lineHeight: 1.2 }}>
                  {r.intent}
                </div>
                {r.feeling && (
                  <Pill
                    fill={V2.warnSoft}
                    color={V2.warn}
                    style={{ fontSize: 10, marginTop: 4, padding: '2px 8px' }}
                  >
                    {r.feeling}
                  </Pill>
                )}
              </div>
              <div
                style={{
                  fontFamily: fonts.body,
                  fontSize: 11,
                  fontWeight: 600,
                  color: V2.inkSoft,
                  textAlign: 'right',
                }}
              >
                {r.outcome}
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* secondary actions */}
      <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
        <GhostButton style={{ flex: 1, fontSize: 12, padding: '12px 16px' }} onClick={startReflection}>
          Add to my plan
        </GhostButton>
        <GhostButton
          color={V2.inkMute}
          border={V2.hairline}
          style={{ flex: 1, fontSize: 12, padding: '12px 16px' }}
          onClick={() => {
            removeTicker(tk);
            navigate('/today');
          }}
        >
          Remove
        </GhostButton>
      </div>

      <BodyText size={10.5} color={V2.inkMute} style={{ marginTop: 14, textAlign: 'center' }}>
        Public-market price data. Not a recommendation.
      </BodyText>
    </div>
  );
}
