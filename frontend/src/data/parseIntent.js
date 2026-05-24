import { TICKERS } from './market.js';

const URGENCY_WORDS = [
  'miss',
  'missing',
  'now',
  'tomorrow',
  'fast',
  'quick',
  'hurry',
  'fomo',
  'afraid',
  'scared',
  'worried',
  'panic',
];

// Lightweight, on-device heuristic parse — purely to mirror the user's own
// words back. Nothing leaves the device; there is no model call here.
export function parseIntent(text, knownTicker) {
  const t = (text || '').toLowerCase();

  let action = 'Not stated';
  if (/\b(buy|add|average down|open|accumulate|put .* into)\b/.test(t)) action = 'Buy';
  else if (/\b(sell|trim|close|exit|dump|offload)\b/.test(t)) action = 'Sell';
  else if (/\b(hold|keep|wait)\b/.test(t)) action = 'Hold';

  // ticker: explicit known ticker > uppercase token in original text
  let ticker = knownTicker || null;
  if (!ticker) {
    const symbols = Object.keys(TICKERS);
    ticker = symbols.find((s) => new RegExp(`\\b${s.replace('.', '\\.')}\\b`, 'i').test(text || ''));
    if (!ticker) {
      const m = (text || '').match(/\b[A-Z]{2,5}(\.[A-Z]{1,3})?\b/);
      if (m) ticker = m[0];
    }
  }

  const amountMatch = (text || '').match(/\$?\s?[\d,]+(\.\d+)?\s?(k|thousand|million|m)?/i);
  let amount = 'Not stated';
  if (amountMatch && /\d/.test(amountMatch[0])) {
    amount = amountMatch[0].trim();
    if (!amount.startsWith('$')) amount = `$${amount}`;
  }

  let horizon = 'Not stated yet';
  if (/\b(long term|ten year|10 year|forever|hold for years|retirement)\b/.test(t))
    horizon = 'Long term';
  else if (/\b(short term|day trade|swing|quick flip|this week)\b/.test(t)) horizon = 'Short term';

  const hasUrgency = URGENCY_WORDS.some((w) => t.includes(w));
  const feeling = hasUrgency ? 'Urgency · fear of missing out' : 'Calm · considered';

  return { action, ticker: ticker || '—', amount, horizon, feeling, hasUrgency };
}
