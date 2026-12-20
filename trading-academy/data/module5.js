// Trading Academy — Module 5: Day Trading

window.TA_MODULES = window.TA_MODULES || [];
window.TA_MODULES.push({
  id: "day-trading",
  number: 5,
  title: "Day Trading",
  subtitle: "Premarket prep, stocks in play, opening range breakouts, intraday setups, Level 2, and daily limits",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — Premarket Prep
    // ─────────────────────────────────────────────────────────────
    {
      id: "dt-premarket",
      title: "Premarket Prep & Stocks in Play",
      content: `## Day Trading Starts Before the Bell

Most of a day trader's edge comes from **choosing the right stocks** before 9:30 a.m. A great setup on a sleepy stock goes nowhere. You want stocks **in play**: unusual volume, a catalyst, and clean levels.

## A Sample Morning Routine (ET)

| Time | Task |
|---|---|
| 8:00–8:30 | Check index futures / SPY premarket, economic calendar (CPI, jobs at 8:30) |
| 8:30–9:00 | Scan for **gappers**: stocks up or down 3%+ premarket with high premarket volume |
| 9:00–9:20 | Narrow to 2–5 names. Find the catalyst. Mark key levels on each chart |
| 9:20–9:30 | Write the plan: "If X breaks $Y with volume, I buy; stop $Z." |
| 9:30–11:00 | Execute. Most of the day's opportunity is here |

## What Makes a Stock "In Play"

| Factor | Typical threshold |
|---|---|
| **Catalyst** | Earnings, guidance, FDA news, upgrade/downgrade, contract, sector news |
| **Gap** | 3%+ up or down from prior close |
| **Relative volume** | 2× or more of normal (premarket volume well above usual) |
| **Liquidity** | Tight spread; regular-session average volume 1M+ shares |
| **Price** | Many traders prefer $5–$200 for workable volatility and spreads |

## Mark These Levels Before the Open

1. **Premarket high (PMH)** and **premarket low (PML)**
2. **Prior day's high and low (PDH / PDL)**
3. **Prior day's close** (gap reference)
4. Major **daily** support/resistance nearby
5. Round numbers ($20, $50, $100)

> [!key] The best day trades line up with the daily chart
> A stock gapping up with a strong catalyst *and* breaking out on the daily chart has both short-term and longer-term buyers behind it.

> [!warn] News you can't verify
> If you can't find a real catalyst, be careful. Big premarket moves with no news are often thin, manipulated, or about to reverse.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — Opening Range Breakout
    // ─────────────────────────────────────────────────────────────
    {
      id: "dt-orb",
      title: "The Opening Range Breakout (ORB)",
      content: `## The Classic Day Trading Setup

The **opening range** is the high and low of the first few minutes of trading, commonly the first **5, 15, or 30 minutes**. It captures the initial battle between buyers and sellers.

- **Long ORB**: buy when price breaks above the opening range high
- **Short ORB**: sell short when price breaks below the opening range low

<div class="figure" data-candles="30.0 30.6 29.8 30.4, 30.4 30.7 30.0 30.1, 30.1 30.5 29.9 30.4, 30.4 30.6 30.2 30.5, 30.5 31.2 30.4 31.1, 31.1 31.6 30.9 31.5, 31.5 31.7 31.2 31.3, 31.3 32.1 31.2 32.0, 32.0 32.4 31.8 32.3" data-lines="30.7|OR high|green; 29.8|OR low|red" data-volume="18,12,9,8,15,13,8,12,10" data-marks="4|Break|green" data-cap="5-minute chart: the first 15 minutes set the range (3 candles). The break above the high on rising volume triggers the long."></div>

## The Rules

| Element | Typical approach |
|---|---|
| **Range** | First 5 or 15 minutes (pick one and stay consistent) |
| **Trigger** | Price trades above the OR high (or a 5-min candle closes above it) |
| **Stop** | Below the OR low (wide), or the midpoint of the range (tighter) |
| **Target** | 2R, the premarket high, or prior day's high; or trail with VWAP / 9 EMA |
| **Filter** | Only trade in the direction of the gap and the catalyst, with price on the right side of VWAP |

## Why It Works

The open concentrates overnight orders and institutional activity. Once one side breaks the early range with volume, traders who were wrong get forced to cover or exit, adding fuel.

## When It Fails

- **Wide opening range**: the stop is far, so risk/reward is poor
- **Low relative volume**: no fuel for follow-through
- **Breakout into a major daily level** (prior day's high, big resistance)
- **Choppy market days** where SPY has no direction

> [!tip] Use the 1-minute for timing, 5-minute for structure
> Many traders define the range on the 5-minute chart and use the 1-minute chart only to fine-tune entries and stops.

> [!warn] The first 5 minutes are the wildest
> Spreads are widest and fakeouts most common right at 9:30. New day traders often do better waiting for the 5- or 15-minute range to form before trading anything.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — Intraday Setups
    // ─────────────────────────────────────────────────────────────
    {
      id: "dt-setups",
      title: "Intraday Momentum & Pullback Setups",
      content: `## 1. The First Pullback

A stock in play runs strongly off the open, then makes its **first orderly pullback**, often to the **9 EMA** or **VWAP** on a 5-minute chart, on lighter volume. Entry: break above the pullback high. Stop: below the pullback low.

The first pullback is often the cleanest, because many traders who missed the initial move are waiting to buy it.

## 2. VWAP Pullback / Reclaim

- **Pullback**: stock trending above VWAP dips to it, holds, and turns up → long
- **Reclaim**: stock sold off below VWAP, then pushes back above it with volume → buyers retaking control
- **Rejection** (short): weak stock rallies to VWAP from below and fails

## 3. Intraday Bull Flag

Exactly like the daily bull flag (Module 2), but on the 1- or 5-minute chart: a strong push (pole), a tight 2–5 candle pause on light volume, and a break of the flag high on a volume surge.

## 4. Break of Premarket High / Prior Day High

If a stock is holding strong and approaches its **premarket high** or **prior day's high**, a clean break with volume can trigger a fast move as stop orders and breakout buyers hit at once.

## 5. Red-to-Green / Green-to-Red

- **Red-to-green**: a stock trading below yesterday's close (red on the day) pushes up through the prior close (green). That level often triggers a burst of buying.
- **Green-to-red** is the bearish mirror.

## Read the Day Type First

Short-term traders like Linda Raschke stress identifying the **kind of day** early, because setups that work on one type fail on the other.

| Trend day | Range (rotational) day |
|---|---|
| Opens near one extreme and closes near the other | Opens and closes near the middle |
| Price stays on one side of VWAP | Crosses VWAP repeatedly |
| Pullbacks are shallow and short | Moves reverse at range edges |
| **Strategy**: buy pullbacks, hold longer, don't fade | **Strategy**: fade the edges, take quick profits |

Clues for a trend day: a strong opening drive with high relative volume, an opening range that breaks and **never comes back**, and the index moving the same direction. On those days, the biggest mistake is fighting it.

## Matching Setup to Time of Day

| Time (ET) | What tends to work |
|---|---|
| 9:30–9:45 | Opening drives, fast breakouts. Highest risk |
| 9:45–10:30 | ORB, first pullback, VWAP setups. Often the sweet spot |
| 10:30–11:30 | Second-leg trends, slower setups |
| 11:30–2:00 | Lunch chop. Many pros stop or sharply reduce trading |
| 3:00–4:00 | Trend continuation or reversals into the close |

> [!key] One great setup beats five mediocre ones
> Your goal isn't to trade constantly. It's to wait for the A+ setup on a stock in play, take it with size you can handle, and manage it well.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — Level 2 & Time and Sales
    // ─────────────────────────────────────────────────────────────
    {
      id: "dt-level2",
      title: "Level 2 & Time and Sales (The Tape)",
      content: `## Level 2: The Order Book

**Level 1** shows only the best bid and best ask. **Level 2** shows the full list of bids and asks waiting at each price, with the number of shares.

| Bids (buyers) | Size | | Asks (sellers) | Size |
|---|---|---|---|---|
| $20.00 | 1,200 | | $20.02 | 800 |
| $19.99 | 3,500 | | $20.03 | 1,100 |
| $19.98 | 900 | | $20.05 | **25,000** |
| $19.97 | 2,000 | | $20.06 | 600 |

That 25,000-share ask at $20.05 is a potential **wall**: a big seller who may cap price until those shares are bought. If buyers chew through it quickly, that's a strong signal.

## Time and Sales (the "Tape")

**Time and sales** shows every trade as it actually executes: price, size, and time. Trades at the **ask** mean buyers are paying up (aggressive buying). Trades at the **bid** mean sellers are hitting bids (aggressive selling).

What tape readers watch for:
- **Speed**: a sudden burst of prints at the ask often precedes a breakout
- **Large prints** at key levels
- A big ask wall that keeps refreshing (**hidden seller** reloading the same size)

## Big Limitations

> [!warn] Level 2 can lie
> - Orders can be canceled instantly. Some large orders are placed only to create a false impression (spoofing, which is illegal but happens).
> - Institutions hide size with **iceberg orders** and trade in **dark pools** you can't see on Level 2.
> - Algorithms dominate the order book, changing it thousands of times a second.

> [!tip] Use it as a confirmation tool
> Level 2 and the tape are useful for fine-tuning entries at key levels on liquid stocks. They don't replace a setup. Learn chart structure first, then add tape reading later.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 5 — Execution, Halts, Slippage
    // ─────────────────────────────────────────────────────────────
    {
      id: "dt-execution",
      title: "Execution: Orders, Hotkeys, Halts & Slippage",
      content: `## Execution Is Part of the Edge

In day trading, a few cents per share matters. Over hundreds of trades, sloppy execution can turn a winning strategy into a losing one.

## Order Choices Intraday

| Situation | Typical order |
|---|---|
| Entering a breakout on a liquid stock | Limit order a few cents above the ask (a "marketable limit") |
| Stop-loss on a liquid stock | Stop-market for a guaranteed exit |
| Taking profit into strength | Limit sell at or just below your target |
| Thin or fast stock | Avoid pure market orders. Slippage can be huge |

A **marketable limit order** (e.g., buy limit $20.08 when the ask is $20.03) gets filled quickly like a market order, but caps how much you'll pay if price jumps.

## Hotkeys

Active day traders use **hotkeys**: keyboard shortcuts that send pre-set orders instantly (e.g., Shift+B = buy 100 shares at ask + $0.05). They're fast but dangerous. **Practice in a simulator** first, because a wrong key can send the wrong order in a fraction of a second.

## Trading Halts

Exchanges pause trading in a stock under certain conditions:
- **LULD (Limit Up–Limit Down) halts**: if a stock moves too far too fast (outside price bands), trading pauses for about 5 minutes.
- **News pending halts**: the exchange halts a stock until material news is released.
- **Market-wide circuit breakers**: if the S&P 500 falls 7%, 13%, or 20% in a day.

> [!warn] Halts trap you
> During a halt, you can't exit. Small-cap momentum stocks can halt repeatedly and reopen sharply lower. Your stop can't protect you. Size accordingly.

## Slippage and Costs

Even with $0 commissions, you pay:
- **The spread** every round trip
- **Slippage** on stops and market orders
- **Regulatory fees** on sales (small, but nonzero)

Track your average slippage per trade in your journal. If you lose $0.03/share on every entry and exit, that's $6 per 100-share round trip, which adds up fast.

> [!key] Scaling
> Many day traders **scale out**: sell part at the first target, move the stop to break-even, and let the rest run. It reduces stress and locks in profit on fast stocks that reverse quickly.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 6 — Daily Risk Limits
    // ─────────────────────────────────────────────────────────────
    {
      id: "dt-daily-limits",
      title: "Daily Loss Limits & Knowing When to Stop",
      content: `## Why Day Traders Need Hard Limits

Day trading moves fast. After a couple of losses, emotions push you to "make it back," which is how one bad day turns into a blown account. Professional prop firms enforce strict daily limits on their traders for exactly this reason.

## Rules Many Successful Day Traders Use

| Rule | Example |
|---|---|
| **Max daily loss** | Stop trading for the day at −2% to −3% of the account (or −3R) |
| **Max consecutive losses** | Three losing trades in a row → done for the day |
| **Max trades per day** | E.g., no more than 5 trades. Forces selectivity |
| **Time cutoff** | No new trades after 11:30 a.m. unless an A+ setup appears |
| **Green-day protection** | If up 3R+, stop trading or cut size in half to protect the day |

> [!key] Your max daily loss is set BEFORE the open
> Write it down. When you hit it, close the platform. It's not a punishment; it's protecting your ability to trade tomorrow.

## Overtrading

**Overtrading** means taking trades that don't meet your rules out of boredom, FOMO, or revenge. Signs:
- Trading during the lunch chop
- Entering trades without a clear stop
- Increasing size after losses
- Taking setups you've never practiced

## The PDT Rule in Practice

If your margin account is under the PDT equity minimum (historically $25,000), you're limited to **3 day trades per rolling 5 business days**. That forces you to be picky, which isn't the worst thing for a beginner. Alternatives: a cash account (no PDT, but cash must settle) or swing trading. Always confirm current rules with your broker.

## Building Up Gradually

1. **Simulator** until you're consistently following your rules (several weeks minimum)
2. **Tiny size live** (e.g., 10–50 shares). Real money feels different
3. Increase size only after **a month or more** of positive results with consistent rule-following

> [!warn] Size up slowly, size down fast
> After a losing week, cut your size. After a strong month, increase it a little. Never double your size to "recover" losses.`
    }
  ],

  questions: [

    // ── Premarket ──
    { id: "m5-pm-1", topic: "dt-premarket",
      stem: "What makes a stock 'in play' for day traders?",
      options: ["It's a well-known brand", "A catalyst, unusual relative volume, and a meaningful gap", "It's down 1% with normal volume", "It has a high dividend"],
      correct: 1, explanation: "Stocks in play have news, unusual volume, and movement. That's where the opportunity and liquidity are." },
    { id: "m5-pm-2", topic: "dt-premarket",
      stem: "Which levels should a day trader mark before the open?",
      options: ["Only the 200-week moving average", "Premarket high/low, prior day high/low, prior close, major daily levels", "The company's IPO price", "None; levels don't matter intraday"],
      correct: 1, explanation: "These are the levels other day traders watch, where breakouts and reversals most often happen." },
    { id: "m5-pm-3", topic: "dt-premarket",
      stem: "A stock is up 40% premarket but you can't find any news. What's the best approach?",
      options: ["Buy aggressively; it must know something", "Be cautious. Moves without a catalyst are often thin or manipulated", "Short it with no stop", "It's a guaranteed winner"],
      correct: 1, explanation: "Without a real catalyst, big premarket moves are often low-quality and prone to sharp reversals." },
    { id: "m5-pm-4", topic: "dt-premarket",
      stem: "Many key economic reports (CPI, jobs) are released at what time ET?",
      options: ["6:00 a.m.", "8:30 a.m.", "12:00 p.m.", "5:00 p.m."],
      correct: 1, explanation: "Major economic data is often released at 8:30 a.m. ET, before the open, and can move the whole market." },
    { id: "m5-pm-5", topic: "dt-premarket",
      stem: "Why is it valuable when a day trade lines up with a breakout on the daily chart?",
      options: ["It isn't", "Both short-term and longer-term buyers support the move", "It means no stop is needed", "Brokers give a discount"],
      correct: 1, explanation: "Higher-timeframe alignment adds swing and institutional buyers to the intraday momentum." },

    // ── ORB ──
    { id: "m5-orb-1", topic: "dt-orb",
      stem: "What is the 'opening range'?",
      options: ["Yesterday's full range", "The high and low of the first few minutes of trading (e.g., 5 or 15 min)", "The premarket range", "The 52-week range"],
      correct: 1, explanation: "The opening range is the high and low set during the first chosen period after 9:30." },
    { id: "m5-orb-2", topic: "dt-orb",
      stem: "The 15-minute opening range is $30.00–$30.70. A long ORB trader would enter:",
      options: ["Below $30.00", "On a break above $30.70", "At $30.35 anytime", "At the close"],
      correct: 1, explanation: "A long ORB triggers when price breaks above the opening range high." },
    { id: "m5-orb-3", topic: "dt-orb",
      stem: "Same range ($30.00–$30.70). Entry $30.72, stop at the range midpoint $30.35. What's 2R?",
      options: ["$31.09", "$31.46", "$31.72", "$30.92"],
      correct: 1, explanation: "Risk = $30.72 − $30.35 = $0.37. 2R = $0.74. Target = $30.72 + $0.74 = $31.46." },
    { id: "m5-orb-4", topic: "dt-orb",
      stem: "Which condition makes an ORB trade LESS attractive?",
      options: ["High relative volume", "A very wide opening range, making the stop far away", "Strong catalyst", "Price above VWAP"],
      correct: 1, explanation: "A wide range means a wide stop and poor risk/reward unless the target is much farther." },
    { id: "m5-orb-5", topic: "dt-orb",
      stem: "Why do many new day traders wait for the 5- or 15-minute range to form before trading?",
      options: ["Orders aren't accepted before then", "The first minutes have the widest spreads and most fakeouts", "Prices are fixed until 9:45", "It's an SEC rule"],
      correct: 1, explanation: "Right at the open, volatility and spreads are extreme. Waiting gives structure and clearer levels." },

    // ── Setups ──
    { id: "m5-su-1", topic: "dt-setups",
      stem: "Why is the 'first pullback' after a strong opening move often a clean setup?",
      options: ["It's always the low of the day", "Traders who missed the initial move are waiting to buy the first dip", "Volume is always zero", "It's required to happen"],
      correct: 1, explanation: "Pent-up demand from traders who missed the first leg often supports the first orderly pullback." },
    { id: "m5-su-2", topic: "dt-setups",
      stem: "A stock opened red (below yesterday's close) and pushes up through yesterday's close. This is called:",
      options: ["Green-to-red", "Red-to-green", "A gap fill short", "A death cross"],
      correct: 1, explanation: "Red-to-green moves through the prior close often trigger a burst of buying." },
    { id: "m5-su-3", topic: "dt-setups",
      stem: "What time window is often called the day trader's 'sweet spot'?",
      options: ["9:45–10:30 a.m. ET", "12:00–1:30 p.m. ET", "4:00–6:00 p.m. ET", "6:00–8:00 a.m. ET"],
      correct: 0, explanation: "After the wild first minutes but while volume is still high, setups tend to be cleanest." },
    { id: "m5-su-4", topic: "dt-setups",
      stem: "A stock trending above VWAP pulls back to VWAP on light volume and holds. What's the setup?",
      options: ["VWAP rejection short", "VWAP pullback long", "Gap fill", "Death cross"],
      correct: 1, explanation: "In an intraday uptrend, a light-volume pullback that holds VWAP is a classic long entry." },
    { id: "m5-su-5", topic: "dt-setups",
      stem: "What's typically true of the 11:30 a.m. – 2:00 p.m. ET window?",
      options: ["Highest volume of the day", "Lunch chop: lower volume, more false moves", "The market is closed", "Best time for breakouts"],
      correct: 1, explanation: "Midday volume dries up and price action gets choppy. Many professionals reduce or stop trading." },

    // ── Level 2 ──
    { id: "m5-l2-1", topic: "dt-level2",
      stem: "What does Level 2 show that Level 1 doesn't?",
      options: ["The company's earnings", "Bids and asks waiting at multiple price levels, with sizes", "Historical prices", "Analyst ratings"],
      correct: 1, explanation: "Level 1 shows only the best bid/ask. Level 2 shows the depth of orders at each price." },
    { id: "m5-l2-2", topic: "dt-level2",
      stem: "On the tape, a rapid burst of trades printing at the ask suggests:",
      options: ["Aggressive selling", "Aggressive buying", "The stock is halted", "Nothing"],
      correct: 1, explanation: "Trades at the ask mean buyers are paying the seller's price, which shows urgent demand." },
    { id: "m5-l2-3", topic: "dt-level2",
      stem: "Why can Level 2 be misleading?",
      options: ["It shows trades from last week", "Orders can be canceled instantly, and big players hide size in iceberg orders and dark pools", "It's only for options", "It's always accurate"],
      correct: 1, explanation: "Displayed orders can vanish, some are deceptive, and much institutional volume is hidden." },
    { id: "m5-l2-4", topic: "dt-level2",
      stem: "A large ask (e.g., 25,000 shares at $20.05) keeps reappearing after being partially bought. This may indicate:",
      options: ["A hidden seller reloading at that price", "The stock will definitely break out", "A trading halt", "A dividend"],
      correct: 0, explanation: "A refreshing ask suggests a big seller is working a large order there, which can cap price." },
    { id: "m5-l2-5", topic: "dt-level2",
      stem: "How should a beginner use Level 2 and the tape?",
      options: ["As their only decision tool", "As a confirmation tool after learning chart structure", "Never", "Only after hours"],
      correct: 1, explanation: "Order flow tools fine-tune entries at key levels, but they don't replace a setup." },

    // ── Execution ──
    { id: "m5-ex-1", topic: "dt-execution",
      stem: "What is a 'marketable limit order'?",
      options: ["A limit order far below the market", "A limit order priced at or slightly through the ask, so it fills fast but caps your price", "A market order after hours", "A stop-loss"],
      correct: 1, explanation: "It behaves like a market order but protects you from paying far more than intended in a fast market." },
    { id: "m5-ex-2", topic: "dt-execution",
      stem: "What triggers an LULD halt?",
      options: ["A CEO resigns", "A stock moves too far, too fast outside its price bands", "Low volume", "End of day"],
      correct: 1, explanation: "Limit Up–Limit Down halts pause trading (about 5 minutes) when price moves outside its allowed band." },
    { id: "m5-ex-3", topic: "dt-execution",
      stem: "Why are trading halts dangerous for day traders?",
      options: ["They're not", "You can't exit during the halt, and the stock may reopen far past your stop", "Halts only happen to large-caps", "They improve fills"],
      correct: 1, explanation: "Halts freeze trading. Stops can't execute, and the reopen price may be much worse." },
    { id: "m5-ex-4", topic: "dt-execution",
      stem: "You average $0.03 of slippage per share on both entry and exit. On 100 shares, what does that cost per round trip?",
      options: ["$0.06", "$3", "$6", "$30"],
      correct: 2, explanation: "$0.03 × 2 sides × 100 shares = $6 per round trip. Over hundreds of trades, that's significant." },
    { id: "m5-ex-5", topic: "dt-execution",
      stem: "What's the main benefit of practicing hotkeys in a simulator first?",
      options: ["It's required by brokers", "Hotkeys send orders instantly, so mistakes are costly; practice builds safe muscle memory", "Simulators have better prices", "It's faster to earn money"],
      correct: 1, explanation: "A wrong keystroke can send the wrong size or direction instantly. Practice before using real money." },

    // ── Daily limits ──
    { id: "m5-dl-1", topic: "dt-daily-limits",
      stem: "A $30,000 account uses a 2% max daily loss. At what loss should the trader stop for the day?",
      options: ["$60", "$300", "$600", "$6,000"],
      correct: 2, explanation: "2% of $30,000 = $600. Once that's hit, close the platform." },
    { id: "m5-dl-2", topic: "dt-daily-limits",
      stem: "After three losses in a row, you feel a strong urge to 'make it back' with a bigger trade. This is:",
      options: ["A smart strategy", "Revenge trading, a classic path to big losses", "Required by your broker", "Good risk management"],
      correct: 1, explanation: "Revenge trading after losses leads to bigger, worse trades. A consecutive-loss rule prevents it." },
    { id: "m5-dl-3", topic: "dt-daily-limits",
      stem: "Which of these is a sign of overtrading?",
      options: ["Taking only A+ setups", "Trading during lunch chop out of boredom, without clear stops", "Stopping after hitting your daily loss", "Journaling every trade"],
      correct: 1, explanation: "Trading for activity rather than setups, especially without stops, is overtrading." },
    { id: "m5-dl-4", topic: "dt-daily-limits",
      stem: "In a margin account under the PDT equity minimum, how many day trades are allowed per rolling 5 business days?",
      options: ["Unlimited", "3", "10", "0"],
      correct: 1, explanation: "Under PDT rules, accounts below the minimum are limited to 3 day trades per 5 rolling business days. Confirm current rules with your broker." },
    { id: "m5-dl-5", topic: "dt-daily-limits",
      stem: "What's the recommended progression for a new day trader?",
      options: ["Start with max size to learn faster", "Simulator → tiny live size → slowly increase after consistent results", "Skip the simulator entirely", "Double size after every loss"],
      correct: 1, explanation: "Build skill in simulation, then real-money experience at small size, then scale gradually." },
    { id: "m5-dl-6", topic: "dt-daily-limits",
      stem: "What's the right response after a losing week?",
      options: ["Double your size", "Cut your size", "Remove your stops", "Trade more setups"],
      correct: 1, explanation: "Size down fast, size up slowly. Reduce size until you're executing well again." },
    { id: "m5-su-6", topic: "dt-setups",
      stem: "A stock opens near its low, holds above VWAP all day with shallow pullbacks, and closes near its high. What kind of day is this?",
      options: ["Range day", "Trend day", "Inside day", "Halt day"],
      correct: 1, explanation: "Trend days open at one extreme and close at the other, staying on one side of VWAP. Buy pullbacks and don't fade them." },
    { id: "m5-su-7", topic: "dt-setups",
      stem: "On a range (rotational) day, which approach tends to work better?",
      options: ["Holding breakouts all day", "Fading moves near the range edges with quick profits", "Adding to losers", "Ignoring VWAP"],
      correct: 1, explanation: "Range days reverse at the edges and chop around VWAP, so breakouts often fail." }
  ]
});
