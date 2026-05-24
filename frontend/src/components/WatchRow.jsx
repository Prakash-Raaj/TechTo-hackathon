import { V2, fonts } from '../theme/tokens.js';
import { Dot, GentleSpark } from './ui.jsx';

export default function WatchRow({
  name,
  ticker,
  price,
  delta,
  pos,
  last = false,
  focused = false,
  onClick,
}) {
  const color = pos ? V2.sage : V2.sandDeep;
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '14px 16px',
        borderBottom: last ? 'none' : `1px solid ${V2.hairline}`,
        background: focused ? V2.cardWarm : 'transparent',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 16,
            color: V2.ink,
            lineHeight: 1.15,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {name}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginTop: 4,
          }}
        >
          <span
            style={{
              fontFamily: fonts.body,
              fontSize: 10.5,
              fontWeight: 600,
              color: V2.inkMute,
              letterSpacing: 0.6,
            }}
          >
            {ticker}
          </span>
          <Dot color={V2.inkFaint} size={3} />
          <span
            style={{
              fontFamily: fonts.body,
              fontSize: 12,
              color: V2.inkSoft,
            }}
          >
            {price}
          </span>
        </div>
      </div>
      <GentleSpark
        w={56}
        h={26}
        color={color}
        fill={pos ? V2.sageWash : V2.sandSoft}
      />
      <div style={{ textAlign: 'right', minWidth: 58 }}>
        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 12.5,
            fontWeight: 600,
            color,
          }}
        >
          {pos ? '↗' : '↘'} {delta}
        </div>
        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 9.5,
            color: V2.inkMute,
            marginTop: 2,
            letterSpacing: 0.3,
          }}
        >
          5-day
        </div>
      </div>
      <div
        style={{
          width: 26,
          height: 26,
          borderRadius: '50%',
          border: `1px solid ${V2.hairlineMid}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: V2.inkSoft,
          fontFamily: fonts.body,
          fontSize: 14,
        }}
      >
        ›
      </div>
    </div>
  );
}
