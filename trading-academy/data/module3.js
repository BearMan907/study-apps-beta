// Trading Academy — Module 3: Technical Indicators

window.TA_MODULES = window.TA_MODULES || [];
window.TA_MODULES.push({
  id: "technical-indicators",
  number: 3,
  title: "Technical Indicators",
  subtitle: "Moving averages, RSI, MACD, VWAP, and ATR: what they measure and how traders really use them",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — Moving Averages
    // ─────────────────────────────────────────────────────────────
    {
      id: "moving-averages",
      title: "Moving Averages",
      content: `## What a Moving Average Is

A **moving average** (MA) is the average closing price over the last *N* periods, recalculated every candle. It smooths out the noise so you can see the trend.

| Type | How it's calculated | Character |
|---|---|---|
| **SMA** (simple) | Plain average of the last N closes | Smooth, slower to react |
| **EMA** (exponential) | Weights recent prices more heavily | Faster, hugs price more closely |

Example: a 5-day SMA with closes of 10, 11, 12, 11, 13 = (10+11+12+11+13) ÷ 5 = **11.4**.

## The Moving Averages Traders Watch

| MA | Used by | Purpose |
|---|---|---|
| **9 / 10 EMA** | Day & swing traders | Very short-term momentum; strong trends ride it |
| **20 / 21 EMA** | Swing traders | The "pullback line" in a healthy trend |
| **50-day SMA** | Swing & institutions | Intermediate trend; big funds defend it |
| **200-day SMA** | Everyone | Long-term trend. Above it = bull territory, below = bear |

<div class="figure" data-candles="50 50.8 49.7 50.6, 50.6 51.4 50.4 51.2, 51.2 51.5 50.6 50.9, 50.9 51.9 50.8 51.8, 51.8 52.6 51.6 52.4, 52.4 52.5 51.7 51.9, 51.9 52.1 51.4 51.7, 51.7 52.8 51.6 52.7, 52.7 53.5 52.5 53.3, 53.3 53.4 52.6 52.8, 52.8 53.0 52.3 52.6, 52.6 53.7 52.5 53.6, 53.6 54.5 53.4 54.3, 54.3 54.4 53.6 53.8, 53.8 54.9 53.7 54.8, 54.8 55.7 54.6 55.5" data-ma="5|5-period MA|gold" data-cap="In a healthy uptrend, price pulls back toward a short moving average and bounces off it, like a moving floor."></div>

## How Traders Use MAs

1. **Trend filter**: only take long trades when price is above the 50 (or 200) and the MA is sloping up.
2. **Dynamic support/resistance**: in strong trends, pullbacks often stop at the 10 or 20 EMA.
3. **Slope**: a rising MA = uptrend, flat = range, falling = downtrend. The slope tells you more than the crossing.
4. **The 200-day as a defense line**: Paul Tudor Jones has described exiting anything that trades below its 200-day moving average. Below it, stocks tend to have worse returns and bigger crashes (Module 8).
5. **Crossovers**: a **golden cross** is the 50-day crossing above the 200-day; a **death cross** is the reverse. They're big-picture signals that come late.

> [!warn] All moving averages lag
> An MA is built from past prices, so it always confirms a move *after* it starts. That's fine for defining a trend, but MA crossovers alone make poor entry signals in choppy markets: you get "whipsawed" back and forth.

> [!tip] Keep it simple
> Many successful swing traders use just two or three MAs (for example, 10 EMA, 20 EMA, and 50 SMA) and focus on how price behaves around them.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — RSI
    // ─────────────────────────────────────────────────────────────
    {
      id: "rsi",
      title: "RSI & Momentum",
      content: `## What RSI Measures

The **Relative Strength Index** (RSI), created by J. Welles Wilder, measures the speed and size of recent price changes on a scale of **0 to 100**. The default setting is **14 periods**.

It compares the average size of up-closes to down-closes. When gains have been much bigger than losses, RSI rises toward 100.

| RSI reading | Traditional interpretation |
|---|---|
| **Above 70** | Overbought: price has risen fast |
| **50** | Neutral midline |
| **Below 30** | Oversold: price has fallen fast |

## The Big Misunderstanding

"Overbought" does **not** mean "about to fall." In a strong uptrend, RSI can sit above 70 for weeks while price keeps climbing. Shorting just because RSI is over 70 is a classic beginner mistake.

> [!key] Better ways to use RSI
> - **Trend context**: in uptrends, RSI tends to stay between 40 and 80. Pullbacks to the 40–50 zone can be buying opportunities.
> - **In downtrends**, RSI tends to stay between 20 and 60. Rallies to 50–60 often fail.
> - **Oversold in an uptrend** (RSI near 30 while the bigger trend is up) is a much better buy signal than oversold in a downtrend.

## Divergence

**Divergence** happens when price and RSI disagree:

| Type | Price | RSI | Possible meaning |
|---|---|---|---|
| **Bearish divergence** | Higher high | Lower high | Upward momentum is fading |
| **Bullish divergence** | Lower low | Higher low | Downward momentum is fading |

Divergence is a **warning**, not a trigger. Price can keep diverging for a long time. Wait for price itself to confirm, such as breaking a trendline or making a lower low.

## Momentum in General

RSI is one of several **momentum oscillators** (others include Stochastics and Rate of Change). They all answer the same question: *is the move speeding up or slowing down?* Pick one, learn it well, and don't stack three that tell you the same thing.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — MACD
    // ─────────────────────────────────────────────────────────────
    {
      id: "macd",
      title: "MACD",
      content: `## How MACD Is Built

**MACD** (Moving Average Convergence Divergence), developed by Gerald Appel, is built from moving averages. Standard settings are **12, 26, 9**:

| Component | Calculation | What it shows |
|---|---|---|
| **MACD line** | 12-period EMA − 26-period EMA | Short-term vs. longer-term momentum |
| **Signal line** | 9-period EMA of the MACD line | A smoothed version used for crossovers |
| **Histogram** | MACD line − signal line | Whether momentum is accelerating or slowing |
| **Zero line** | Where the 12 and 26 EMAs are equal | Above = short-term trend up; below = down |

## Reading MACD

- **MACD crosses above the signal line**: bullish momentum shift
- **MACD crosses below the signal line**: bearish momentum shift
- **MACD above zero**: the 12 EMA is above the 26 EMA, so the short-term trend is up
- **Histogram shrinking**: momentum is fading, even if price is still rising

> [!tip] Crossovers near the zero line
> A bullish crossover that happens **above** the zero line (within an existing uptrend) is generally a stronger signal than one deep below zero in a downtrend.

## Divergence Works Here Too

Just like RSI: if price makes a higher high but MACD makes a lower high, upward momentum is weakening. Treat it as a warning to tighten stops or take partial profits, not as an automatic short signal.

## MACD's Weakness

MACD is made of moving averages, so it **lags**. In sideways, choppy markets it gives frequent crossovers that go nowhere. It works best when the market is trending.

> [!key] RSI vs. MACD
> RSI is bounded (0–100) and good at spotting stretched conditions. MACD is unbounded and better at showing trend direction and momentum shifts. Many traders use one or the other, not both.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — VWAP
    // ─────────────────────────────────────────────────────────────
    {
      id: "vwap",
      title: "VWAP: The Day Trader's Anchor",
      content: `## What VWAP Is

**VWAP** (Volume-Weighted Average Price) is the average price paid for a stock during the day, **weighted by volume**. Prices where lots of shares traded count more than prices where few traded.

**VWAP = Σ(price × volume) ÷ Σ(volume)**, calculated from the open and reset every day.

## Why It Matters

Institutions use VWAP as a benchmark. A fund buying 2 million shares wants an average price at or below VWAP, so their traders often **buy below VWAP and sell above it**. That makes VWAP a level the big players actually watch, which is why it works.

| Price vs. VWAP | Intraday bias |
|---|---|
| Holding **above** VWAP | Buyers in control; favor longs |
| Holding **below** VWAP | Sellers in control; favor shorts or stay out |
| Crossing back and forth | No control, choppy; often best to wait |

## Common VWAP Setups

1. **VWAP pullback**: a stock in an intraday uptrend pulls back to VWAP, holds, and resumes higher. Entry on the bounce, stop just below VWAP.
2. **VWAP reclaim**: a stock that sold off below VWAP pushes back above it with volume. It's a sign buyers are taking control.
3. **VWAP rejection**: a weak stock rallies up to VWAP from below and gets rejected. Short setup.

> [!warn] VWAP is an intraday tool
> Standard VWAP resets every morning, so it's mainly for **day traders**. Late in the day it moves very little, because a full day's volume is already baked in.

## Anchored VWAP

Swing traders can use **anchored VWAP**, which starts the calculation from a chosen event (an earnings gap, a major low, a breakout day) instead of from today's open. It shows the average cost of everyone who bought since that event. If price stays above it, those buyers are in profit and tend to defend it.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 5 — ATR & Volatility
    // ─────────────────────────────────────────────────────────────
    {
      id: "atr-volatility",
      title: "ATR, Bollinger Bands & Volatility",
      content: `## Average True Range (ATR)

**ATR**, another Wilder indicator, measures how much a stock typically moves per candle. It doesn't tell you direction, only **size**. Default is 14 periods.

"True range" for each candle is the largest of:
1. Today's high − today's low
2. |Today's high − yesterday's close|
3. |Today's low − yesterday's close|

(The second and third cover gaps.) ATR is the average of those over 14 periods.

## Why ATR Is So Useful

| Use | Example |
|---|---|
| **Stop placement** | Place stops 1–2 ATR away so normal noise doesn't stop you out |
| **Comparing stocks** | A $50 stock with ATR $3 moves far more than a $50 stock with ATR $0.80 |
| **Position sizing** | Wider ATR → wider stop → fewer shares for the same dollar risk |
| **Realistic targets** | If ATR is $2, expecting a $10 move tomorrow is fantasy |

> [!key] Example
> Stock at $80, daily ATR = $2.50. A stop $0.50 below entry will likely get hit by random wiggles. A stop 1.5 ATR below ($3.75) gives the trade room to breathe, but you'll trade fewer shares to keep the same risk.

## Bollinger Bands

**Bollinger Bands** (John Bollinger) are three lines:
- A **20-period SMA** in the middle
- An **upper band**: 2 standard deviations above
- A **lower band**: 2 standard deviations below

Most price action stays inside the bands (often cited at roughly 85–90% of closes), but that doesn't make the bands a wall.

- **Squeeze**: the bands narrow tightly. Volatility is compressed, and a big move often follows (direction unknown).
- **Walking the band**: in strong trends, price can "ride" the upper band for many days. Touching the upper band is not automatically a sell.

## Volatility Contracts and Expands

Markets cycle between quiet (contraction) and active (expansion). Tight ranges, low ATR, and a Bollinger squeeze are often followed by breakouts. This is the idea behind many swing setups like flat bases and flags.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 6 — Using Indicators Together
    // ─────────────────────────────────────────────────────────────
    {
      id: "indicator-confluence",
      title: "Putting Indicators Together (Without Overload)",
      content: `## Price First, Indicators Second

Every indicator is just a calculation based on price (and sometimes volume). It can't know anything price doesn't. Use indicators to **confirm or filter** what you see in price action, not to replace it.

## Indicator Categories

| Category | Examples | Answers |
|---|---|---|
| **Trend** | Moving averages, MACD | Which direction? |
| **Momentum** | RSI, Stochastics | Speeding up or slowing down? |
| **Volume** | Volume bars, VWAP, RVOL | Is there real participation? |
| **Volatility** | ATR, Bollinger Bands | How big are the moves? |

> [!key] One from each bucket, max
> Using RSI, Stochastics, and CCI together is like asking the same question three times. Pick **one indicator per category at most**. A clean chart is easier to read under pressure.

## Confluence

**Confluence** is when several independent factors line up at the same place. Example of a high-quality long setup:

1. Daily uptrend (higher highs and lows, price above a rising 50 SMA)
2. Pullback to the **20 EMA**, which lines up with **prior resistance turned support**
3. RSI pulls back to **~45** (not overbought, not broken)
4. **Hammer candle** on lighter-than-average volume during the pullback
5. Entry above the hammer's high, stop below the low, about **1 ATR** of risk

Each factor alone is weak. Together they stack the odds.

## Leading vs. Lagging

- **Lagging** (moving averages, MACD): confirm trends after they've started. Fewer false signals, later entries.
- **"Leading"** (RSI divergence, support/resistance): can warn before a turn. Earlier, but more false signals.

There's no perfect indicator. Every choice trades **speed for reliability**.

> [!warn] The indicator trap
> If a strategy isn't working, adding more indicators usually makes it worse, not better. Instead, review your trades (Module 7) and fix execution and risk management first.`
    }
  ],

  questions: [

    // ── Moving averages ──
    { id: "m3-ma-1", topic: "moving-averages",
      stem: "The last 5 closes are 20, 21, 22, 23, 24. What is the 5-period SMA?",
      options: ["21", "22", "23", "24"],
      correct: 1, explanation: "(20+21+22+23+24) ÷ 5 = 110 ÷ 5 = 22." },
    { id: "m3-ma-2", topic: "moving-averages",
      stem: "What's the main difference between an EMA and an SMA?",
      options: ["EMA weights recent prices more, so it reacts faster", "SMA is only for day trading", "EMA uses volume", "There's no difference"],
      correct: 0, explanation: "The exponential moving average gives more weight to recent data, so it turns faster than a simple average of the same length." },
    { id: "m3-ma-3", topic: "moving-averages",
      stem: "A 'golden cross' occurs when:",
      options: ["Price crosses above the 20 EMA", "The 50-day MA crosses above the 200-day MA", "RSI crosses 50", "The 200-day crosses above the 50-day"],
      correct: 1, explanation: "Golden cross = 50 crossing above 200. Death cross = 50 crossing below 200. Both are slow, big-picture signals." },
    { id: "m3-ma-4", topic: "moving-averages",
      stem: "Why do moving average crossovers often perform poorly in sideways markets?",
      options: ["They're illegal in ranges", "MAs lag, so they produce frequent whipsaw signals in chop", "They only work on weekends", "Volume is too high"],
      correct: 1, explanation: "In a range, price keeps crossing back and forth, so lagging MA crossovers trigger buys and sells that go nowhere." },
    { id: "m3-ma-5", topic: "moving-averages",
      stem: "Which moving average is most widely watched as the dividing line between long-term bull and bear territory?",
      options: ["9 EMA", "20 EMA", "50-day SMA", "200-day SMA"],
      correct: 3, explanation: "The 200-day SMA is the classic long-term trend line watched by institutions and the media." },
    { id: "m3-ma-6", topic: "moving-averages",
      stem: "What tells you MORE about the trend than whether price is above or below an MA?",
      options: ["The MA's color", "The MA's slope (rising, flat, falling)", "The MA's period number being even", "Nothing"],
      correct: 1, explanation: "A rising MA confirms an uptrend; a flat one suggests a range. Price can sit above a flat MA in a choppy market." },

    // ── RSI ──
    { id: "m3-rsi-1", topic: "rsi",
      stem: "What is RSI's range and default period?",
      options: ["0–100, 14 periods", "−100 to +100, 9 periods", "0–50, 20 periods", "Unbounded, 26 periods"],
      correct: 0, explanation: "RSI oscillates between 0 and 100 and is typically calculated over 14 periods." },
    { id: "m3-rsi-2", topic: "rsi",
      stem: "A stock in a powerful uptrend has RSI at 76. What's the best interpretation?",
      options: ["Short it immediately; it's overbought", "Overbought readings can persist in strong trends; it's not a sell signal by itself", "RSI is broken", "Sell all your long positions"],
      correct: 1, explanation: "In strong trends RSI can stay above 70 for long stretches. 'Overbought' describes speed, not an imminent top." },
    { id: "m3-rsi-3", topic: "rsi",
      stem: "Price makes a higher high, but RSI makes a lower high. This is:",
      options: ["Bullish divergence", "Bearish divergence", "A golden cross", "Confirmation of strength"],
      correct: 1, explanation: "Bearish divergence: price is still rising but momentum is weakening. It's a warning, not a trigger." },
    { id: "m3-rsi-4", topic: "rsi",
      stem: "In an established uptrend, RSI pulling back to the 40–50 area often represents:",
      options: ["A potential buy-the-dip zone", "A crash signal", "A reason to short", "An error in the indicator"],
      correct: 0, explanation: "In uptrends RSI tends to hold the 40–50 area on pullbacks. Bounces from there can be good entries with the trend." },
    { id: "m3-rsi-5", topic: "rsi",
      stem: "Why isn't it useful to put RSI, Stochastics, and Rate of Change all on one chart?",
      options: ["They conflict with each other", "They're all momentum oscillators measuring basically the same thing", "Brokers don't allow it", "They only work separately"],
      correct: 1, explanation: "They're redundant. Stacking similar indicators gives false confidence without adding information." },

    // ── MACD ──
    { id: "m3-macd-1", topic: "macd",
      stem: "The MACD line is calculated as:",
      options: ["26 EMA − 12 EMA", "12 EMA − 26 EMA", "9 EMA of price", "RSI × 2"],
      correct: 1, explanation: "MACD line = 12-period EMA minus 26-period EMA. The signal line is a 9-period EMA of the MACD line." },
    { id: "m3-macd-2", topic: "macd",
      stem: "The MACD histogram represents:",
      options: ["Volume", "MACD line minus signal line", "Price minus VWAP", "The 200-day SMA"],
      correct: 1, explanation: "The histogram is the gap between the MACD and signal lines. Shrinking bars mean momentum is slowing." },
    { id: "m3-macd-3", topic: "macd",
      stem: "MACD above the zero line means:",
      options: ["The 12 EMA is above the 26 EMA", "The stock is overbought", "Volume is rising", "The stock has positive earnings"],
      correct: 0, explanation: "Zero is where the two EMAs are equal. Above zero, the faster 12 EMA is above the slower 26 EMA, so the short-term trend is up." },
    { id: "m3-macd-4", topic: "macd",
      stem: "Which bullish MACD crossover is generally considered stronger?",
      options: ["One far below zero in a downtrend", "One above the zero line in an existing uptrend", "Any crossover on low volume", "One during premarket"],
      correct: 1, explanation: "A crossover above zero aligns with an existing uptrend; deep below zero you're fighting the larger trend." },
    { id: "m3-macd-5", topic: "macd",
      stem: "When does MACD tend to give the most false signals?",
      options: ["In strong trends", "In choppy, sideways markets", "On daily charts only", "After earnings"],
      correct: 1, explanation: "MACD is built from lagging moving averages, so it whipsaws in ranges." },

    // ── VWAP ──
    { id: "m3-vw-1", topic: "vwap",
      stem: "VWAP stands for:",
      options: ["Variable Weighted Asset Price", "Volume-Weighted Average Price", "Velocity Weighted Average Point", "Value Weighted Ask Price"],
      correct: 1, explanation: "Volume-Weighted Average Price: the average price paid today, weighted by how many shares traded at each price." },
    { id: "m3-vw-2", topic: "vwap",
      stem: "Why does VWAP tend to act as a meaningful level?",
      options: ["The SEC enforces it", "Institutions use it as a benchmark for their execution quality", "It's the opening price", "It never changes"],
      correct: 1, explanation: "Funds judge their fills against VWAP, so their traders buy below and sell above it, which creates real reactions there." },
    { id: "m3-vw-3", topic: "vwap",
      stem: "A stock has held above VWAP all morning with higher lows. What's the intraday bias?",
      options: ["Bearish", "Bullish; favor longs on pullbacks to VWAP", "Neutral", "VWAP doesn't indicate bias"],
      correct: 1, explanation: "Holding above VWAP shows buyers are in control. Pullbacks that hold VWAP are classic long entries." },
    { id: "m3-vw-4", topic: "vwap",
      stem: "Standard VWAP is mainly a tool for which style?",
      options: ["Position trading", "Day trading, because it resets each session", "Long-term investing", "Dividend investing"],
      correct: 1, explanation: "Standard VWAP recalculates from each day's open, so it's primarily an intraday tool." },
    { id: "m3-vw-5", topic: "vwap",
      stem: "What does an anchored VWAP do differently?",
      options: ["It starts from a chosen event, like an earnings gap or major low", "It ignores volume", "It only uses closing prices", "It predicts the future"],
      correct: 0, explanation: "Anchored VWAP begins at an event you pick, showing the average cost of buyers since then, which makes it useful for swing traders." },
    { id: "m3-vw-6", topic: "vwap",
      stem: "A weak stock rallies from below up to VWAP and immediately sells off. This is a:",
      options: ["VWAP reclaim", "VWAP rejection", "Golden cross", "Bull flag"],
      correct: 1, explanation: "Sellers defended VWAP from below. VWAP rejections are common short setups for day traders." },

    // ── ATR / volatility ──
    { id: "m3-atr-1", topic: "atr-volatility",
      stem: "What does ATR measure?",
      options: ["Trend direction", "Typical size of price movement per period", "Volume", "Overbought conditions"],
      correct: 1, explanation: "ATR measures volatility, meaning how much price typically moves, without regard to direction." },
    { id: "m3-atr-2", topic: "atr-volatility",
      stem: "A stock's daily ATR is $3. Why is a $0.40 stop on a swing trade likely a bad idea?",
      options: ["Stops must be round numbers", "Normal daily noise will probably hit it", "ATR doesn't apply to stops", "It's too far away"],
      correct: 1, explanation: "If the stock typically moves $3 a day, a $0.40 stop sits within random noise. Many traders use 1–2 ATR." },
    { id: "m3-atr-3", topic: "atr-volatility",
      stem: "Yesterday closed at $50. Today gaps up, with a high of $55 and a low of $53. What is today's true range?",
      options: ["$2", "$3", "$5", "$55"],
      correct: 2, explanation: "True range = largest of: high−low ($2), |high − prior close| ($5), |low − prior close| ($3). So $5. TR accounts for gaps." },
    { id: "m3-atr-4", topic: "atr-volatility",
      stem: "Standard Bollinger Bands are:",
      options: ["20 SMA ± 2 standard deviations", "50 SMA ± 1%", "200 SMA ± ATR", "VWAP ± 2 ATR"],
      correct: 0, explanation: "John Bollinger's default is a 20-period SMA with bands 2 standard deviations above and below." },
    { id: "m3-atr-5", topic: "atr-volatility",
      stem: "A 'Bollinger squeeze' (bands very narrow) suggests:",
      options: ["A big move may be coming, direction unknown", "The stock will definitely go up", "Trading has stopped", "The stock is overbought"],
      correct: 0, explanation: "Low volatility tends to be followed by high volatility. The squeeze warns of expansion but not direction." },
    { id: "m3-atr-6", topic: "atr-volatility",
      stem: "Two stocks both trade at $40. Stock A's ATR is $0.80; Stock B's ATR is $2.40. For the same dollar risk, how should position size differ?",
      options: ["Trade more shares of B", "Trade fewer shares of B, since it needs a wider stop", "Same size", "Never trade B"],
      correct: 1, explanation: "B's wider ATR needs a wider stop, so you trade fewer shares to keep dollar risk the same." },

    // ── Confluence ──
    { id: "m3-cf-1", topic: "indicator-confluence",
      stem: "What is 'confluence' in trading?",
      options: ["Using as many indicators as possible", "Multiple independent factors lining up at the same price/time", "Trading two stocks at once", "A type of order"],
      correct: 1, explanation: "Confluence = trend + level + candle + momentum + volume all agreeing. Independent confirmations stack the odds." },
    { id: "m3-cf-2", topic: "indicator-confluence",
      stem: "Which indicator set is LEAST redundant?",
      options: ["RSI, Stochastics, CCI", "20 EMA, 50 SMA, 200 SMA, 100 SMA, 9 EMA", "50 SMA (trend), RSI (momentum), volume, ATR (volatility)", "MACD, MACD histogram, PPO"],
      correct: 2, explanation: "One tool from each category (trend, momentum, volume, volatility) gives different information instead of repeats." },
    { id: "m3-cf-3", topic: "indicator-confluence",
      stem: "What's the main tradeoff between lagging and leading indicators?",
      options: ["Cost vs. free", "Speed vs. reliability", "Stocks vs. ETFs", "There is no tradeoff"],
      correct: 1, explanation: "Lagging tools confirm late but are more reliable; leading signals are earlier but produce more false alarms." },
    { id: "m3-cf-4", topic: "indicator-confluence",
      stem: "Your strategy has been losing money. What's usually the best first step?",
      options: ["Add three more indicators", "Review your trades and fix execution and risk management", "Double your size to recover", "Switch to penny stocks"],
      correct: 1, explanation: "More indicators rarely fix a strategy. Reviewing your journal for execution and risk mistakes usually helps far more." },
    { id: "m3-cf-5", topic: "indicator-confluence",
      stem: "Indicators are best used to:",
      options: ["Replace reading price", "Confirm or filter what price action is already showing", "Predict the future with certainty", "Decide which broker to use"],
      correct: 1, explanation: "Indicators are derived from price. They help confirm and filter, but price itself is the primary information." }
  ]
});
