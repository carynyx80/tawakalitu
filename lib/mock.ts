export type Category = 'Stocks' | 'Pre-IPO' | 'Commodities' | 'Crypto';
export type Market = {
  symbol: string; name: string; mark: string; price: number; change: number;
  category: Category; color: string; question: string; odds: [number, number];
  days: number; trending?: boolean; direction?: boolean;
};
export const markets: Market[] = [
  { symbol: 'NVDA', name: 'NVIDIA', mark: 'N', price: 193.42, change: 2.84, category: 'Stocks', color: '#507f14', question: 'NVDA up 5% by Friday?', odds: [5, 1.24], days: 4, trending: true, direction: true },
  { symbol: 'TSLA', name: 'Tesla', mark: 'T', price: 455.18, change: -1.62, category: 'Stocks', color: '#dc233c', question: 'TSLA above $480 by Dec 5?', odds: [4.37, 1.34], days: 7, trending: true },
  { symbol: 'SPACEX', name: 'SpaceX', mark: 'X', price: 215, change: 3.15, category: 'Pre-IPO', color: '#171d2b', question: 'SpaceX IPO valuation above $1.5T?', odds: [3.8, 1.43], days: 45, trending: true },
  { symbol: 'GOLD', name: 'Gold', mark: 'Au', price: 4162.80, change: 0.74, category: 'Commodities', color: '#a36c07', question: 'Gold above $4,250 next week?', odds: [2.7, 1.61], days: 6 },
  { symbol: 'AAPL', name: 'Apple', mark: 'A', price: 274.81, change: 0.51, category: 'Stocks', color: '#374151', question: 'AAPL above $280 this week?', odds: [2.95, 1.53], days: 5 },
  { symbol: 'OPENAI', name: 'OpenAI', mark: 'O', price: 312.50, change: 1.48, category: 'Pre-IPO', color: '#147e6c', question: 'OpenAI valuation above $750B?', odds: [3.25, 1.45], days: 31 },
  { symbol: 'BTC', name: 'Bitcoin', mark: '₿', price: 91843.20, change: -0.82, category: 'Crypto', color: '#c66b0d', question: 'BTC above $95,000 by Sunday?', odds: [3.6, 1.46], days: 3, trending: true },
  { symbol: 'ETH', name: 'Ethereum', mark: 'Ξ', price: 3076.44, change: 1.21, category: 'Crypto', color: '#594ace', question: 'ETH above $3,200 this week?', odds: [3.15, 1.49], days: 5 },
  { symbol: 'AMZN', name: 'Amazon', mark: 'a', price: 229.36, change: 0.92, category: 'Stocks', color: '#ad630c', question: 'AMZN up 3% by Friday?', odds: [3.7, 1.40], days: 4, direction: true },
  { symbol: 'MSFT', name: 'Microsoft', mark: '▦', price: 490.23, change: -0.42, category: 'Stocks', color: '#187ab7', question: 'MSFT above $500 next week?', odds: [2.55, 1.66], days: 8 },
  { symbol: 'SILVER', name: 'Silver', mark: 'Ag', price: 56.42, change: 2.32, category: 'Commodities', color: '#566680', question: 'Silver above $58 this week?', odds: [2.5, 1.68], days: 5 },
  { symbol: 'STRIPE', name: 'Stripe', mark: 'S', price: 79.20, change: 0.63, category: 'Pre-IPO', color: '#6554dd', question: 'Stripe valuation above $120B?', odds: [3.35, 1.44], days: 31 },
];
export const stats = [
  { label: 'Volume 24h', value: 48.2, prefix: '$', suffix: 'M' },
  { label: 'Open interest', value: 12.7, prefix: '$', suffix: 'M' },
  { label: 'Traders', value: 18430, prefix: '', suffix: '' },
  { label: 'Paid out', value: 9.1, prefix: '$', suffix: 'M' },
];
export const activity = [
  { wallet: '0x91b…e2', action: 'won $340 on', market: 'GOLD UP', win: true },
  { wallet: '0x4c2…7a', action: 'flicked $50 on', market: 'SPACEX IPO > $1.5T', win: false },
  { wallet: '0x82a…d0', action: 'flicked $20 on', market: 'NVDA UP', win: false },
  { wallet: '0xb19…5f', action: 'won $126 on', market: 'BTC YES', win: true },
  { wallet: '0x6da…91', action: 'flicked $100 on', market: 'TSLA NO', win: false },
  { wallet: '0x71f…8c', action: 'won $218 on', market: 'AAPL YES', win: true },
];
export const traders = ['DeltaDegen','BlueWhale','GammaGhost','PixelBull','GoldRush','ThetaClub','Moonshift','Atlas','LongStory','UpOnly','SideQuest','Minted','TapeReader','Nova','SignalZero','HedgePilot','StrikeZone','Skylark','Orbital','Vega'].map((name, i) => ({
  name, pnl: Math.round(28420 / (1 + i * .19)), rate: 79 - ((i * 7) % 24), streak: Math.max(1, 12 - Math.floor(i / 2)),
}));
export const faq = [
  ['What exactly am I buying?', 'Each card represents a position on a specific outcome. The stake is the amount you pay, and the displayed payout is what you receive if that outcome resolves in your favor.'],
  ['How are payouts calculated?', 'Your potential payout is your stake multiplied by the odds shown for your selected outcome. The payout includes your original stake.'],
  ['What happens when a market expires?', 'The outcome is resolved at the expiry time. Winning positions can be claimed from Portfolio, and settled positions appear in your history.'],
  ['Do I need real funds to try FLICK?', 'This preview uses a simulated wallet and 2,450 demo USDC. Every price, trade, and payout is simulated in your browser.'],
];
export type Position = { id: string; asset: string; side: string; stake: number; payout: number; pnl: number };
export const initialPositions: Position[] = [
  { id: 'demo-nvda', asset: 'NVDA', side: 'UP', stake: 50, payout: 250, pnl: 32.84 },
  { id: 'demo-gold', asset: 'GOLD', side: 'YES', stake: 100, payout: 270, pnl: 19.20 },
  { id: 'demo-tsla', asset: 'TSLA', side: 'NO', stake: 20, payout: 26.8, pnl: -4.32 },
];
export const settled = [
  { asset: 'BTC', side: 'YES', stake: 50, pnl: 126 },
  { asset: 'AAPL', side: 'YES', stake: 100, pnl: 218 },
  { asset: 'TSLA', side: 'YES', stake: 25, pnl: -25 },
];
export const money = (value: number, digits = 2) => value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const points = (seed: number, down = false, length = 22) =>
  Array.from({ length }, (_, i) => ({ value: 27 + (down ? -1 : 1) * i * .88 + Math.sin(i * 1.41 + seed) * 3 + Math.cos(i * .53 + seed) * 5 }));
