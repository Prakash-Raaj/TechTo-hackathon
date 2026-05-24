import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../theme/tokens.js';
import {
  MetaLabel,
  BodyText,
  Card,
  Pill,
  Ring,
  PulseDot,
} from '../components/ui.jsx';
import WatchRow from '../components/WatchRow.jsx';
import { useAppState } from '../state/AppState.jsx';
import { TICKERS, DEFAULT_WATCHLIST } from '../data/market.js';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function Today() {
  const navigate = useNavigate();
  const { watchlist } = useAppState();
  const symbols = watchlist.length ? watchlist : DEFAULT_WATCHLIST;
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="fade-in" style={{ padding: '20px 18px 28px' }}>
      {/* greeting */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <MetaLabel>{today}</MetaLabel>
          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 26,
              color: V2.ink,
              marginTop: 4,
              lineHeight: 1.1,
            }}
          >
            {greeting()}, Mara.
          </div>
        </div>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: V2.sageSoft,
            border: `1px solid ${V2.hairline}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: fonts.display,
            color: V2.sageDeep,
            fontSize: 16,
          }}
        >
          M
        </div>
      </div>

      {/* watchlist — the hero */}
      <Card pad={0} style={{ marginTop: 16, overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 16px',
            borderBottom: `1px solid ${V2.hairline}`,
            background: V2.cardWarm,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PulseDot />
            <MetaLabel size={10.5}>What you&apos;re watching</MetaLabel>
          </div>
          <div style={{ fontFamily: fonts.body, fontSize: 10, color: V2.inkMute, letterSpacing: 0.3 }}>
            Live · 9:42a
          </div>
        </div>
        {symbols.map((tk, i) => {
          const info = TICKERS[tk];
          if (!info) return null;
          return (
            <WatchRow
              key={tk}
              name={info.name}
              ticker={tk}
              price={info.price}
              delta={info.delta}
              pos={info.pos}
              focused={i === 0}
              last={i === symbols.length - 1}
              onClick={() => navigate(`/ticker/${encodeURIComponent(tk)}`)}
            />
          );
        })}
        <div
          style={{
            padding: '12px 16px',
            borderTop: `1px solid ${V2.hairline}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: V2.cardWarm,
          }}
        >
          <button
            onClick={() => navigate('/onboard/watchlist')}
            style={{
              fontFamily: fonts.body,
              fontSize: 12,
              color: V2.inkSoft,
              display: 'flex',
              gap: 8,
              background: 'transparent',
              border: 'none',
              padding: 0,
            }}
          >
            <span style={{ fontWeight: 600 }}>+</span> Add a stock
          </button>
          <div style={{ display: 'flex', gap: 6 }}>
            {['1D', '1W', '1M'].map((p) => (
              <Pill
                key={p}
                fill={p === '1W' ? V2.sage : 'transparent'}
                color={p === '1W' ? V2.card : V2.inkSoft}
                style={{ fontSize: 10, padding: '3px 9px' }}
              >
                {p}
              </Pill>
            ))}
          </div>
        </div>
      </Card>

      <BodyText size={11.5} style={{ marginTop: 10, textAlign: 'center' }}>
        Tap any stock to reflect on it.
      </BodyText>

      {/* unprompted reflection */}
      <Card
        fill={V2.sageWash}
        border={false}
        style={{ marginTop: 16, padding: 16, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
        onClick={() => navigate('/pause/intent')}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: V2.sage,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: V2.card,
            fontFamily: fonts.display,
            fontSize: 22,
            fontStyle: 'italic',
          }}
        >
          ?
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: fonts.display, fontSize: 16, color: V2.ink, lineHeight: 1.25 }}>
            Something else on your mind?
          </div>
          <BodyText size={11.5} color={V2.sageDeep} style={{ marginTop: 2 }}>
            Start an unprompted reflection.
          </BodyText>
        </div>
        <div style={{ fontFamily: fonts.body, fontSize: 16, color: V2.sageDeep }}>→</div>
      </Card>

      {/* score + stat row */}
      <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
        <Card pad={14} radius={14} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Ring size={56} stroke={6} value={0.82} color={V2.sage} track={V2.sageSoft}>
            <div style={{ fontFamily: fonts.display, fontSize: 18, color: V2.ink, lineHeight: 1 }}>
              82
            </div>
          </Ring>
          <div>
            <MetaLabel size={9.5}>Pause score</MetaLabel>
            <BodyText size={11.5} style={{ marginTop: 2 }}>
              Steady this week.
            </BodyText>
          </div>
        </Card>
        <Card pad={14} radius={14} style={{ width: 110 }}>
          <MetaLabel size={9.5}>Reflected</MetaLabel>
          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 22,
              color: V2.sageDeep,
              marginTop: 4,
              lineHeight: 1,
            }}
          >
            11 / 14
          </div>
          <BodyText size={10.5} style={{ marginTop: 4 }}>
            this month
          </BodyText>
        </Card>
      </div>

      <BodyText size={10.5} color={V2.inkMute} style={{ marginTop: 14, textAlign: 'center' }}>
        Prices are public data. We don&apos;t see your account, broker or balance.
      </BodyText>
    </div>
  );
}
