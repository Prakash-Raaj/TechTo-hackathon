import { useLocation, useNavigate } from 'react-router-dom';
import { V2, fonts } from '../theme/tokens.js';

function TabIcon({ kind, on }) {
  const color = on ? V2.sage : V2.inkMute;
  const sw = 1.6;
  const common = {
    width: 22,
    height: 22,
    fill: 'none',
    stroke: color,
    strokeWidth: sw,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  if (kind === 'home')
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8.5z" />
      </svg>
    );
  if (kind === 'book')
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M6 4h11a2 2 0 0 1 2 2v13a1 1 0 0 1-1.4.9l-3.6-1.4-3.6 1.4L7 18.5l-2.6 1.4A1 1 0 0 1 3 19V6a2 2 0 0 1 2-2h1z" />
        <path d="M9 9h7M9 12h7M9 15h4" />
      </svg>
    );
  if (kind === 'leaf')
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M5 19c0-7 5-13 14-13 0 9-6 14-13 14-.4 0-.7-.3-.7-.7L5 19z" />
        <path d="M19 6 5 19" />
      </svg>
    );
  return (
    <svg {...common} viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20c.7-3.5 3.3-5.5 6.5-5.5s5.8 2 6.5 5.5" />
    </svg>
  );
}

const TABS = [
  { name: 'Today', icon: 'home', path: '/today', matches: ['/today', '/ticker'] },
  {
    name: 'Journal',
    icon: 'book',
    path: '/journal',
    matches: ['/journal', '/pulse-history'],
  },
  {
    name: 'Reflect',
    icon: 'leaf',
    path: '/reflect',
    matches: ['/reflect', '/pause', '/checkin'],
  },
  { name: 'You', icon: 'self', path: '/you', matches: ['/you'] },
];

export default function TabBar({ activeOverride }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (t) => {
    if (activeOverride) return t.name === activeOverride;
    return t.matches.some((m) => location.pathname.startsWith(m));
  };

  return (
    <div
      style={{
        position: 'sticky',
        bottom: 0,
        left: 0,
        right: 0,
        borderTop: `1px solid ${V2.hairline}`,
        background: V2.card,
        padding: '12px 8px max(22px, env(safe-area-inset-bottom))',
        display: 'flex',
        zIndex: 20,
      }}
    >
      {TABS.map((t) => {
        const on = isActive(t);
        return (
          <button
            key={t.name}
            onClick={() => navigate(t.path)}
            style={{
              flex: 1,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              background: 'transparent',
              border: 'none',
              padding: '4px 0',
            }}
          >
            <TabIcon kind={t.icon} on={on} />
            <div
              style={{
                fontFamily: fonts.body,
                fontSize: 10,
                fontWeight: on ? 600 : 500,
                color: on ? V2.sage : V2.inkMute,
                letterSpacing: 0.3,
              }}
            >
              {t.name}
            </div>
          </button>
        );
      })}
    </div>
  );
}
