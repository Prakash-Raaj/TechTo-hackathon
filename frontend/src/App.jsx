import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppStateProvider, useAppState } from './state/AppState.jsx';
import { PauseProvider } from './state/pause.jsx';
import AppShell from './components/AppShell.jsx';

import Welcome from './pages/onboard/Welcome.jsx';
import SelfPortrait from './pages/onboard/SelfPortrait.jsx';
import LensReco from './pages/onboard/LensReco.jsx';
import WatchlistSeed from './pages/onboard/WatchlistSeed.jsx';
import Acknowledge from './pages/onboard/Acknowledge.jsx';

import Today from './pages/Today.jsx';
import TickerDetail from './pages/TickerDetail.jsx';
import Journal from './pages/Journal.jsx';
import Reflect from './pages/Reflect.jsx';
import You from './pages/You.jsx';
import PulseHistory from './pages/PulseHistory.jsx';

import Intent from './pages/pause/Intent.jsx';
import Parsed from './pages/pause/Parsed.jsx';
import Question from './pages/pause/Question.jsx';
import Logged from './pages/pause/Logged.jsx';

import Rate from './pages/checkin/Rate.jsx';
import Saved from './pages/checkin/Saved.jsx';

// Land users in the right place: onboarding if no lens chosen, else Today.
function Root() {
  const { onboarded, lens } = useAppState();
  return <Navigate to={onboarded || lens ? '/today' : '/onboard/welcome'} replace />;
}

export default function App() {
  return (
    <AppStateProvider>
      <PauseProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Root />} />

            {/* Onboarding + breathing-room screens — no tab bar */}
            <Route element={<AppShell showTabBar={false} />}>
              <Route path="/onboard/welcome" element={<Welcome />} />
              <Route path="/onboard/self-portrait" element={<SelfPortrait />} />
              <Route path="/onboard/lens" element={<LensReco />} />
              <Route path="/onboard/watchlist" element={<WatchlistSeed />} />
              <Route path="/onboard/acknowledge" element={<Acknowledge />} />
              <Route path="/checkin/saved" element={<Saved />} />
              <Route path="/pause/logged" element={<Logged />} />
            </Route>

            {/* Main app + in-flow screens — tab bar visible */}
            <Route element={<AppShell showTabBar />}>
              <Route path="/today" element={<Today />} />
              <Route path="/ticker/:symbol" element={<TickerDetail />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/pulse-history" element={<PulseHistory />} />
              <Route path="/reflect" element={<Reflect />} />
              <Route path="/you" element={<You />} />
              <Route path="/pause/intent" element={<Intent />} />
              <Route path="/pause/parsed" element={<Parsed />} />
              <Route path="/pause/question" element={<Question />} />
              <Route path="/checkin/rate" element={<Rate />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </PauseProvider>
    </AppStateProvider>
  );
}
