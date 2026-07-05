export const FINANCE_TOPICS = [
  { id: 'stocks', label: 'Stocks', emoji: '📈' },
  { id: 'crypto', label: 'Crypto', emoji: '🪙' },
  { id: 'economy', label: 'Economy', emoji: '🏛️' },
  { id: 'earnings', label: 'Earnings', emoji: '💰' },
  { id: 'tech', label: 'Tech', emoji: '💻' },
  { id: 'energy', label: 'Energy', emoji: '⚡' },
  { id: 'realestate', label: 'Real Estate', emoji: '🏠' },
  { id: 'commodities', label: 'Commodities', emoji: '🛢️' },
]

export const TICKER_TAPE = [
  { symbol: 'S&P 500', price: '6,412.55', change: +0.84 },
  { symbol: 'NASDAQ', price: '21,930.12', change: +1.21 },
  { symbol: 'DOW', price: '45,118.40', change: +0.32 },
  { symbol: 'AAPL', price: '243.18', change: +1.65 },
  { symbol: 'NVDA', price: '178.92', change: +2.87 },
  { symbol: 'TSLA', price: '312.44', change: -1.42 },
  { symbol: 'MSFT', price: '512.30', change: +0.58 },
  { symbol: 'AMZN', price: '228.75', change: -0.36 },
  { symbol: 'BTC', price: '118,240', change: +3.12 },
  { symbol: 'ETH', price: '4,385', change: +2.45 },
  { symbol: 'GOLD', price: '3,341.20', change: -0.21 },
  { symbol: 'OIL (WTI)', price: '68.94', change: +0.77 },
]

export const FINANCE_NEWS = [
  {
    id: 1,
    topic: 'stocks',
    headline: 'S&P 500 notches fresh record high as rally broadens beyond tech',
    summary:
      'Financials and industrials led gains for a third straight session, a sign investors see strength beyond the megacap names that drove the first half.',
    source: 'Bloomberg',
    time: '1h ago',
    tag: 'Markets',
  },
  {
    id: 2,
    topic: 'tech',
    headline: 'Nvidia supplier ramps production as AI chip demand shows no sign of cooling',
    summary:
      'The company raised its capital spending forecast by 30%, citing multi-year order backlogs from data center customers.',
    source: 'Reuters',
    time: '2h ago',
    tag: 'Semiconductors',
  },
  {
    id: 3,
    topic: 'economy',
    headline: 'Jobs report comes in hotter than expected, complicating rate cut timeline',
    summary:
      'Employers added 240,000 jobs in June, well above forecasts, pushing Treasury yields higher as traders pared back bets on a September cut.',
    source: 'CNBC',
    time: '3h ago',
    tag: 'Fed Watch',
  },
  {
    id: 4,
    topic: 'crypto',
    headline: 'Bitcoin breaks $118K as ETF inflows hit record weekly pace',
    summary:
      'Spot Bitcoin ETFs absorbed $4.2 billion this week, the strongest stretch since launch, as institutional allocation continues to climb.',
    source: 'CoinDesk',
    time: '4h ago',
    tag: 'Bitcoin',
  },
  {
    id: 5,
    topic: 'earnings',
    headline: 'Earnings season preview: banks kick off with high expectations',
    summary:
      'Analysts project 9% profit growth for the S&P 500 in Q2, with financials and communication services expected to lead.',
    source: 'MarketWatch',
    time: '5h ago',
    tag: 'Q2 Earnings',
  },
  {
    id: 6,
    topic: 'energy',
    headline: 'Oil climbs on supply concerns after OPEC+ signals output discipline',
    summary:
      'Crude futures rose nearly 1% after the group indicated it would pause planned production increases through the fall.',
    source: 'Reuters',
    time: '6h ago',
    tag: 'Oil & Gas',
  },
  {
    id: 7,
    topic: 'stocks',
    headline: 'Small caps stage biggest weekly rally of the year',
    summary:
      'The Russell 2000 jumped 4.1% this week as falling yields and improving breadth drew investors into beaten-down corners of the market.',
    source: 'Barron’s',
    time: '8h ago',
    tag: 'Markets',
  },
  {
    id: 8,
    topic: 'realestate',
    headline: 'Mortgage rates dip below 6.5% for the first time this year',
    summary:
      'The move sparked a 12% jump in refinancing applications, though affordability remains stretched for first-time buyers.',
    source: 'WSJ',
    time: '10h ago',
    tag: 'Housing',
  },
  {
    id: 9,
    topic: 'tech',
    headline: 'Apple reportedly accelerating home robotics push for 2027 launch',
    summary:
      'The project has been elevated internally with a dedicated team, as the company searches for its next major hardware category.',
    source: 'Bloomberg',
    time: '11h ago',
    tag: 'Big Tech',
  },
  {
    id: 10,
    topic: 'crypto',
    headline: 'Ethereum staking yields draw institutional interest as ETF filings pile up',
    summary:
      'Three asset managers filed amended applications for staking-enabled ETH funds, betting regulators are ready to approve them.',
    source: 'The Block',
    time: '13h ago',
    tag: 'Ethereum',
  },
  {
    id: 11,
    topic: 'economy',
    headline: 'Consumer sentiment rises to 18-month high on cooling inflation',
    summary:
      'The University of Michigan index beat expectations as households reported improved views on both current conditions and the year ahead.',
    source: 'CNBC',
    time: '15h ago',
    tag: 'Economy',
  },
  {
    id: 12,
    topic: 'commodities',
    headline: 'Copper surges to record on supply squeeze and grid buildout demand',
    summary:
      'Prices are up 28% this year as electrification demand collides with years of underinvestment in new mine capacity.',
    source: 'FT',
    time: '17h ago',
    tag: 'Metals',
  },
  {
    id: 13,
    topic: 'earnings',
    headline: 'Delta beats on earnings, lifts full-year outlook on premium travel demand',
    summary:
      'Shares rose 6% premarket after the airline said premium cabin revenue grew twice as fast as main cabin sales.',
    source: 'CNBC',
    time: '19h ago',
    tag: 'Q2 Earnings',
  },
  {
    id: 14,
    topic: 'energy',
    headline: 'Utilities become unlikely AI trade as data center power deals multiply',
    summary:
      'The sector is the S&P 500’s second-best performer this year, driven by long-term power purchase agreements with hyperscalers.',
    source: 'WSJ',
    time: '21h ago',
    tag: 'Utilities',
  },
  {
    id: 15,
    topic: 'stocks',
    headline: 'Warren Buffett’s Berkshire builds new stake in undisclosed financial stock',
    summary:
      'A confidential filing suggests the conglomerate has been quietly accumulating a position, sparking a guessing game on Wall Street.',
    source: 'Barron’s',
    time: '1d ago',
    tag: 'Investing',
  },
]
