import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { V2, fonts } from '../../theme/tokens.js';
import { MetaLabel, BodyText, Divider, GhostButton, PrimaryButton } from '../../components/ui.jsx';
import { TICKERS, CANADIAN_SUGGESTIONS, US_SUGGESTIONS } from '../../data/market.js';
import { useAppState } from '../../state/AppState.jsx';

export default function WatchlistSeed() {
  const navigate = useNavigate();
  const { setWatchlist } = useAppState();
  const [selected, setSelected] = useState(() => new Set(['NVDA', 'SHOP.TO', 'ENB.TO']));
  const [query, setQuery] = useState('');

  const toggle = (tk) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(tk)) next.delete(tk);
      else next.add(tk);
      return next;
    });

  const onContinue = () => {
    setWatchlist([...selected]);
    navigate('/onboard/acknowledge');
  };

  const chip = (tk) => {
    const info = TICKERS[tk];
    const on = selected.has(tk);
    return (
      <button
        key={tk}
        onClick={() => toggle(tk)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 12px',
          borderRadius: 999,
          background: on ? V2.sage : V2.card,
          border: `1px solid ${on ? V2.sage : V2.hairlineMid}`,
          color: on ? V2.card : V2.ink,
        }}
      >
        <span style={{ fontFamily: fonts.body, fontSize: 11, fontWeight: 700, letterSpacing: 0.4 }}>
          {tk}
        </span>
        <span
          style={{
            fontFamily: fonts.body,
            fontSize: 11,
            color: on ? 'rgba(255,255,255,0.7)' : V2.inkMute,
          }}
        >
          {info?.name}
        </span>
        {on && <span style={{ fontSize: 11, marginLeft: 2 }}>✓</span>}
      </button>
    );
  };

  const filterByQuery = (list) => {
    const q = query.trim().toUpperCase();
    if (!q) return list;
    return list.filter(
      (tk) => tk.includes(q) || TICKERS[tk]?.name.toUpperCase().includes(q)
    );
  };

  return (
    <div className="fade-in" style={{ padding: '24px 22px 36px' }}>
      <MetaLabel>Step 3 of 3 · What&apos;s on your mind?</MetaLabel>
      <div
        style={{
          fontFamily: fonts.display,
          fontSize: 26,
          color: V2.ink,
          marginTop: 10,
          lineHeight: 1.18,
        }}
      >
        What stocks are you watching?
      </div>
      <BodyText size={13} style={{ marginTop: 8 }}>
        Add anything you follow. We pull public prices only — never your account.
      </BodyText>

      <div
        style={{
          marginTop: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 14px',
          borderRadius: 14,
          background: V2.card,
          border: `1px solid ${V2.hairline}`,
        }}
      >
        <span style={{ fontSize: 14, color: V2.inkFaint }}>🔍</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a ticker or company…"
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: fonts.body,
            fontSize: 13.5,
            color: V2.ink,
          }}
        />
      </div>

      <div style={{ marginTop: 16 }}>
        <MetaLabel size={10}>You&apos;ve added · {selected.size}</MetaLabel>
        <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {selected.size === 0 && (
            <BodyText size={12} color={V2.inkMute}>
              Nothing yet — tap a suggestion below.
            </BodyText>
          )}
          {[...selected].map((s) => (
            <button
              key={s}
              onClick={() => toggle(s)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 10px',
                borderRadius: 999,
                background: V2.sage,
                color: V2.card,
                border: 'none',
                fontFamily: fonts.body,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: 0.3,
              }}
            >
              {s} <span style={{ opacity: 0.7 }}>×</span>
            </button>
          ))}
        </div>
      </div>

      <Divider />

      <div>
        <MetaLabel size={10}>Popular among Canadian investors</MetaLabel>
        <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {filterByQuery(CANADIAN_SUGGESTIONS).map(chip)}
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <MetaLabel size={10}>Popular US picks</MetaLabel>
        <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {filterByQuery(US_SUGGESTIONS).map(chip)}
        </div>
      </div>

      <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
        <GhostButton color={V2.inkMute} border="transparent" style={{ flex: 1 }} onClick={onContinue}>
          Skip
        </GhostButton>
        <PrimaryButton style={{ flex: 1.4 }} onClick={onContinue}>
          Continue with {selected.size}
        </PrimaryButton>
      </div>
    </div>
  );
}
