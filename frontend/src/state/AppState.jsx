import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'socratic-mirror:v1';

const DEFAULT_STATE = {
  onboarded: false,
  lens: null, // 'value' | 'couch' | 'trend' | 'skeptic'
  selfPortrait: [],
  watchlist: [],
  journal: [],
  pulse: [],
};

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

const AppStateCtx = createContext(null);

export function AppStateProvider({ children }) {
  const [state, setState] = useState(loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota / privacy errors
    }
  }, [state]);

  const api = useMemo(
    () => ({
      ...state,
      setSelfPortrait: (selfPortrait) =>
        setState((s) => ({ ...s, selfPortrait })),
      setLens: (lens) => setState((s) => ({ ...s, lens })),
      setWatchlist: (watchlist) => setState((s) => ({ ...s, watchlist })),
      addTicker: (ticker) =>
        setState((s) =>
          s.watchlist.includes(ticker)
            ? s
            : { ...s, watchlist: [...s.watchlist, ticker] }
        ),
      removeTicker: (ticker) =>
        setState((s) => ({
          ...s,
          watchlist: s.watchlist.filter((t) => t !== ticker),
        })),
      completeOnboarding: () => setState((s) => ({ ...s, onboarded: true })),
      addJournalEntry: (entry) =>
        setState((s) => ({
          ...s,
          journal: [{ id: Date.now(), ...entry }, ...s.journal],
        })),
      addPulse: (entry) =>
        setState((s) => ({
          ...s,
          pulse: [{ id: Date.now(), ...entry }, ...s.pulse],
        })),
      reset: () => setState(DEFAULT_STATE),
    }),
    [state]
  );

  return <AppStateCtx.Provider value={api}>{children}</AppStateCtx.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateCtx);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
