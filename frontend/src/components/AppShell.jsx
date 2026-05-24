import { Outlet } from 'react-router-dom';
import { V2 } from '../theme/tokens.js';
import TabBar from './TabBar.jsx';

// Mobile-first PWA shell. On desktop, center a phone-shaped column (380px)
// with the cream page background and a hairline border so it reads as an app
// frame. On mobile widths it fills the viewport.
export default function AppShell({ showTabBar = true }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#efece6',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          minHeight: '100vh',
          background: V2.page,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 0 0 1px rgba(48,44,40,0.06), 0 12px 50px rgba(0,0,0,0.06)',
        }}
      >
        <main
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            paddingTop: 'env(safe-area-inset-top)',
          }}
        >
          <Outlet />
        </main>
        {showTabBar && <TabBar />}
      </div>
    </div>
  );
}
