// Hardcoded public-market demo data. The app never connects to a broker;
// these are illustrative prices only.
export const TICKERS = {
  NVDA: { name: 'Nvidia', exchange: 'Nasdaq', price: '$984.32', delta: '12.4%', pos: true },
  'SHOP.TO': { name: 'Shopify', exchange: 'TSX', price: '$118.05', delta: '4.1%', pos: true },
  TSLA: { name: 'Tesla', exchange: 'Nasdaq', price: '$167.40', delta: '8.2%', pos: false },
  'ENB.TO': { name: 'Enbridge', exchange: 'TSX', price: '$51.86', delta: '0.6%', pos: true },
  'VFV.TO': { name: 'Vanguard S&P', exchange: 'TSX', price: '$135.12', delta: '1.7%', pos: true },
  BTC: { name: 'Bitcoin', exchange: 'Crypto', price: '$87,210', delta: '3.4%', pos: false },
  QQQ: { name: 'Invesco QQQ', exchange: 'Nasdaq', price: '$478.20', delta: '4.2%', pos: false },
  AAPL: { name: 'Apple', exchange: 'Nasdaq', price: '$214.10', delta: '1.1%', pos: true },
  MSFT: { name: 'Microsoft', exchange: 'Nasdaq', price: '$432.60', delta: '2.3%', pos: true },
  GOOGL: { name: 'Alphabet', exchange: 'Nasdaq', price: '$176.40', delta: '0.9%', pos: true },
  'RY.TO': { name: 'Royal Bank', exchange: 'TSX', price: '$142.80', delta: '0.4%', pos: true },
  'BCE.TO': { name: 'BCE', exchange: 'TSX', price: '$44.20', delta: '1.2%', pos: false },
  'BMO.TO': { name: 'Bank of Montreal', exchange: 'TSX', price: '$128.55', delta: '0.7%', pos: true },
};

export const CANADIAN_SUGGESTIONS = [
  'SHOP.TO',
  'ENB.TO',
  'RY.TO',
  'BCE.TO',
  'VFV.TO',
  'BMO.TO',
];

export const US_SUGGESTIONS = ['NVDA', 'AAPL', 'TSLA', 'MSFT', 'GOOGL', 'QQQ'];

export const DEFAULT_WATCHLIST = ['NVDA', 'SHOP.TO', 'TSLA', 'ENB.TO', 'VFV.TO', 'BTC'];

export const tickerInfo = (symbol) => TICKERS[symbol] || null;
