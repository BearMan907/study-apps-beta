// Trading Academy — Module 4: Swing Trading

window.TA_MODULES = window.TA_MODULES || [];
window.TA_MODULES.push({
  id: "swing-trading",
  number: 4,
  title: "Swing Trading",
  subtitle: "A complete process: market context, scanning, setups, entries, stops, exits, and overnight risk",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — Workflow & Market Context
    // ─────────────────────────────────────────────────────────────
    {
      id: "swing-workflow",
      title: "The Swing Trader's Routine & Market Context",
      content: `## A Process That Fits Around a Job

Swing trading works well part-time because most of the work happens **outside market hours**:

| When | Task | Time |
|---|---|---|
| **Weekend** | Review the market trend, sectors, and build the week's watchlist | 1–2 hours |
| **Each evening** | Check open positions, update stops, scan for new setups, set alerts/orders | 20–45 min |
| **During the day** | Orders and alerts do the work. Glance at alerts if they fire | Minimal |
| **Weekly** | Journal review: what worked, what didn't (Module 7) | 30 min |

> [!tip] Decide when the market is closed
> Make your plan in the evening when you're calm, and let your orders execute it. Most bad swing trades come from impulsive clicks during the trading day.

## Step 1: Read the Overall Market

William O'Neil's research found that roughly **3 out of 4 stocks follow the general market direction**. Long setups work far better when the market is healthy. Check the major index ETFs:

| Market condition | Signs on SPY / QQQ | Swing approach |
|---|---|---|
| **Uptrend** | Above rising 50-day, higher highs/lows | Be aggressive with long setups |
| **Choppy / range** | Flat 50-day, overlapping candles | Smaller size, fewer trades, quicker profits |
| **Downtrend** | Below falling 50-day, lower highs/lows | Mostly cash, or short setups if experienced |

## Step 2: Find the Strongest Sectors

Money rotates between sectors (tech, energy, healthcare, financials, etc.). Look at sector ETFs like XLK (tech), XLE (energy), XLF (financials), XLV (healthcare). The best long trades usually come from **leading stocks in leading sectors**.

## Step 3: Relative Strength

**Relative strength** compares a stock's performance to the market. If SPY is down 5% this month and your stock is up 8%, it has strong relative strength. When the market recovers, those leaders often run first and farthest.

> [!tip] Go deeper
> Module 8 covers the professional tools for this step: **distribution days**, **follow-through days**, **market breadth**, and **stage analysis**.

> [!key] Top-down approach
> Market → sector → stock → setup. Don't go hunting for setups in a vacuum. A great chart in a weak sector, during a falling market, often fails.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — Scanning & Watchlists
    // ─────────────────────────────────────────────────────────────
    {
      id: "swing-scanning",
      title: "Scanning & Building a Watchlist",
      content: `## Why Scan?

There are thousands of U.S. stocks. A **scanner** (or screener) filters them down to a handful worth looking at. Free tools like Finviz and TradingView, plus most broker platforms, have stock screeners.

## A Solid Starter Scan for Long Swing Trades

| Filter | Example setting | Why |
|---|---|---|
| **Price** | Above $10 | Avoids penny-stock behavior |
| **Average volume** | Above 500K–1M shares/day | Liquidity: tight spreads, clean fills |
| **Trend** | Price above the 50-day SMA, 50-day above 200-day | Only stocks already in uptrends |
| **Performance** | Up strongly over the last 1–3 months | Relative strength leaders |
| **Near highs** | Within ~15% of 52-week high | Strong stocks make new highs |

That might return 50–200 stocks. Then **look at the charts by hand** and keep only the ones showing a clear setup.

## Building the Watchlist

Sort the survivors into two groups:

1. **Ready**: a setup is in place right now (a tight flag, a pullback to the 20 EMA). Plan an entry and set alerts/orders tonight.
2. **Developing**: a good stock, but no setup yet. Check again in a few days.

> [!tip] Quality over quantity
> A focused watchlist of 5–15 names you know well beats 80 stocks you glance at. You'll recognize when something is "different" about a chart you watch every day.

## Two Filters the Pros Add

- **RS line at new highs**: plot the stock divided by the S&P 500. When that line makes a new high **before** price does, institutions are favoring the stock. William O'Neil's *Investor's Business Daily* made this a core signal.
- **ADR% (average daily range)**: momentum swing traders often require 3.5–5%+ so the stock can move enough to matter in a few weeks (Module 8).

## Alerts

Set price alerts at your trigger levels (for example, the flag high). The alert tells you when it's time to act, so you don't have to stare at screens.

## The Fuel Behind Big Winners

Charts show *when* to buy. Fundamentals often explain *why* a move lasts. O'Neil's and Minervini's studies of the biggest winning stocks found most of them had **strong, accelerating earnings and sales growth** before their big runs: quarterly EPS up roughly 25% or more versus a year earlier, often speeding up quarter after quarter.

You don't need to be an analyst. A quick check on a free site (latest quarterly EPS and revenue growth, next earnings date) separates a stock with real fuel from one that's only bouncing on hype.

## What to Avoid in Your Scan

- Stocks with **earnings in the next few days** (unless you deliberately want that risk)
- Extremely extended stocks far above their moving averages, since chasing these has poor risk/reward
- Low-float, low-priced stocks with huge spreads
- Stocks in clear downtrends ("cheap" usually isn't a reason to buy)`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — Core Setups
    // ─────────────────────────────────────────────────────────────
    {
      id: "swing-setups",
      title: "Core Swing Setups",
      content: `## Setup 1: The Pullback to a Moving Average

In a strong uptrend, buy when price pulls back to the **10 or 20 EMA** (or the 50-day SMA in a slower trend) and shows signs of turning back up.

**Checklist**
- Clear uptrend (higher highs and lows, rising MAs)
- Pullback on **lighter volume** (sellers aren't aggressive)
- Price reaches the MA, ideally where it lines up with prior support
- A reversal candle (hammer, bullish engulfing) or a move back above the prior day's high

<div class="figure" data-candles="60 61.2 59.8 61.0, 61.0 62.3 60.8 62.1, 62.1 63.4 61.9 63.2, 63.2 64.6 63.0 64.4, 64.4 64.6 63.5 63.7, 63.7 63.9 62.8 63.0, 63.0 63.2 62.2 62.5, 62.5 63.6 61.9 63.4, 63.4 64.8 63.3 64.7, 64.7 66.0 64.5 65.8" data-ma="4|Short MA|gold" data-volume="9,10,11,10,6,5,5,9,12,12" data-marks="7|Entry trigger|green" data-cap="Pullback to the moving average on light volume, a hammer-like turn, then a move above the prior day's high triggers entry."></div>

## Setup 2: Breakout From a Base

After a run-up, a stock consolidates in a tight sideways range (a **flat base** or **flag**) for 1–6 weeks. Buy when it breaks above the range high on **strong volume**.

**Checklist**
- Prior uptrend leading into the base
- Base is tight, with volatility contracting (smaller candles, lower volume)
- Breakout volume at least 1.5× average
- Market and sector are healthy

## Setup 3: Breakout and Retest

The stock breaks out, then pulls back to the breakout level (old resistance) and holds it as new support. This gives a **second chance entry** with a tighter stop than buying the breakout itself.

## Setup 4 (Advanced): Failed Rally Short

In a downtrend, the stock rallies up to a falling moving average or prior support-turned-resistance and fails. Short on the breakdown below the failure candle's low. **Learn longs first.** Shorting has extra risks (Module 1).

> [!key] Pick one setup and master it
> Professional swing traders often make most of their money from one or two setups they know deeply. Pick one, paper trade it 20+ times, and journal every result before adding another.

## What a Setup Must Define

| Element | Example (flag breakout) |
|---|---|
| **Trigger** | Price trades above $45.20 (flag high) |
| **Stop** | $43.40 (below flag low) |
| **Target** | $49.60 (measured move) or next resistance |
| **Invalidation** | Breaks the flag low before triggering → cancel the order |`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — Entries & Stops
    // ─────────────────────────────────────────────────────────────
    {
      id: "swing-entries-stops",
      title: "Entries & Stop Placement",
      content: `## Entry Methods

| Method | How | Pros | Cons |
|---|---|---|---|
| **Buy stop above trigger** | Order to buy if price trades above the setup high (e.g., prior day's high) | Only enters if the market proves you right | Pays a slightly higher price |
| **Limit at support** | Limit buy at the moving average / support zone | Better price, tighter stop | May not fill; can catch a falling knife |
| **Close confirmation** | Buy near the close if the day closed above the level | Avoids intraday fakeouts | Wider stop, sometimes gappy next day |

A popular swing technique: **buy stop just above the prior day's high**. If the stock doesn't push above yesterday's high, you never get in. It's a built-in filter.

## Where to Put Your Stop

Your stop goes where **the trade idea is proven wrong**, not at a random percentage.

| Setup | Logical stop |
|---|---|
| Pullback to MA | Below the pullback's swing low (or a close below the MA) |
| Base breakout | Below the base low, or the middle of the base for tighter risk |
| Breakout retest | Back below the breakout level |
| Hammer reversal | Below the hammer's low |

Then check it against **ATR**. If the stop is less than ~0.5 ATR away, noise will likely hit it. If it's 4+ ATR away, the setup is too loose. Skip it or wait for a tighter one.

> [!key] Stop first, then size
> 1. Find the logical stop. 2. Measure the distance from entry. 3. Calculate shares so hitting that stop loses only your planned risk (Module 6). **Never move a stop farther away** to avoid taking a loss.

## The Hard Cap on Any Loss

William O'Neil's rule was to **cut any loss at 7–8% below the purchase price, no exceptions**. Mark Minervini uses a similar hard maximum and aims for an **average** loss much smaller than that. Even if your chart stop is lower, a hard cap protects you from a setup you misjudged.

## Order Placement for a Swing Trade

1. Evening: place a **buy stop** order at the trigger (DAY or GTC).
2. Once filled: immediately place a **GTC stop-loss** order.
3. Optional: place a GTC limit sell at your target, or use a bracket/OCO order to do both.

## Don't Chase

If the stock gaps far above your trigger at the open (for example, your trigger was $45.20 and it opens at $47.50), your risk to the stop just more than doubled. Many traders cancel the trade or use a smaller size. A missed trade costs nothing. A chased trade often costs a lot.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 5 — Exits & Trade Management
    // ─────────────────────────────────────────────────────────────
    {
      id: "swing-exits",
      title: "Exits & Managing the Trade",
      content: `## Exits Make the Money

Entries get all the attention, but exits decide your results. Every trade needs a plan for three outcomes: it **fails**, it **works**, or it **does nothing**.

## 1. When It Fails: The Stop

Your stop-loss handles this. Let it work. Taking small losses quickly is the most important habit in trading.

## 2. When It Works: Taking Profits

| Method | How it works | Best for |
|---|---|---|
| **Fixed target** | Sell at next resistance or a set R-multiple (e.g., 2R or 3R) | Range-bound markets, beginners |
| **Partial profits** | Sell ⅓–½ at 2R, trail the rest | Balancing locking in gains with catching big runs |
| **Trailing stop on MA** | Exit when price closes below the 10 or 20 EMA | Strong trending stocks |
| **Trailing swing lows** | Move stop up under each new higher low | Trend riding |

> [!tip] Move to break-even, carefully
> Once a trade reaches about +1.5R to +2R, many traders raise the stop to their entry price (break-even). Do it too early and normal pullbacks will knock you out of good trades.

## 3. When It Does Nothing: The Time Stop

If a breakout trade hasn't moved after **5–10 trading days**, the momentum thesis is probably wrong. A **time stop** frees your capital (and attention) for better setups.

## Selling Into Strength

Professionals often sell **while the stock is rising**, not after it turns down. When there are plenty of buyers, it's easy to get a good fill.
- **Extended far above the 10-day or 50-day MA** (e.g., 20%+ above the 50-day for a typical stock): consider trimming
- **Climax run**: the biggest up day and widest range since the breakout, often after several straight up days, frequently marks a short-term top
- **O'Neil's 20–25% rule**: take most profits at 20–25% gains, **except** when a stock rises 20%+ within three weeks of the breakout. Those strongest movers are held at least eight weeks, because they can become the big winners

## Signs to Exit Early

- A big reversal candle on heavy volume against you near resistance
- The market (SPY) breaks down hard through key support
- Earnings approaching that you don't want to hold through
- The reason you entered is no longer true

## Example Trade Plan

> [!key] Bull flag swing in a $50 stock
> - Entry: buy stop $50.20 (above flag high)
> - Stop: $48.70 (below flag low) → risk = $1.50/share = 1R
> - Target 1: $53.20 (+2R), sell half
> - Then: trail the rest with a close below the 10 EMA
> - Time stop: no progress after 7 trading days → exit`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 6 — Earnings, News & Overnight Risk
    // ─────────────────────────────────────────────────────────────
    {
      id: "swing-overnight-risk",
      title: "Earnings, News & Overnight Risk",
      content: `## The Gap Problem

Stop-losses only work while the market is open and trading continuously. Overnight, news can hit and the stock can **open far past your stop**. That's the biggest structural risk in swing trading.

Example: Long 200 shares at $50, stop $48 (planned loss $400). Earnings disappoint, stock opens at $42 → actual loss **$1,600**, which is 4× what you planned.

## Earnings Season

Companies report earnings quarterly, usually before the open or after the close. Moves of 5–15% (or more) are common.

| Choice | Pros | Cons |
|---|---|---|
| **Exit before earnings** | Eliminates the biggest gap risk | Might miss a big gap up |
| **Hold with a reduced size** | Limits damage if wrong | Still a gamble |
| **Hold full size** | Max upside | Results are mostly luck, not skill |

> [!warn] Always know the date
> Before entering any swing trade, check when the company reports earnings. Most brokers and sites like Earnings Whispers or Nasdaq.com list dates.

## Other Scheduled Events

- **FOMC (Federal Reserve) announcements**: can move the whole market
- **CPI (inflation) and jobs reports**: released at 8:30 a.m. ET, often gap the market
- **FDA decisions** (biotech), product launches, investor days
- **Index rebalances and options expiration**: unusual volume

## Managing Overnight Risk

1. **Position size for the gap.** Ask: "If this gaps 10% against me, can I live with that?" If not, trade smaller.
2. **Diversify across sectors.** Five semiconductor stocks are really one big bet.
3. **Limit total open risk.** Many traders cap total open risk at around 5–6% of the account across all positions.
4. **Hold winners, not hopes.** Positions already in profit give you a cushion against a bad gap.

> [!key] Correlation is hidden risk
> In a market-wide selloff, nearly everything falls together. Holding eight long positions is not "diversified" if they're all high-momentum tech stocks.`
    }
  ],

  questions: [

    // ── Workflow ──
    { id: "m4-wf-1", topic: "swing-workflow",
      stem: "When do swing traders typically do most of their analysis and planning?",
      options: ["Only during the first 5 minutes of the open", "Outside market hours: evenings and weekends", "During the lunch hour", "They don't plan"],
      correct: 1, explanation: "Swing trading uses daily charts, so analysis can be done when markets are closed and executed with pre-set orders and alerts." },
    { id: "m4-wf-2", topic: "swing-workflow",
      stem: "Roughly what share of stocks tend to follow the overall market's direction?",
      options: ["About 10%", "About 25%", "About 75%", "100%"],
      correct: 2, explanation: "A commonly cited rule: about 3 out of 4 stocks move with the general market, which is why market context matters." },
    { id: "m4-wf-3", topic: "swing-workflow",
      stem: "SPY is below a falling 50-day moving average and making lower lows. What's the most sensible approach for a long-only swing trader?",
      options: ["Be extra aggressive buying dips", "Mostly cash, fewer or no new long trades", "Use maximum margin", "Buy the weakest stocks"],
      correct: 1, explanation: "In a market downtrend, most long setups fail. Preserving capital until conditions improve is a real strategy." },
    { id: "m4-wf-4", topic: "swing-workflow",
      stem: "Your stock is up 8% this month while SPY is down 5%. This shows:",
      options: ["Weak relative strength", "Strong relative strength", "The stock is overbought", "The stock will fall soon"],
      correct: 1, explanation: "Outperforming a falling market signals strong demand. Those leaders often run hardest when the market turns up." },
    { id: "m4-wf-5", topic: "swing-workflow",
      stem: "What's the correct order of a top-down analysis?",
      options: ["Setup → stock → sector → market", "Market → sector → stock → setup", "Stock → news → social media → buy", "Sector → setup → market → stock"],
      correct: 1, explanation: "Start broad (market health), narrow to leading sectors, then find strong stocks, then look for a precise setup." },

    // ── Scanning ──
    { id: "m4-sc-1", topic: "swing-scanning",
      stem: "Why include a minimum average volume (e.g., 500K–1M shares/day) in a swing scan?",
      options: ["To find cheaper stocks", "For liquidity: tight spreads and reliable fills", "Volume is required by law", "To avoid ETFs"],
      correct: 1, explanation: "Liquid stocks let you enter and exit cleanly without big spreads or slippage." },
    { id: "m4-sc-2", topic: "swing-scanning",
      stem: "Which scan filter helps you focus on stocks already in uptrends?",
      options: ["Price below the 200-day SMA", "Price above the 50-day SMA, 50-day above 200-day", "52-week low", "Highest dividend yield"],
      correct: 1, explanation: "Stacked moving averages (price > 50 > 200) are a simple trend filter for long candidates." },
    { id: "m4-sc-3", topic: "swing-scanning",
      stem: "Your scan returns 120 stocks. What's the next step?",
      options: ["Buy all of them", "Review the charts by hand and keep only clear setups", "Pick the 10 cheapest", "Ignore the scan"],
      correct: 1, explanation: "A scan narrows the universe; your eyes on the chart decide which actually have a tradable setup." },
    { id: "m4-sc-4", topic: "swing-scanning",
      stem: "Why might you skip a stock with great chart action in your scan?",
      options: ["It reports earnings in two days", "It's above its 50-day SMA", "It has high volume", "It's in a strong sector"],
      correct: 0, explanation: "Upcoming earnings bring large gap risk. Many swing traders avoid new entries right before a report." },
    { id: "m4-sc-5", topic: "swing-scanning",
      stem: "What's the main benefit of a small, focused watchlist (5–15 names)?",
      options: ["Brokers charge less", "You learn each chart's behavior well and can act decisively", "More stocks always means more profits", "It eliminates risk"],
      correct: 1, explanation: "Watching fewer stocks closely helps you spot real setups and changes in behavior." },

    // ── Setups ──
    { id: "m4-st-1", topic: "swing-setups",
      stem: "In a pullback-to-MA setup, how should volume ideally behave during the pullback?",
      options: ["Heavier than the advance", "Lighter than the advance", "Exactly equal", "Volume isn't relevant"],
      correct: 1, explanation: "Light-volume pullbacks show sellers aren't aggressive; buyers are just pausing." },
    { id: "m4-st-2", topic: "swing-setups",
      stem: "What is a key feature of a high-quality base before a breakout?",
      options: ["Wide, sloppy price swings", "Tight price action with contracting volatility and volume", "A series of lower lows", "Huge volume every day"],
      correct: 1, explanation: "Tight, quiet bases show supply drying up, which often leads to powerful breakouts." },
    { id: "m4-st-3", topic: "swing-setups",
      stem: "What's the advantage of a breakout-and-retest entry versus buying the initial breakout?",
      options: ["Guaranteed profit", "Usually a tighter stop and confirmation the level held", "No need for a stop", "Always a higher price"],
      correct: 1, explanation: "Buying the retest of old resistance lets you place a stop just under it, so risk is smaller and the level has been proven." },
    { id: "m4-st-4", topic: "swing-setups",
      stem: "What should every setup define before you trade it?",
      options: ["Only the entry", "Trigger, stop, target, and invalidation", "How you'll feel", "Which social media account recommended it"],
      correct: 1, explanation: "A complete plan defines when you get in, where you're wrong, where you take profit, and what cancels the idea." },
    { id: "m4-st-5", topic: "swing-setups",
      stem: "What's the recommended approach when learning swing setups?",
      options: ["Learn 10 setups at once", "Master one setup with 20+ paper trades before adding another", "Only trade shorts", "Copy random setups daily"],
      correct: 1, explanation: "Depth beats breadth. Mastering one setup builds real pattern recognition and reliable statistics." },
    { id: "m4-st-6", topic: "swing-setups",
      stem: "A breakout from a base should ideally come on volume of at least:",
      options: ["Half the average", "About 1.5× the average or more", "Exactly average", "Zero"],
      correct: 1, explanation: "Expanding volume on the breakout signals real institutional demand behind the move." },

    // ── Entries & stops ──
    { id: "m4-es-1", topic: "swing-entries-stops",
      stem: "What's the benefit of entering with a buy stop just above the prior day's high?",
      options: ["You get the lowest price of the day", "You only get in if price proves strength by exceeding yesterday's high", "It avoids all losses", "It's the only legal method"],
      correct: 1, explanation: "A buy stop above the prior high acts as a filter: if the stock doesn't push higher, you never enter." },
    { id: "m4-es-2", topic: "swing-entries-stops",
      stem: "Where should a stop-loss logically be placed?",
      options: ["Exactly 5% below entry, always", "Where the trade idea is proven wrong, like below the setup's swing low", "Wherever feels comfortable", "Above the entry for a long"],
      correct: 1, explanation: "Stops belong at the price that invalidates the setup, then position size adjusts to that distance." },
    { id: "m4-es-3", topic: "swing-entries-stops",
      stem: "Your trade is down and approaching your stop. What should you do?",
      options: ["Move the stop lower to give it room", "Let the stop work as planned", "Remove the stop", "Buy more to average down"],
      correct: 1, explanation: "Moving a stop farther away turns a small planned loss into a large unplanned one. Never widen stops to avoid a loss." },
    { id: "m4-es-4", topic: "swing-entries-stops",
      stem: "Your trigger was $45.20 with a stop at $43.40, but the stock opens at $47.50. What happened to your risk?",
      options: ["It stayed the same", "It more than doubled ($1.80 → $4.10 per share)", "It disappeared", "It cut in half"],
      correct: 1, explanation: "Risk = entry − stop. $47.50 − $43.40 = $4.10 vs. the planned $1.80. Many traders skip or reduce size when chasing like this." },
    { id: "m4-es-5", topic: "swing-entries-stops",
      stem: "A swing stock's ATR is $2.00 and your planned stop is $0.60 below entry. What's the concern?",
      options: ["The stop is too wide", "The stop is inside normal noise and likely to be hit randomly", "ATR is irrelevant", "Nothing; it's perfect"],
      correct: 1, explanation: "A stop at 0.3 ATR is easily triggered by normal daily movement. Use a more logical level or skip the trade." },
    { id: "m4-es-6", topic: "swing-entries-stops",
      stem: "After your swing entry fills, what should you do immediately?",
      options: ["Check social media", "Place your GTC stop-loss order", "Wait to see how it goes", "Buy a second position"],
      correct: 1, explanation: "Protect the trade right away. A GTC stop stays active across days until you change it." },

    // ── Exits ──
    { id: "m4-ex-1", topic: "swing-exits",
      stem: "Entry $50.20, stop $48.70. What's the +2R price target?",
      options: ["$51.70", "$53.20", "$54.70", "$52.20"],
      correct: 1, explanation: "1R = $1.50. 2R = $3.00. $50.20 + $3.00 = $53.20." },
    { id: "m4-ex-2", topic: "swing-exits",
      stem: "What is a 'time stop'?",
      options: ["A stop that only works at certain hours", "Exiting a trade that hasn't moved after a set number of days", "Closing everything at 4 p.m.", "A stop that moves every hour"],
      correct: 1, explanation: "If a momentum trade does nothing for 5–10 days, the thesis is likely wrong. Exit and redeploy capital." },
    { id: "m4-ex-3", topic: "swing-exits",
      stem: "What's the main tradeoff of taking partial profits at 2R and trailing the rest?",
      options: ["It guarantees no losses", "It locks in some gains while still allowing for a larger trend run", "It doubles commissions with no benefit", "It's only for day traders"],
      correct: 1, explanation: "Partials balance securing profit with letting a portion ride a big move." },
    { id: "m4-ex-4", topic: "swing-exits",
      stem: "What's the risk of moving your stop to break-even too early?",
      options: ["None", "Normal pullbacks may stop you out of trades that would have worked", "You'll pay higher taxes", "Your broker will close your account"],
      correct: 1, explanation: "Winning trades often retest the entry area. Tightening too soon gets you shaken out." },
    { id: "m4-ex-5", topic: "swing-exits",
      stem: "A trend-riding swing trader using the 10 EMA as a trailing exit would sell when:",
      options: ["Price touches the 10 EMA intraday once", "Price closes below the 10 EMA", "RSI hits 70", "Volume rises"],
      correct: 1, explanation: "Using a close below the MA (not just a touch) avoids being shaken out by intraday wicks." },

    // ── Overnight risk ──
    { id: "m4-or-1", topic: "swing-overnight-risk",
      stem: "Long 200 shares at $50 with a stop at $48. The stock gaps down to $42 at the open on bad earnings. Approximate loss?",
      options: ["$400", "$800", "$1,600", "$2,000"],
      correct: 2, explanation: "The stop fills near the open: ($50 − $42) × 200 = $1,600, which is 4× the planned $400." },
    { id: "m4-or-2", topic: "swing-overnight-risk",
      stem: "What is the most common way swing traders avoid earnings gap risk?",
      options: ["Exit or reduce the position before the report", "Remove their stop", "Add more shares", "Switch to penny stocks"],
      correct: 0, explanation: "Exiting before earnings eliminates the biggest scheduled gap risk; reducing size limits it." },
    { id: "m4-or-3", topic: "swing-overnight-risk",
      stem: "You hold five long positions, all semiconductor stocks. What's the hidden risk?",
      options: ["None; that's five separate trades", "They're highly correlated, effectively one large bet", "Semiconductors can't be swing traded", "Your stops won't work"],
      correct: 1, explanation: "Stocks in the same sector tend to move together. A sector selloff hits all five at once." },
    { id: "m4-or-4", topic: "swing-overnight-risk",
      stem: "Which scheduled event can gap the ENTIRE market?",
      options: ["A single company's earnings", "An FOMC rate decision or CPI report", "A CEO's interview", "A product review"],
      correct: 1, explanation: "Fed decisions and major economic data (CPI, jobs) affect the whole market." },
    { id: "m4-or-5", topic: "swing-overnight-risk",
      stem: "A common guideline for limiting total open risk across all swing positions is:",
      options: ["No limit", "About 5–6% of the account", "50% of the account", "100% on one trade"],
      correct: 1, explanation: "Capping total open risk around 5–6% keeps a bad market day or correlated gap from doing major damage." },
    { id: "m4-sc-6", topic: "swing-scanning",
      stem: "A stock's relative strength line (stock ÷ S&P 500) makes a new high while price is still below its old high. What does this suggest?",
      options: ["The stock is weak", "Institutions are favoring it versus the market; a breakout may follow", "The S&P 500 is about to crash", "Nothing; RS lines are random"],
      correct: 1, explanation: "An RS line leading price to new highs shows the stock is outperforming, a classic sign of a future leader." },
    { id: "m4-es-7", topic: "swing-entries-stops",
      stem: "What was William O'Neil's well-known maximum-loss rule for buying stocks?",
      options: ["Never sell at a loss", "Cut any loss at 7–8% below the purchase price", "Sell only after a 50% loss", "Hold losers until they recover"],
      correct: 1, explanation: "O'Neil's rule caps damage from any one mistake. Top traders aim for average losses well below it." },
    { id: "m4-ex-6", topic: "swing-exits",
      stem: "Under O'Neil's guideline, a stock jumps 20% within 2 weeks of breaking out. What does the rule suggest?",
      options: ["Sell everything immediately", "Hold at least eight weeks, because it may be a big winner", "Short it", "Average down"],
      correct: 1, explanation: "O'Neil's exception: unusually fast 20%+ gains right after a breakout mark potential leaders worth holding at least eight weeks." },
    { id: "m4-ex-7", topic: "swing-exits",
      stem: "What is a 'climax run'?",
      options: ["A slow, steady advance", "The largest up day and widest range since the breakout, after several up days, often near a short-term top", "A gap down on earnings", "The first day of a breakout"],
      correct: 1, explanation: "Exhaustion moves often look like the strongest day of the run. Selling into them captures gains before a pullback." },
    { id: "m4-sc-7", topic: "swing-scanning",
      stem: "What did O'Neil's and Minervini's studies find most big winning stocks had before their major runs?",
      options: ["Very low share prices", "Strong, often accelerating earnings and sales growth", "No institutional ownership", "Falling revenue"],
      correct: 1, explanation: "Big winners usually had real growth behind them (e.g., quarterly EPS up 25%+ year over year), which helps a breakout keep going." }
  ]
});
