import { V2, fonts } from '../theme/tokens.js';

export function Card({
  children,
  style = {},
  fill = V2.card,
  radius = 18,
  pad = 18,
  border = true,
  ...rest
}) {
  return (
    <div
      style={{
        background: fill,
        borderRadius: radius,
        padding: pad,
        border: border ? `1px solid ${V2.hairline}` : 'none',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function PrimaryButton({
  children,
  fill = V2.sage,
  color = V2.card,
  style = {},
  onClick,
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        background: fill,
        color,
        padding: '14px 22px',
        borderRadius: 999,
        textAlign: 'center',
        fontFamily: fonts.body,
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: 0.2,
        border: 'none',
        width: '100%',
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  color = V2.inkSoft,
  border = V2.hairlineMid,
  style = {},
  onClick,
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        background: 'transparent',
        color,
        padding: '13px 22px',
        borderRadius: 999,
        textAlign: 'center',
        border: border === 'transparent' ? 'none' : `1px solid ${border}`,
        fontFamily: fonts.body,
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: 0.2,
        width: '100%',
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Pill({
  children,
  fill = V2.cardWarm,
  color = V2.inkSoft,
  border = null,
  style = {},
  ...rest
}) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 12px',
        borderRadius: 999,
        background: fill,
        color,
        border: border ? `1px solid ${border}` : 'none',
        fontFamily: fonts.body,
        fontSize: 12,
        fontWeight: 500,
        letterSpacing: 0.1,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}

export function Dot({ color = V2.sage, size = 8, style = {} }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        display: 'inline-block',
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

export function MetaLabel({ children, color = V2.inkMute, size = 11, style = {} }) {
  return (
    <div
      style={{
        fontFamily: fonts.label,
        fontSize: size,
        fontWeight: 600,
        letterSpacing: 1.4,
        textTransform: 'uppercase',
        color,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function HeroLine({ children, size = 26, color = V2.ink, style = {} }) {
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontSize: size,
        fontWeight: 400,
        color,
        lineHeight: 1.18,
        letterSpacing: -0.2,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function BodyText({ children, size = 14, color = V2.inkSoft, style = {} }) {
  return (
    <div
      style={{
        fontFamily: fonts.body,
        fontSize: size,
        fontWeight: 400,
        color,
        lineHeight: 1.5,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Divider({ style = {} }) {
  return (
    <div
      style={{
        height: 1,
        background: V2.hairline,
        margin: '14px 0',
        ...style,
      }}
    />
  );
}

export function Ring({
  size = 110,
  stroke = 8,
  value = 0.82,
  color = V2.sage,
  track = V2.sageSoft,
  children,
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={track}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value)}
          strokeLinecap="round"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function Blob({ w = 80, h = 80, color = V2.sageSoft, style = {} }) {
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 100 100"
      style={{ display: 'block', ...style }}
    >
      <path
        d="M48 6 C72 4 92 22 94 46 C96 68 78 92 54 94 C30 96 8 80 6 56 C4 32 24 8 48 6 Z"
        fill={color}
      />
    </svg>
  );
}

export function GentleSpark({ w = 200, h = 50, color = V2.sage, fill = V2.sageSoft }) {
  const pts = [4, 14, 8, 22, 16, 30, 24, 18, 28, 36, 32, 26, 40];
  const step = w / (pts.length - 1);
  const max = Math.max(...pts);
  const path = pts
    .map((p, i) => `${i ? 'L' : 'M'} ${i * step} ${h - (p / max) * (h - 6) - 3}`)
    .join(' ');
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <path d={area} fill={fill} opacity="0.7" />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PulseDot({ color = V2.sage, size = 6 }) {
  return (
    <span
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        color,
        position: 'relative',
        animation: 'pulseDot 1.8s infinite',
      }}
    />
  );
}
