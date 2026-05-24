import { createContext, useContext, useMemo, useState } from 'react';

// Ephemeral state for the in-progress Pause flow. Cleared when the user logs
// or abandons. Lives outside AppState because it doesn't need to persist.
const PauseCtx = createContext(null);

const EMPTY = {
  intent: '',
  ticker: '',
  parsed: null,
  answers: {},
};

export function PauseProvider({ children }) {
  const [draft, setDraft] = useState(EMPTY);

  const api = useMemo(
    () => ({
      draft,
      setIntent: (intent) => setDraft((d) => ({ ...d, intent })),
      setParsed: (parsed) => setDraft((d) => ({ ...d, parsed })),
      setTicker: (ticker) => setDraft((d) => ({ ...d, ticker })),
      setAnswer: (idx, value) =>
        setDraft((d) => ({ ...d, answers: { ...d.answers, [idx]: value } })),
      clear: () => setDraft(EMPTY),
    }),
    [draft]
  );

  return <PauseCtx.Provider value={api}>{children}</PauseCtx.Provider>;
}

export function usePause() {
  const ctx = useContext(PauseCtx);
  if (!ctx) throw new Error('usePause must be used inside PauseProvider');
  return ctx;
}
